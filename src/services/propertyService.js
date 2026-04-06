// src/services/propertyService.js
// Mock API layer — swap the import for a real fetch() call when backend is ready.
import dummyData from '../data/dummyData.json';

const DELAY = 300; // simulate network latency

export const getProperties = () =>
  new Promise((res) => setTimeout(() => res(dummyData.properties), DELAY));

export const getPropertyById = (id) =>
  new Promise((res, rej) => {
    const found = dummyData.properties.find((p) => p.id === id);
    setTimeout(() => (found ? res(found) : rej(new Error('Property not found'))), DELAY);
  });

export const getInvestmentPlans = () =>
  new Promise((res) => setTimeout(() => res(dummyData.investmentPlans), DELAY));
