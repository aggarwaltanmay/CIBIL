const { GoogleGenAI } = require('@google/genai');
const { getConfig } = require('../data/config');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const generateRiskProfile = async (applicant, scoreData) => {
  const config = getConfig();
  
  const prompt = `
  You are an expert FinTech underwriter AI for an alternative credit scoring platform.
  Applicant: ${applicant.name} (Age: ${applicant.age}, Job: ${applicant.employmentStatus}, Est Income: $${applicant.monthlyIncomeEst})
  Assigned Alt-Score: ${scoreData.score} (${scoreData.riskLevel})
  Detected Risk Factors: ${scoreData.factors.join(', ')}
  
  Please provide a formal 2-3 sentence executive summary of this applicant's risk profile based on the factors above, highlighting the core reasoning for their score.
  
  ${config.strictMode ? "STRICT MODE RULE: Emphasize that thin-file applicants mathematically represent higher systemic risk." : "LENIENT MODE RULE: Focus heavily on the positive trends in their cashflow."}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return {
        executiveSummary: response.text,
        keyInsights: scoreData.factors,
        confidenceInterval: scoreData.score >= 650 ? "92%" : "81%",
        recommendedAction: scoreData.score >= 650 ? "Approve for Starter Tier" : "Require Additional Documentation/Guarantor"
    };
  } catch (err) {
      console.error("Gemini API Error:", err);
      return {
        executiveSummary: "Gemini AI processing failed. Please verify API key. Error: " + err.message,
        keyInsights: scoreData.factors,
        confidenceInterval: "N/A",
        recommendedAction: scoreData.score >= 650 ? "Approve" : "Manual Review"
      };
  }
};

module.exports = { generateRiskProfile };
