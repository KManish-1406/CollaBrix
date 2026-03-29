import React, { useState } from 'react';
import ScoreRing from '../components/ScoreRing';
import CompanyModal from '../components/CompanyModal';
import { useData } from '../DataContext';
import { runAiMatch } from '../api';
import { Icons } from '../Icons';

export default function MatchingPage() {
  const { companies, compatibility } = useData();
  const [form, setForm] = useState({industry:'',goal:'',budget:'',size:'',risk:''});
  const [results, setResults] = useState([]);
  const [loadingMatch, setLoadingMatch] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sortBy, setSortBy] = useState('score');
  const [filterIndustry, setFilterIndustry] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState(null);
  
  const colors = ['#4f8ef7','#8b5cf6','#00f5c8','#ec4899','#22c55e','#f59e0b'];
  const industries = ['All', ...new Set(companies.map(c=>c.industry))];

  const runMatch = async () => {
    setLoadingMatch(true);
    try {
      const data = await runAiMatch(form);
      setResults(data);
      setSearched(true);
    } catch (e) {
      console.error("Match prediction failed:", e);
    }
    setLoadingMatch(false);
  };

  const filtered = results
    .filter(r => filterIndustry==='All' || r.industry===filterIndustry)
    .sort((a,b) => sortBy==='score' ? b.score-a.score : a.name.localeCompare(b.name));

  return (
    <div className="page">
      <div className="section-title">AI Partner Matching</div>
      <div className="section-sub">Fill in your preferences and our AI will find the most compatible partners</div>
      
      <div className="glass" style={{padding:28,marginBottom:28}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16,marginBottom:20}}>
          <div>
            <label>Industry / Sector</label>
            <input className="input" placeholder="e.g. FinTech, SaaS..." value={form.industry} onChange={e=>setForm({...form,industry:e.target.value})} />
          </div>
          <div>
            <label>Partnership Goal</label>
            <select className="input" value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}>
              <option value="">Select goal...</option>
              {['Co-develop Product','Market Expansion','Technology Licensing','Merger & Acquisition','Joint Venture','Channel Partnership'].map(g=><option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label>Budget Range</label>
            <select className="input" value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}>
              <option value="">Select budget...</option>
              {['<$100K','$100K–$500K','$500K–$1M','$1M–$5M','>$5M'].map(b=><option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label>Company Size</label>
            <select className="input" value={form.size} onChange={e=>setForm({...form,size:e.target.value})}>
              <option value="">Any size</option>
              {['Small','Mid','Large'].map(s=><option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label>Risk Tolerance</label>
            <select className="input" value={form.risk} onChange={e=>setForm({...form,risk:e.target.value})}>
              <option value="">Any risk level</option>
              {['Low','Medium','High'].map(r=><option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <button className="btn btn-primary" onClick={runMatch}>
          {loadingMatch ? '⏳ Matching...' : <><Icons.spark /> Run AI Match</>}
        </button>
      </div>

      {loadingMatch && (
        <div style={{textAlign:'center',padding:'60px 0'}}>
          <div style={{display:'inline-block',width:48,height:48,border:'3px solid var(--border)',borderTop:'3px solid var(--blue)',borderRadius:'50%',animation:'spin 0.8s linear infinite'}}></div>
          <div style={{marginTop:16,color:'var(--text2)',fontSize:14}}>AI analyzing compatibility patterns...</div>
        </div>
      )}

      {searched && !loadingMatch && (
        <div>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20,flexWrap:'wrap',gap:12}}>
            <div>
              <div style={{fontFamily:'Syne',fontWeight:700,fontSize:16}}>{filtered.length} Matches Found</div>
              <div style={{fontSize:13,color:'var(--text2)'}}>Sorted by AI compatibility score</div>
            </div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
              <select className="input" style={{width:160,height:36}} value={filterIndustry} onChange={e=>setFilterIndustry(e.target.value)}>
                {industries.map(i=><option key={i} value={i}>{i}</option>)}
              </select>
              <select className="input" style={{width:140,height:36}} value={sortBy} onChange={e=>setSortBy(e.target.value)}>
                <option value="score">Sort: Score</option>
                <option value="name">Sort: Name</option>
              </select>
            </div>
          </div>
          
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16}}>
            {filtered.map(p => (
              <div key={p.id} className="glass partner-card" style={{ cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }} onClick={() => setSelectedCompany(p)}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
                  <div style={{display:'flex',alignItems:'center',gap:12}}>
                    <div className="partner-avatar" style={{width:44,height:44,borderRadius:12,background:`linear-gradient(135deg,${colors[p.id%6]},${colors[(p.id+2)%6]})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>{p.logo}</div>
                    <div>
                      <div className="partner-name" style={{fontSize:15}}>{p.name}</div>
                      <div style={{fontSize:12,color:'var(--text2)'}}>{p.industry}</div>
                    </div>
                  </div>
                  <ScoreRing score={p.score} size={52} color={p.score>85?'#00f5c8':'#4f8ef7'} />
                </div>
                
                <div style={{display:'flex',gap:6,marginBottom:12,flexWrap:'wrap'}}>
                  <span className="badge badge-blue" style={{fontSize:11}}>{p.location.split(',')[1]?.trim()||'USA'}</span>
                  <span className={`badge ${p.compat?.risk==='Low'?'badge-green':'badge-amber'}`} style={{fontSize:11}}>{p.compat?.risk||'Low'} Risk</span>
                  <span className="badge badge-cyan" style={{fontSize:11}}>{p.growth}</span>
                </div>
                
                <div className="compat-bar">
                  <div className="compat-fill" style={{width:p.score+'%',background:'linear-gradient(90deg,#4f8ef7,#8b5cf6)'}}></div>
                </div>
                
                <div style={{display:'flex',justifyContent:'space-between',marginTop:10,marginBottom:6,fontSize:12,color:'var(--text2)'}}>
                  <span>Revenue: {p.revenue}</span>
                  {p.compat && <span style={{color:'var(--neon)'}}>ROI: {p.compat.roiPred}</span>}
                </div>
                
                {p.insights && (
                   <div style={{marginTop:12,padding:10,background:'rgba(255,255,255,0.03)',borderRadius:8,border:'1px solid var(--border)',fontSize:11,color:'var(--text2)',lineHeight:1.5}}>
                      <div style={{color:'var(--neon)',display:'flex',alignItems:'center',gap:4,marginBottom:4,fontWeight:600}}><Icons.spark /> AI Reasoning:</div>
                      {p.insights.text}
                   </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {selectedCompany && (
        <CompanyModal company={selectedCompany} onClose={() => setSelectedCompany(null)} />
      )}
    </div>
  );
}
