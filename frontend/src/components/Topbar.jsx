import React, { useState } from 'react';
import { Icons } from '../Icons';

export default function Topbar({ title, darkMode, toggleDark, addNotif }) {
  const [search, setSearch] = useState('');
  
  return (
    <div className="topbar">
      <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 18 }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)' }}>
            <Icons.search />
          </div>
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            placeholder="Search partners..." 
            style={{ paddingLeft: 36, width: 220, height: 36, border: '1px solid var(--border)', borderRadius: 50, background: 'var(--surface)', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: 'DM Sans' }} 
          />
        </div>
        <button 
          onClick={() => addNotif({ id: Date.now(), icon: '💬', title: 'New Message', msg: 'GreenBridge wants to connect' })} 
          style={{ width: 36, height: 36, borderRadius: 50, background: 'var(--surface)', border: '1px solid var(--border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text2)' }}
        >
          <Icons.bell />
        </button>
        <button 
          onClick={toggleDark} 
          style={{ width: 36, height: 36, borderRadius: 50, background: 'var(--surface)', border: '1px solid var(--border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text2)' }}
        >
          {darkMode ? <Icons.sun /> : <Icons.moon />}
        </button>
      </div>
    </div>
  );
}
