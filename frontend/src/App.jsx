import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import MatchingPage from './pages/MatchingPage';
import ComparePage from './pages/ComparePage';
import InsightsPage from './pages/InsightsPage';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Notifications from './components/Notifications';
import { DataProvider } from './DataContext';

export default function App() {
  const [page, setPage] = useState('landing');
  const [activePage, setActivePage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [notifs, setNotifs] = useState([
    { id: 1, icon: '🎯', title: 'New Match!', msg: 'NexaTech (92% compatibility) wants to connect.' },
    { id: 2, icon: '📊', title: 'ROI Update', msg: 'Your active partnerships generated +31% this month.' },
  ]);

  const addNotif = (n) => { 
    setNotifs(prev => [...prev, n]); 
    setTimeout(() => setNotifs(prev => prev.filter(x => x.id !== n.id)), 4000); 
  };
  const dismissNotif = (id) => setNotifs(prev => prev.filter(n => n.id !== id));

  const enterApp = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setPage('app'); }, 1500);
  };

  useEffect(() => {
    document.body.className = darkMode ? '' : 'light-mode';
  }, [darkMode]);

  if(loading) return (
    <div className="loading-overlay">
      <img src="/logo.png" alt="Collabrix Logo" style={{ height: 60, objectFit: 'contain', background: '#fff', padding: 8, borderRadius: 16, marginBottom: 24 }} />
      <div className="loading-ring"></div>
      <div style={{ color: 'var(--text2)', fontSize: 14, marginTop: 16 }}>Initializing AI Engine…</div>
    </div>
  );

  if(page === 'landing') return <LandingPage onEnter={enterApp} />;

  const contentMap = {
    dashboard: <DashboardPage onNav={setActivePage} />,
    matching:  <MatchingPage />,
    compare:   <ComparePage />,
    insights:  <InsightsPage />
  };

  const titles = {
    dashboard: 'Dashboard',
    matching: 'Partner Matching',
    compare: 'Compare Partners',
    insights: 'AI Insights'
  };

  return (
    <DataProvider>
      <div style={{ display: 'flex' }}>
        <Sidebar active={activePage} onNav={setActivePage} />
        <div className="main-content">
          <Topbar 
            title={titles[activePage]} 
            darkMode={darkMode} 
            toggleDark={() => setDarkMode(!darkMode)} 
            addNotif={addNotif} 
          />
          {contentMap[activePage]}
        </div>
        <Notifications notifs={notifs} dismiss={dismissNotif} />
      </div>
    </DataProvider>
  );
}
