import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function ChartBlock({ id, config, height = 220 }) {
  const ref = useRef(null); 
  const chartRef = useRef(null);
  
  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(ref.current, config);
    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [config]);
  
  return (
    <div style={{ position: 'relative', width: '100%', height }}>
      <canvas ref={ref} id={id}></canvas>
    </div>
  );
}
