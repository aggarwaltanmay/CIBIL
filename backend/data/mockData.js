const generateTransactions = (monthsBack) => {
  const transactions = [];
  const categories = ['Utility', 'Grocery', 'Salary', 'Rent', 'Entertainment', 'Healthcare'];
  const today = new Date();
  for (let i = 0; i < monthsBack * 10; i++) {
    const isIncome = Math.random() < 0.15; // 15% chance it's a salary/deposit
    const category = isIncome ? 'Salary' : categories[Math.floor(Math.random() * (categories.length - 1))];
    let amount = 0;
    if (isIncome) amount = Math.floor(Math.random() * 2000) + 1500;
    else if (category === 'Rent') amount = -(Math.floor(Math.random() * 500) + 800);
    else amount = -(Math.floor(Math.random() * 150) + 20); // expense
    
    // Ensure some baseline utility payments
    if (category === 'Utility') amount = -(Math.floor(Math.random() * 50) + 50);

    const date = new Date(today.getFullYear(), today.getMonth() - Math.floor(Math.random() * monthsBack), Math.floor(Math.random() * 28) + 1);
    
    transactions.push({
      id: "tx_" + Math.random().toString(36).substr(2, 9),
      date: date.toISOString().split('T')[0],
      amount,
      category,
      description: `${category} processing`
    });
  }
  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

const mockApplicants = [
  {
    id: "app_1",
    name: "Alex Johnson",
    age: 28,
    employmentStatus: "Freelancer",
    monthlyIncomeEst: 3500,
    hasBankHistory: true,
    historyLengthMonths: 12,
    transactions: generateTransactions(12),
    traditionalScore: "N/A - Thin File"
  },
  {
    id: "app_2",
    name: "Maria Garcia",
    age: 24,
    employmentStatus: "Part-time",
    monthlyIncomeEst: 1800,
    hasBankHistory: true,
    historyLengthMonths: 6,
    transactions: generateTransactions(6),
    traditionalScore: "N/A - Thin File"
  },
  {
    id: "app_3",
    name: "James Smith",
    age: 35,
    employmentStatus: "Self-Employed",
    monthlyIncomeEst: 5200,
    hasBankHistory: true,
    historyLengthMonths: 24,
    transactions: generateTransactions(24),
    traditionalScore: "N/A - Thin File"
  }
];

// Seed to ensure Alex gets a good score
mockApplicants[0].transactions.push({ date: new Date().toISOString().split('T')[0], amount: -60, category: 'Utility', description: 'Electric Bill' });
mockApplicants[0].transactions.push({ date: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0], amount: -65, category: 'Utility', description: 'Electric Bill' });

// Seed to ensure Maria gets a lower score
mockApplicants[1].transactions.push({ date: new Date().toISOString().split('T')[0], amount: -40, category: 'Overdraft Fee', description: 'Bank Overdraft Penalty' });
mockApplicants[1].transactions.push({ date: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0], amount: -40, category: 'Overdraft Fee', description: 'Bank Overdraft Penalty' });

const getApplicants = () => mockApplicants;
const getApplicantById = (id) => mockApplicants.find(a => a.id === id);

const addApplicant = (data) => {
  const newApp = {
    id: "app_" + Math.random().toString(36).substr(2, 9),
    name: data.name,
    age: Number(data.age),
    employmentStatus: data.employmentStatus,
    monthlyIncomeEst: Number(data.monthlyIncomeEst),
    hasBankHistory: true,
    historyLengthMonths: 12,
    transactions: generateTransactions(12),
    traditionalScore: "N/A - Thin File"
  };
  mockApplicants.push(newApp);
  return newApp;
};

module.exports = {
  getApplicants,
  getApplicantById,
  addApplicant
};
