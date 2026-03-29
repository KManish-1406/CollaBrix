export const BASE_URL = 'http://127.0.0.1:8000/api';

export const fetchCompanies = async () => {
  const res = await fetch(`${BASE_URL}/companies`);
  return res.json();
};

export const fetchCompatibility = async () => {
  const res = await fetch(`${BASE_URL}/compatibility`);
  return res.json();
};

export const fetchHistory = async () => {
  const res = await fetch(`${BASE_URL}/history`);
  return res.json();
};

export const fetchInsights = async () => {
  const res = await fetch(`${BASE_URL}/insights`);
  return res.json();
};

export const runAiMatch = async (criteria) => {
  const res = await fetch(`${BASE_URL}/match`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(criteria)
  });
  return res.json();
};
