// src/services/portfolioService.js
import dummyData from '../data/dummyData.json';

const DELAY = 300;

export const getPortfolio = () =>
  new Promise((res) => setTimeout(() => res(dummyData.portfolio), DELAY));

export const getHoldings = () =>
  new Promise((res) => setTimeout(() => res(dummyData.portfolio.holdings), DELAY));

export const getDocuments = () =>
  new Promise((res) => setTimeout(() => res(dummyData.portfolio.documents), DELAY));
