// src/data/projects.js
export const projects = [
  {
    id: "v2-001",
    name: "The Grand Horizon",
    location: "Gurgaon, Sector 65",
    type: "Residential",
    status: "In Progress",
    progress: 75,
    returns: 12.5,
    minInvestment: 50000,
    expectedCompletion: "Dec 2026",
    growthHistory: [
      { month: "Jan", percentage: 0 },
      { month: "Feb", percentage: 2 },
      { month: "Mar", percentage: 4.5 },
      { month: "Apr", percentage: 7 },
      { month: "May", percentage: 10 },
      { month: "Jun", percentage: 12.5 },
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    description: "A luxury residential complex featuring sustainable architecture and premium amenities.",
    specs: {
      area: "5.5 Acres",
      units: "240 Apartments",
      timeline: "36 Months"
    }
  },
  {
    id: "v2-002",
    name: "V2 Tech Hub",
    location: "Bangalore, Whitefield",
    type: "Commercial",
    status: "Upcoming",
    progress: 0,
    returns: 14.2,
    minInvestment: 100000,
    expectedCompletion: "Aug 2027",
    growthHistory: [],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    description: "Next-generation office space designed for high-growth tech companies.",
    specs: {
      area: "3.2 Acres",
      units: "45 Office Suites",
      timeline: "24 Months"
    }
  },
  {
    id: "v2-003",
    name: "Heritage Towers",
    location: "Mumbai, Worli",
    type: "Residential",
    status: "In Progress",
    progress: 40,
    returns: 11.8,
    minInvestment: 75000,
    expectedCompletion: "Mar 2027",
    growthHistory: [
      { month: "Jan", percentage: 0 },
      { month: "Feb", percentage: 1.5 },
      { month: "Mar", percentage: 3.2 },
      { month: "Apr", percentage: 5.8 },
    ],
    image: "https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&q=80&w=800",
    description: "Iconic twin towers with sea-view apartments and heritage-inspired design.",
    specs: {
      area: "1.8 Acres",
      units: "110 Apartments",
      timeline: "48 Months"
    }
  }
];

export const investmentPlans = [
  {
    id: "plan-q",
    name: "Quarterly Plan",
    returns: 8,
    duration: "3 Months",
    minAmount: 5000,
    description: "Best for short-term liquid investments.",
    accent: "#FF6B00"
  },
  {
    id: "plan-s",
    name: "6-Month Plan",
    returns: 10,
    duration: "6 Months",
    minAmount: 10000,
    description: "Balanced growth with semi-annual returns.",
    accent: "#FF6B00"
  },
  {
    id: "plan-y",
    name: "Yearly Plan",
    returns: 12,
    duration: "12 Months",
    minAmount: 25000,
    description: "Maximum returns for committed long-term wealth.",
    accent: "#FF6B00"
  }
];
