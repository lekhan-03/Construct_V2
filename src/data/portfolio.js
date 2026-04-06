// src/data/portfolio.js
export const userPortfolio = {
  summary: {
    totalValue: 245000,
    investedAmount: 212000,
    returns: 33000,
    returnsPercentage: 15.56,
    dailyChange: 1250,
    dailyPercentage: 0.51
  },
  holdings: [
    {
      id: "inv-001",
      projectId: "v2-001",
      projectName: "The Grand Horizon",
      planType: "Yearly",
      investedAmount: 150000,
      currentValue: 172500,
      returns: 22500,
      duration: "6 Months",
      status: "Active",
      nextReturn: "2026-10-15"
    },
    {
      id: "inv-002",
      projectId: "v2-003",
      projectName: "Heritage Towers",
      planType: "6-Month",
      investedAmount: 62000,
      currentValue: 72500,
      returns: 10500,
      duration: "4 Months",
      status: "Active",
      nextReturn: "2026-08-20"
    }
  ],
  history: [
    {
      id: "tx-101",
      date: "2026-04-01",
      type: "Investment",
      amount: 150000,
      status: "Completed",
      project: "The Grand Horizon"
    },
    {
      id: "tx-102",
      date: "2026-04-02",
      type: "Return Credited",
      amount: 3750,
      status: "Completed",
      project: "The Grand Horizon"
    },
    {
      id: "tx-103",
      date: "2026-03-15",
      type: "Withdrawal",
      amount: 25000,
      status: "Completed",
      project: "N/A"
    }
  ]
};
