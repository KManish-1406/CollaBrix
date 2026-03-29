import React, { useState } from 'react';
import ChartBlock from '../components/ChartBlock';
import { useData } from '../DataContext';

export default function ComparePage() {
  const { companies, history } = useData();
  const [sel, setSel] = useState([1,3,7]);
  const [tab, setTab] = useState('overview');
  
  const colors = ['#4f8ef7','#8b5cf6','#00f5c8'];
  const selected = sel.map(id => companies.find(c => c.id === id));

  const metrics = [
    {label:'Industry',      vals: selected.map(c=>c?.industry||'–')},
    {label:'Revenue',       vals: selected.map(c=>c?.revenue||'–')},
    {label:'Growth',        vals: selected.map(c=>c?.growth||'–')},
    {label:'Company Size',  vals: selected.map(c=>c?.size||'–')},
    {label:'Headquarters',  vals: selected.map(c=>c?.location.split(',')[0]||'–')},
    {label:'Founded',       vals: selected.map(c=>c?.founded||'–')},
    {label:'Employees',     vals: selected.map(c=>c?.employees?.toLocaleString()||'–')},
    {label:'Tech Stack',    vals: selected.map(c=>c?.stack.join(', ')||'–')},
  ];

  const radarData = {
    labels:['Revenue','Growth','Team','Tech','Market','ROI'],
    datasets: selected.map((c,i)=>({
      label:c?.name,
      data:[
        Math.min(parseInt(c?.revenue)||0, 200)/2,
        parseInt(c?.growth||0),
        Math.min((c?.employees||0)/10, 100),
        75+i*5,
        60+i*10,
        70+i*7,
      ],
      borderColor:colors[i],backgroundColor:colors[i]+'20',pointBackgroundColor:colors[i]
    }))
  };

  const barData = {
    labels: selected.map(c=>c?.name||'–'),
    datasets:[{
      label:'Employees',data:selected.map(c=>c?.employees||0),
      backgroundColor:colors.slice(0,sel.length),borderRadius:8,borderSkipped:false
    }]
  };

  return (
    <div className="page">
      <div className="section-title">Compare Partners</div>
      <div className="section-sub">Side-by-side analysis with AI-powered insights</div>
      
      <div className="glass" style={{padding:20,marginBottom:24}}>
        <div style={{marginBottom:8,fontSize:13,color:'var(--text2)',fontWeight:500}}>Select up to 3 companies to compare:</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {companies.map(c => (
            <div 
              key={c.id}
              className={'chip'+(sel.includes(c.id)?' active':'')}
              onClick={()=>setSel(prev=>prev.includes(c.id)?prev.filter(x=>x!==c.id):prev.length<3?[...prev,c.id]:prev)}
            >
              {c.logo} {c.name}
            </div>
          ))}
        </div>
      </div>
      
      <div className="tabs">
        {['overview','charts','history'].map(t=>(
          <div key={t} className={`tab${tab===t?' active':''}`} onClick={()=>setTab(t)}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </div>
        ))}
      </div>
      
      {tab==='overview' && (
        <div>
          <div style={{display:'flex',gap:16,overflowX:'auto',paddingBottom:8}}>
            <div style={{width:140,flexShrink:0}}></div>
            {selected.map((c,i) => c && (
              <div key={c.id} style={{flex:1,minWidth:150}}>
                <div className="glass2" style={{padding:16,textAlign:'center',borderTop:`3px solid ${colors[i]}`}}>
                  <div style={{fontSize:28,marginBottom:8}}>{c.logo}</div>
                  <div style={{fontFamily:'Syne',fontWeight:700,fontSize:16}}>{c.name}</div>
                  <div style={{fontSize:12,color:'var(--text2)',marginTop:4}}>{c.industry}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{marginTop:16}}>
            {metrics.map(m => (
              <div key={m.label} style={{display:'flex',gap:16,marginBottom:8}}>
                <div style={{width:140,flexShrink:0,padding:'12px 0',fontSize:13,color:'var(--text2)',fontWeight:500}}>{m.label}</div>
                {m.vals.map((v,i) => (
                  <div key={i} style={{flex:1,minWidth:150,padding:'10px 16px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:10,fontSize:13}}>{v}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {tab==='charts' && (
        <div className="grid-2">
          <div className="glass" style={{padding:24}}>
            <div style={{fontFamily:'Syne',fontWeight:700,marginBottom:16}}>Radar Analysis</div>
            <ChartBlock id="radarChart" height={260} config={{type:'radar',data:radarData,options:{responsive:true,maintainAspectRatio:false,scales:{r:{grid:{color:'rgba(255,255,255,0.06)'},ticks:{color:'#6060a0',font:{size:10}},pointLabels:{color:'#9090c0',font:{size:12}}}},plugins:{legend:{labels:{color:'#9090c0',font:{size:12}}}}}}} />
          </div>
          <div className="glass" style={{padding:24}}>
            <div style={{fontFamily:'Syne',fontWeight:700,marginBottom:16}}>Team Size</div>
            <ChartBlock id="barChart" height={260} config={{type:'bar',data:barData,options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(255,255,255,0.05)'},ticks:{color:'#9090c0'}},y:{grid:{color:'rgba(255,255,255,0.05)'},ticks:{color:'#9090c0'}}}}}} />
          </div>
        </div>
      )}
      
      {tab==='history' && (
        <div className="glass" style={{padding:0,overflow:'hidden'}}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {['Partnership','Year','Duration','Outcome','ROI','Notes'].map(h=><th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {history.map(r => (
                  <tr key={r.id}>
                    <td><span style={{fontWeight:500}}>{r.companies}</span></td>
                    <td>{r.year}</td>
                    <td>{r.duration}</td>
                    <td><span className={`badge ${r.outcome==='Success'?'badge-green':r.outcome==='Active'?'badge-blue':'badge-amber'}`}>{r.outcome}</span></td>
                    <td><span style={{color:'var(--neon)',fontWeight:500}}>{r.roi}</span></td>
                    <td style={{color:'var(--text2)',fontSize:12}}>{r.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
