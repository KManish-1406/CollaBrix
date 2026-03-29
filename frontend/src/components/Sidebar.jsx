import React from 'react';
import { Icons } from '../Icons';

export default function Sidebar({ active, onNav }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.dashboard },
    { id: 'matching', label: 'Partner Matching', icon: Icons.partners },
    { id: 'compare', label: 'Compare', icon: Icons.compare },
    { id: 'insights', label: 'AI Insights', icon: Icons.insights },
  ];
  
  return (
    <div className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 16px 28px' }}>
        <img src="/logo.png" alt="Collabrix Logo" style={{ height: 36, objectFit: 'contain', borderRadius: 8 }} />
      </div>
      <div style={{ marginBottom: 8, padding: '0 16px 8px', fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>Navigation</div>
      
      {items.map(i => (
        <div 
          key={i.id} 
          className={`sidebar-item${active === i.id ? ' active' : ''}`} 
          onClick={() => onNav(i.id)}
        >
          <i.icon /> {i.label}
        </div>
      ))}
      
      <div style={{ position: 'absolute', bottom: 24, left: 16, right: 16, padding: '14px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 50, background: 'var(--grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, fontFamily: 'Syne' }}>AJ</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Alex Johnson</div>
            <div style={{ fontSize: 11, color: 'var(--text2)' }}>Pro Plan</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, padding: '6px 10px', background: 'rgba(0,245,200,0.08)', borderRadius: 8, border: '1px solid rgba(0,245,200,0.2)' }}>
          <div className="pulse"></div>
          <span style={{ fontSize: 11, color: 'var(--neon)' }}>3 new matches today</span>
        </div>
      </div>
    </div>
  );
}
