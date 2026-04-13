import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import html2pdf from 'html2pdf.js';
import { fetchApplicantDetails, runAIAnalysis } from '../api';
import { ArrowLeft, Sparkles, User, Briefcase, DollarSign, Calendar, Download } from 'lucide-react';

export default function ApplicantPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiProfile, setAiProfile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    fetchApplicantDetails(id)
      .then(data => {
        setApplicant(data);
        setLoading(false);
      })
      .catch(console.error);
  }, [id]);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    runAIAnalysis(id)
      .then(data => {
        setAiProfile(data.aiProfile);
        setIsAnalyzing(false);
      })
      .catch(err => {
        console.error(err);
        setIsAnalyzing(false);
      });
  };

  if (loading) return <div className="layout items-center justify-center w-full"><div className="spinner"></div></div>;
  if (!applicant) return <div>Applicant not found</div>;

  // Process data for charts
  const monthlyData = {};
  applicant.transactions.forEach(tx => {
    const month = tx.date.substring(0, 7); // YYYY-MM
    if (!monthlyData[month]) monthlyData[month] = { month, income: 0, expense: 0, balance: 0 };
    if (tx.amount > 0) monthlyData[month].income += tx.amount;
    else monthlyData[month].expense += Math.abs(tx.amount);
  });
  
  const chartData = Object.values(monthlyData).sort((a,b) => a.month.localeCompare(b.month));
  // cumulative balance
  let currentBalance = 0;
  chartData.forEach(d => {
    currentBalance += (d.income - d.expense);
    d.balance = currentBalance;
  });

  const handleDownloadPDF = () => {
    const element = document.getElementById('applicant-report-content');
    const opt = {
      margin:       0.5,
      filename:     `${applicant.name}_Alternative_Profile.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#0a0e17' },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <button className="btn-secondary" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
        <button className="btn-primary" onClick={handleDownloadPDF}>
          <Download size={16} /> Export PDF Report
        </button>
      </div>

      <div id="applicant-report-content" style={{ padding: '10px' }}>
        <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl mb-1 text-gradient">{applicant.name}'s Profile</h2>
          <p className="text-muted">Alternative Credit Evaluation | ID: {applicant.id}</p>
        </div>
        <div className="glass-panel py-3 px-6 flex items-center gap-4">
          <div className="flex-col text-right">
            <span className="text-muted text-sm">Calculated Alt-Score</span>
            <span className={`badge badge-${applicant.scoreData.riskLevel.split(' ')[0]}`}>{applicant.scoreData.riskLevel}</span>
          </div>
          <div className="score-circle" style={{'--percentage': (applicant.scoreData.score / 900) * 100 }}>
             <span className="score-val">{applicant.scoreData.score}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 mb-6">
        <div className="glass-panel flex items-center gap-3">
           <User className="text-accent-cyan" size={24} />
           <div>
             <p className="text-muted text-sm">Age</p>
             <p className="font-semibold">{applicant.age} years</p>
           </div>
        </div>
        <div className="glass-panel flex items-center gap-3">
           <Briefcase className="text-accent-blue" size={24} />
           <div>
             <p className="text-muted text-sm">Employment</p>
             <p className="font-semibold">{applicant.employmentStatus}</p>
           </div>
        </div>
        <div className="glass-panel flex items-center gap-3">
           <DollarSign className="text-accent-green" size={24} />
           <div>
             <p className="text-muted text-sm">Est. Income</p>
             <p className="font-semibold">${applicant.monthlyIncomeEst}/mo</p>
           </div>
        </div>
        <div className="glass-panel flex items-center gap-3">
           <Calendar className="text-accent-red" size={24} />
           <div>
             <p className="text-muted text-sm">Bank History</p>
             <p className="font-semibold">{applicant.historyLengthMonths} Months</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 mb-6">
        <div className="glass-panel">
          <h3 className="mb-4 text-xl font-semibold">Cashflow Analysis (Income vs Expense)</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
                <Bar dataKey="income" fill="var(--accent-green)" radius={[4, 4, 0, 0]} name="Income" />
                <Bar dataKey="expense" fill="var(--accent-red)" radius={[4, 4, 0, 0]} name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="glass-panel">
          <h3 className="mb-4 text-xl font-semibold">Net Balance Trend</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="balance" stroke="var(--accent-cyan)" fillOpacity={1} fill="url(#colorBalance)" name="Cumulative Balance" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ border: '1px solid var(--accent-cyan)' }}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-semibold flex items-center gap-2">
            <Sparkles className="text-accent-cyan" /> 
            GenAI Risk Summary Profile
          </h3>
          {!aiProfile && (
            <button 
              className="btn-primary" 
              onClick={handleAnalyze} 
              disabled={isAnalyzing}
            >
              {isAnalyzing ? <><div className="spinner" /> Analyzing Data...</> : 'Run AI Analysis'}
            </button>
          )}
        </div>

        {!aiProfile && !isAnalyzing && (
          <div className="text-center py-8 text-muted">
             Click "Run AI Analysis" to generate a deep-dive human readable summary of this applicant's alternative credit data.
          </div>
        )}

        {aiProfile && (
          <div className="mt-4">
            <div className="mb-4">
              <span className="glass-pill text-accent-cyan mb-2">Confidence: {aiProfile.confidenceInterval}</span>
              <p className="text-lg leading-relaxed">{aiProfile.executiveSummary}</p>
            </div>
            
            <div className="grid grid-cols-2 mt-6">
               <div>
                  <h4 className="text-muted mb-2 text-sm uppercase">Key Algorithm Insights</h4>
                  <ul className="list-disc pl-5">
                    {aiProfile.keyInsights.map((insight, idx) => (
                      <li key={idx} className="mb-1">{insight}</li>
                    ))}
                  </ul>
               </div>
               <div className="glass-panel" style={{ background: 'rgba(34, 211, 238, 0.05)' }}>
                  <h4 className="text-muted mb-2 text-sm uppercase">AI Recommendation</h4>
                  <p className="text-2xl font-bold text-gradient">{aiProfile.recommendedAction}</p>
               </div>
            </div>
          </div>
        )}
      </div>
      
      </div> {/* End PDF Wrapper */}

    </div>
  );
}
