import React from 'react';

export default function ScoreRing({ score, size = 80, color = '#4f8ef7' }) {
  const r = (size / 2) - 8; 
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  
  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
        <circle 
          cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={6}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s ease' }} 
        />
      </svg>
      <div className="score-text" style={{ color }}>{score}</div>
    </div>
  );
}
