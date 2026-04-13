require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { parse } = require('csv-parse');
const fs = require('fs');
const upload = multer({ dest: 'uploads/' });

const { getApplicants, getApplicantById, addApplicant } = require('./data/mockData');
const { getConfig, updateConfig } = require('./data/config');
const { calculateAltScore } = require('./services/scorer');
const { generateRiskProfile } = require('./services/genai');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5001;

app.get('/', (req, res) => {
  res.send('<h2>Backend API is running!</h2><p>Please navigate to <b>http://localhost:5173</b> or <b>http://localhost:5174</b> to view the Frontend React Dashboard.</p>');
});

app.get('/api/config', (req, res) => res.json(getConfig()));
app.put('/api/config', (req, res) => res.json(updateConfig(req.body)));

app.get('/api/applicants', (req, res) => {
  const applicants = getApplicants();
  const summarized = applicants.map(app => {
    const scoreData = calculateAltScore(app);
    return {
      id: app.id,
      name: app.name,
      employmentStatus: app.employmentStatus,
      altScore: scoreData.score,
      riskLevel: scoreData.riskLevel
    };
  });
  res.json(summarized);
});

app.get('/api/applicants/:id', (req, res) => {
  const applicant = getApplicantById(req.params.id);
  if (!applicant) return res.status(404).json({ error: "Not found" });
  
  const scoreData = calculateAltScore(applicant);
  
  res.json({
    ...applicant,
    scoreData
  });
});

app.post('/api/applicants', (req, res) => {
  const { name, age, employmentStatus, monthlyIncomeEst } = req.body;
  if (!name || !age) return res.status(400).json({ error: "Missing fields" });
  
  const newApp = addApplicant({ name, age, employmentStatus, monthlyIncomeEst });
  const scoreData = calculateAltScore(newApp);
  
  res.json({
    id: newApp.id,
    name: newApp.name,
    employmentStatus: newApp.employmentStatus,
    altScore: scoreData.score,
    riskLevel: scoreData.riskLevel
  });
});

app.post('/api/applicants/upload-statement', upload.single('statement'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const { name, age, employmentStatus, monthlyIncomeEst } = req.body;
  if (!name || !age) return res.status(400).json({ error: "Missing identity fields" });

  const customTransactions = [];
  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true }))
    .on('data', (row) => {
      customTransactions.push({
        id: "tx_" + Math.random().toString(36).substr(2, 9),
        date: row.date || new Date().toISOString().split('T')[0],
        amount: Number(row.amount) || 0,
        category: row.category || 'Uploaded',
        description: row.description || 'CSV Import'
      });
    })
    .on('end', () => {
       const newApp = addApplicant({ name, age, employmentStatus, monthlyIncomeEst });
       newApp.transactions = customTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
       
       const scoreData = calculateAltScore(newApp);
       fs.unlinkSync(req.file.path);
       res.json({
         id: newApp.id,
         name: newApp.name,
         altScore: scoreData.score,
         riskLevel: scoreData.riskLevel
       });
    })
    .on('error', () => {
       res.status(500).json({ error: "CSV parsing failed" });
    });
});

app.post('/api/applicants/:id/analyze', async (req, res) => {
  const applicant = getApplicantById(req.params.id);
  if (!applicant) return res.status(404).json({ error: "Not found" });
  
  const scoreData = calculateAltScore(applicant);
  
  try {
    const aiProfile = await generateRiskProfile(applicant, scoreData);
    res.json({ aiProfile });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate AI profile" });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Alternative Credit Backend API running on port ${PORT}`);
});
