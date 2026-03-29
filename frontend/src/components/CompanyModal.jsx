import React, { useState } from 'react';
import ScoreRing from './ScoreRing';
import { Icons } from '../Icons';

export default function CompanyModal({ company, onClose }) {
  const [requested, setRequested] = useState(false);

  if (!company) return null;

  const handleRequest = () => {
    setRequested(true);
    setTimeout(() => setRequested(false), 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(5, 8, 22, 0.8)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
    }}>
      <div className="glass modal-content" onClick={e => e.stopPropagation()} style={{
        width: '90%', maxWidth: 750, maxHeight: '90vh', overflowY: 'auto',
        position: 'relative', padding: 32, borderRadius: 24,
        background: 'rgba(13, 19, 64, 0.7)', border: '1px solid var(--border)'
      }}>
        
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 24, right: 24, background: 'var(--surface)',
          border: '1px solid var(--border)', borderRadius: 50, width: 36, height: 36,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text2)', cursor: 'pointer', zIndex: 10
        }}>
          <Icons.x />
        </button>

        {/* Header Section */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', marginBottom: 32 }}>
          <div style={{
            width: 80, height: 80, borderRadius: 16, fontSize: 36,
            background: 'linear-gradient(135deg, rgba(79,142,247,0.2), rgba(139,92,246,0.2))',
            border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {company.logo}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 700, marginBottom: 4 }}>{company.name}</div>
            <div style={{ color: 'var(--text2)', fontSize: 16, marginBottom: 12 }}>{company.industry} • {company.location}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{company.size} Company</span>
              <span className="badge badge-green">{company.employees} Employees</span>
              <span className="badge badge-amber">Est. {company.founded}</span>
            </div>
          </div>
          {company.score && (
            <div style={{ textAlign: 'center' }}>
              <ScoreRing score={company.score} size={72} color={company.score > 85 ? '#00f5c8' : '#4f8ef7'} />
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, fontWeight: 600 }}>AI Match</div>
            </div>
          )}
        </div>

        {/* AI Insights & Reasoning */}
        {company.insights && (
          <div style={{ padding: 20, background: 'rgba(0, 245, 200, 0.05)', borderRadius: 16, border: '1px solid rgba(0, 245, 200, 0.2)', marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--neon)', fontFamily: 'Syne', fontWeight: 600, fontSize: 16, marginBottom: 12 }}>
              <Icons.spark /> AI Partnership Thesis
            </div>
            <div style={{ color: 'var(--text)', lineHeight: 1.6, fontSize: 14 }}>
              {company.insights.text}
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
          {/* Portfolio & Projects */}
          <div>
            <h3 style={{ fontFamily: 'Syne', fontSize: 18, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{color:'var(--pink)'}}><Icons.trend /></span> Portfolio & Projects
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {company.projects && company.projects.map((proj, idx) => (
                <div key={idx} style={{ padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 12, border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{proj.name}</div>
                    <span style={{ fontSize: 11, padding: '4px 8px', borderRadius: 50, background: 'rgba(255,255,255,0.08)' }}>{proj.status}</span>
                  </div>
                  <div style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.5 }}>{proj.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details & Action */}
          <div>
            <h3 style={{ fontFamily: 'Syne', fontSize: 18, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{color:'var(--blue)'}}><Icons.search /></span> Communication
            </h3>
            <div className="glass2" style={{ padding: 20, borderRadius: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, fontSize: 14 }}>
                <span style={{ color: 'var(--text3)' }}><Icons.bell /></span>
                <span style={{ color: 'var(--text)' }}>{company.contact?.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, fontSize: 14 }}>
                <span style={{ color: 'var(--text3)' }}>📞</span>
                <span style={{ color: 'var(--text)' }}>{company.contact?.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, fontSize: 14 }}>
                <span style={{ color: 'var(--text3)' }}>🌐</span>
                <span style={{ color: 'var(--blue)', textDecoration: 'underline', cursor: 'pointer' }}>{company.contact?.website}</span>
              </div>

              <button 
                onClick={handleRequest}
                className="btn btn-primary" 
                style={{ width: '100%', fontSize: 15, padding: '14px 0', background: requested ? 'var(--neon)' : 'var(--grad)', color: requested ? '#000' : '#fff' }}
              >
                {requested ? '✓ Request Sent' : 'Initiate Collaboration'}
              </button>
              
              <div style={{ textAlign: 'center', marginTop: 12, fontSize: 11, color: 'var(--text3)' }}>
                Powered by Collabrix Secure Intro
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
