import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchCompanies, fetchCompatibility, fetchHistory } from './api';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [companies, setCompanies] = useState([]);
  const [compatibility, setCompatibility] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [compRes, compatRes, histRes] = await Promise.all([
          fetchCompanies(), fetchCompatibility(), fetchHistory()
        ]);
        setCompanies(compRes);
        setCompatibility(compatRes);
        setHistory(histRes);
      } catch (e) {
        console.error("Failed to load backend data", e);
      }
      setLoading(false);
    }
    loadData();
  }, []);

  return (
    <DataContext.Provider value={{ companies, compatibility, history, loading }}>
        {children}
    </DataContext.Provider>
  );
}

export function useData() {
    return useContext(DataContext);
}
