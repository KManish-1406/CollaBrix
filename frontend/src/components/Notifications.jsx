import React from 'react';
import { Icons } from '../Icons';

export default function Notifications({ notifs, dismiss }) {
  return (
    <div className="notif">
      {notifs.map(n => (
        <div key={n.id} className="notif-item">
          <span style={{ fontSize: 18 }}>{n.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 2 }}>{n.title}</div>
            <div style={{ color: 'var(--text2)', fontSize: 12 }}>{n.msg}</div>
          </div>
          <button 
            onClick={() => dismiss(n.id)} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text2)', padding: 2 }}
          >
            <Icons.x />
          </button>
        </div>
      ))}
    </div>
  );
}
