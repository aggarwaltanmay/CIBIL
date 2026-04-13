const { getConfig } = require('../data/config');

const calculateAltScore = (applicant) => {
  let baseScore = 500;
  const config = getConfig();
  const { transactions } = applicant;
  
  if (!transactions || transactions.length === 0) return { score: 300, riskLevel: 'High Risk', factors: ['No transaction data available'] };

  let totalIncome = 0;
  let totalExpense = 0;
  let utilityCount = 0;
  let overdraftCount = 0;

  transactions.forEach(tx => {
    if (tx.amount > 0) totalIncome += tx.amount;
    else totalExpense += Math.abs(tx.amount);
    
    if (tx.category === 'Utility') utilityCount += 1;
    if (tx.category === 'Overdraft Fee') overdraftCount += 1;
  });

  const factors = [];

  if (totalExpense > totalIncome * 0.9) {
    baseScore -= 50;
    factors.push('High expense-to-income ratio indicates low liquidity.');
  } else if (totalIncome > totalExpense * 1.5) {
    baseScore += 80;
    factors.push('Healthy cashflow with significant savings margin.');
  }

  if (utilityCount >= applicant.historyLengthMonths * 0.8) {
    baseScore += (50 * (config.utilityEmphasis / 50)); // Scaled reward
    factors.push('Consistent and reliable utility bill payments detected.');
  } else if (utilityCount === 0) {
    factors.push('No record of utility payments.');
  }

  if (overdraftCount > 0) {
     baseScore -= (overdraftCount * (config.overdraftPenalty / 2)); // Scaled penalty
     factors.push(`Detected ${overdraftCount} overdraft penalties. High short-term risk.`);
  } else {
     baseScore += 40;
     factors.push('No overdrafts detected. Good short-term account management.');
  }
  
  baseScore += Math.min(applicant.historyLengthMonths * 5, 100);

  const finalScore = Math.min(Math.max(Math.floor(baseScore), 300), 900);
  
  let riskLevel = 'Medium Risk';
  if (finalScore >= 750) riskLevel = 'Low Risk';
  else if (finalScore < 600) riskLevel = 'High Risk';

  return {
    score: finalScore,
    riskLevel,
    factors
  };
};

module.exports = {
  calculateAltScore
};
