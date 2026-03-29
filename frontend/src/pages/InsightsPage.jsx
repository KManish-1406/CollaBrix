import React, { useState, useEffect } from 'react';
import ChartBlock from '../components/ChartBlock';
import ScoreRing from '../components/ScoreRing';
import { useData } from '../DataContext';
import { fetchInsights } from '../api';
import { Icons } from '../Icons';

export default function InsightsPage() {
  const { companies, compatibility, loading } = useData();
  const [selected, setSelected] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    if(!loading && compatibility.length > 0) {
      setSelected(compatibility[0]);
    }
  }, [loading, compatibility]);

  useEffect(() => {
    fetchInsights().then(res => setChartData(res));
  }, []);

  if(!selected || !chartData) return <div style={{padding: 40}}>Loading Insights...</div>;

  const compA = companies.find(c => c.id === selected.companyA);
  const compB = companies.find(c => c.id === selected.companyB);
  const colors = ['#4f8ef7','#8b5cf6','#00f5c8','#ec4899','#22c55e','#f59e0b'];

  const successData = {
    labels: chartData.successData.labels,
    datasets:[{
      label: compA?.name, data:[88,72,85,78,91,95],
      borderColor:'#4f8ef7',backgroundColor:'rgba(79,142,247,0.2)',pointBackgroundColor:'#4f8ef7'
    },{
      label: compB?.name, data:[84,90,79,82,88,90],
      borderColor:'#00f5c8',backgroundColor:'rgba(0,245,200,0.15)',pointBackgroundColor:'#00f5c8'
    }]
  };

  const roiTimeData = {
    labels: chartData.roiTimeData.labels,
    datasets:[{
      label:'Projected ROI',fill:true,
      data:[0, 4, 11, 19, 27, 38, parseInt(selected.roiPred)||35],
      borderColor:'#00f5c8',backgroundColor:'rgba(0,245,200,0.12)',tension:0.4
    }]
  };

  const insights = [
    {color:'var(--neon)',    text:`Both companies share cloud-native stack similarities, reducing integration overhead by ~40%.`},
    {color:'var(--blue)',    text:`Market overlap creates immediate up-sell potential across ${compA?.name}'s ${compA?.industry} client base.`},
    {color:'var(--purple)',  text:`Revenue complementarity ($${(parseInt(compA?.revenue)||0) + (parseInt(compB?.revenue)||0)}M combined) signals M&A readiness.`},
    {color:'var(--amber)',   text:`Growth rate differential (+${compA?.growth} vs ${compB?.growth}) offers portfolio diversification.`},
    {color:'var(--pink)',    text:`AI predicts ${selected.success}% success probability based on 120+ historical partnership models.`},
  ];

  const riskScore = selected.risk==='Low'?20:selected.risk==='Medium'?55:80;

  return (
    <div className="page">
      <div className="section-title">AI Partnership Insights</div>
      <div className="section-sub">Deep AI analysis of partnership compatibility, risks, and growth potential</div>
      
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:24}}>
        {compatibility.slice(0,8).map(c => {
          const a = companies.find(x => x.id === c.companyA);
          const b = companies.find(x => x.id === c.companyB);
          return (
            <div 
              key={`${c.companyA}-${c.companyB}`}
              className={'chip'+(selected===c?' active':'')} 
              onClick={() => setSelected(c)}
            >
              {a?.logo} {a?.name} × {b?.logo} {b?.name}
            </div>
          );
        })}
      </div>
      
      <div className="grid-2" style={{marginBottom:24}}>
        <div className="glass" style={{padding:28}}>
          <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:20}}>
            <div style={{flex:1}}>
              <div style={{fontFamily:'Syne',fontWeight:700,fontSize:18,marginBottom:4}}>{compA?.name} × {compB?.name}</div>
              <div style={{fontSize:13,color:'var(--text2)'}}>{selected.synergy}</div>
              <div style={{marginTop:8,display:'flex',gap:8}}>
                <span className="badge badge-green">✓ {selected.risk} Risk</span>
                <span className="badge badge-cyan">ROI {selected.roiPred}</span>
              </div>
            </div>
            <div style={{textAlign:'center'}}>
              <ScoreRing score={selected.score} size={80} color="#00f5c8" />
              <div style={{fontSize:11,color:'var(--text2)',marginTop:4}}>Match Score</div>
            </div>
          </div>
          
          <div style={{marginBottom:20}}>
            {['Technical Fit','Market Synergy','Financial Alignment','Cultural Alignment'].map((label,i) => {
              const val = [88,79,85,78][i];
              return (
                <div key={label} style={{marginBottom:10}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:13,marginBottom:4}}>
                    <span style={{color:'var(--text2)'}}>{label}</span>
                    <span style={{color:colors[i],fontWeight:500}}>{val}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width:val+'%',background:`linear-gradient(90deg,${colors[i]},${colors[(i+2)%6]})`}}></div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div style={{padding:16,background:'rgba(0,245,200,0.06)',border:'1px solid rgba(0,245,200,0.15)',borderRadius:12}}>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
              <Icons.ai /> <span style={{fontFamily:'Syne',fontWeight:600,fontSize:13,color:'var(--neon)'}}>AI Recommendation</span>
            </div>
            <div style={{fontSize:13,color:'var(--text2)',lineHeight:1.6}}>
              Based on industry alignment, tech stack compatibility, and market dynamics, this partnership has a {selected.success}% predicted success rate. Recommend initiating contact within 30 days to maximize market timing.
            </div>
          </div>
        </div>
        
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div className="glass" style={{padding:24}}>
            <div style={{fontFamily:'Syne',fontWeight:700,marginBottom:8}}>Risk Assessment</div>
            <div style={{position:'relative',marginBottom:16}}>
              <div style={{height:16,borderRadius:8,background:'linear-gradient(90deg,#22c55e,#f59e0b,#ef4444)',position:'relative'}}>
                <div style={{position:'absolute',top:-4,width:24,height:24,borderRadius:'50%',background:'#fff',border:`3px solid ${riskScore<35?'#22c55e':riskScore<65?'#f59e0b':'#ef4444'}`,left:`calc(${riskScore}% - 12px)`,transition:'left 0.5s',boxShadow:'0 2px 8px rgba(0,0,0,0.3)'}}></div>
              </div>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--text2)',marginBottom:16}}>
              <span>Low Risk</span><span>Medium</span><span>High Risk</span>
            </div>
            <div style={{textAlign:'center'}}>
              <div className={`badge ${selected.risk==='Low'?'badge-green':selected.risk==='Medium'?'badge-amber':'badge-pink'}`} style={{fontSize:14,padding:'8px 20px'}}>{selected.risk} Risk Profile</div>
              <div style={{fontSize:12,color:'var(--text2)',marginTop:8}}>Based on market, financial & operational factors</div>
            </div>
          </div>
          
          <div className="glass insight-card">
            <div style={{fontFamily:'Syne',fontWeight:700,marginBottom:12,display:'flex',alignItems:'center',gap:8}}>
              <Icons.spark /> AI Key Findings
            </div>
            {insights.map((ins,i) => (
              <div key={i} className="insight-bullet">
                <div className="ib-dot" style={{background:ins.color}}></div>
                <div style={{fontSize:13,color:'var(--text2)',lineHeight:1.5}}>{ins.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="grid-2">
        <div className="glass" style={{padding:24}}>
          <div style={{fontFamily:'Syne',fontWeight:700,marginBottom:16}}>Synergy Radar</div>
          <ChartBlock id="synergyRadar" height={240} config={{type:'radar',data:successData,options:{responsive:true,maintainAspectRatio:false,scales:{r:{grid:{color:'rgba(255,255,255,0.06)'},ticks:{backdropColor:'transparent',color:'#6060a0',font:{size:10}},pointLabels:{color:'#9090c0',font:{size:11}}}},plugins:{legend:{labels:{color:'#9090c0',font:{size:12}}}}}}} />
        </div>
        <div className="glass" style={{padding:24}}>
          <div style={{fontFamily:'Syne',fontWeight:700,marginBottom:16}}>Projected ROI Timeline</div>
          <ChartBlock id="roiTimeline" height={240} config={{type:'line',data:roiTimeData,options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(255,255,255,0.05)'},ticks:{color:'#6060a0',font:{size:11}}},y:{grid:{color:'rgba(255,255,255,0.05)'},ticks:{color:'#6060a0',font:{size:11},callback:v=>v+'%'}}}}}} />
        </div>
      </div>
    </div>
  );
}
