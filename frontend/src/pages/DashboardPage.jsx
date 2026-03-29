import React from 'react';
import ChartBlock from '../components/ChartBlock';
import ScoreRing from '../components/ScoreRing';
import { useData } from '../DataContext';
import { Icons } from '../Icons';

export default function DashboardPage({ onNav }) {
  const { companies, compatibility, loading } = useData();

  if(loading) return <div style={{padding: 40}}>Loading Dashboard...</div>

  const stats = [
    {label:'Total Matches',     val:'284',   change:'+12 this week', icon:'🎯', color:'#4f8ef7', bg:'rgba(79,142,247,0.12)'},
    {label:'Active Partnerships',val:'18',   change:'+3 this month', icon:'🤝', color:'#8b5cf6', bg:'rgba(139,92,246,0.12)'},
    {label:'Avg. ROI Potential', val:'34%',  change:'+4.2% vs last', icon:'📈', color:'#00f5c8', bg:'rgba(0,245,200,0.12)'},
    {label:'Success Rate',       val:'87%',  change:'Industry top 5%',icon:'⭐', color:'#ec4899', bg:'rgba(236,72,153,0.12)'},
  ];

  const topPartners = companies.slice(0,6).map((c,i) => {
    const pair = compatibility.find(p => p.companyA === c.id || p.companyB === c.id);
    return {...c, score: pair ? pair.score : 70+i*3};
  });

  const roiData = {
    labels:['Q1','Q2','Q3','Q4','Q1\'24','Q2\'24','Q3\'24','Q4\'24'],
    datasets:[{
      label:'ROI %',fill:true,
      data:[18,24,29,35,32,42,38,51],
      borderColor:'#4f8ef7',backgroundColor:'rgba(79,142,247,0.15)',
      tension:0.4,pointRadius:4,pointBackgroundColor:'#4f8ef7'
    },{
      label:'Industry Avg',fill:false,
      data:[14,16,18,20,19,22,21,24],
      borderColor:'rgba(139,92,246,0.6)',borderDash:[5,5],
      tension:0.4,pointRadius:0
    }]
  };
  
  const industryData = {
    labels:['SaaS/AI','FinTech','HealthTech','CleanTech','E-Commerce','Other'],
    datasets:[{data:[32,24,18,12,9,5],backgroundColor:['#4f8ef7','#8b5cf6','#00f5c8','#22c55e','#ec4899','#f59e0b'],borderWidth:0}]
  };
  const colors = ['#4f8ef7','#8b5cf6','#00f5c8','#ec4899','#22c55e','#f59e0b'];

  return (
    <div className="page">
      <div className="grid-4" style={{marginBottom: 24}}>
        {stats.map(s => (
          <div key={s.label} className="glass stat-card">
            <div className="stat-icon" style={{background:s.bg}}>{s.icon}</div>
            <div className="stat-val" style={{color:s.color}}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change" style={{color:'var(--text2)'}}>
              <span style={{color:'var(--neon)'}}>↑ </span>{s.change}
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid-2" style={{marginBottom: 24}}>
        <div className="glass" style={{padding: 24}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <div>
              <div style={{fontFamily:'Syne',fontWeight:700,fontSize:16}}>ROI Performance</div>
              <div style={{fontSize:12,color:'var(--text2)'}}>Partnership returns over time</div>
            </div>
            <div className="badge badge-blue"><Icons.trend /> +34%</div>
          </div>
          <ChartBlock id="roiChart" height={200} config={{type:'line',data:roiData,options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(255,255,255,0.05)'},ticks:{color:'#6060a0',font:{size:11}}},y:{grid:{color:'rgba(255,255,255,0.05)'},ticks:{color:'#6060a0',font:{size:11},callback:v=>v+'%'}}}}}} />
        </div>
        
        <div className="glass" style={{padding: 24}}>
          <div style={{fontFamily:'Syne',fontWeight:700,fontSize:16,marginBottom:4}}>Partner Industry Mix</div>
          <div style={{fontSize:12,color:'var(--text2)',marginBottom:16}}>Distribution of matched partners</div>
          <ChartBlock id="industryChart" height={200} config={{type:'doughnut',data:industryData,options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{display:false}}}}} />
          <div style={{display:'flex',flexWrap:'wrap',gap:'6px 12px',marginTop:12}}>
            {industryData.labels.map((l,i) => (
              <div key={l} style={{display:'flex',alignItems:'center',gap:6,fontSize:11,color:'var(--text2)'}}>
                <div style={{width:8,height:8,borderRadius:2,background:colors[i]}}></div>{l}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div style={{fontFamily:'Syne',fontWeight:700,fontSize:18,marginBottom:6}}>Recommended Partners</div>
      <div style={{fontSize:13,color:'var(--text2)',marginBottom:20}}>AI-curated matches based on your profile and goals</div>
      
      <div className="grid-3">
        {topPartners.map(p => (
          <div key={p.id} className="glass partner-card" onClick={() => onNav('insights')}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
              <div className="partner-avatar" style={{background:`linear-gradient(135deg,${colors[p.id%6]},${colors[(p.id+2)%6]})`}}>{p.logo}</div>
              <ScoreRing score={p.score} size={56} color={p.score>85?'#00f5c8':p.score>75?'#4f8ef7':'#8b5cf6'} />
            </div>
            <div className="partner-name">{p.name}</div>
            <div className="partner-industry">{p.industry}</div>
            <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:12}}>
              {p.stack.slice(0,3).map(s => <span key={s} className="badge badge-blue" style={{fontSize:11}}>{s}</span>)}
            </div>
            <div className="partner-meta">
              <div className="partner-meta-row"><span>Revenue</span><span>{p.revenue}</span></div>
              <div className="partner-meta-row"><span>Growth</span><span style={{color:'var(--neon)'}}>{p.growth}</span></div>
            </div>
            <div className="compat-bar" style={{marginTop:12}}>
              <div className="compat-fill" style={{width:p.score+'%',background:`linear-gradient(90deg,${colors[p.id%6]},${colors[(p.id+2)%6]})`}}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
