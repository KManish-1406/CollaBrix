import React, { useState } from 'react';
import { Icons } from '../Icons';

export default function LandingPage({ onEnter }) {
  const [showDemo, setShowDemo] = useState(false);
  const features = [
    {icon:'🧠',title:'AI-Powered Matching',desc:'Our ML engine analyzes 50+ compatibility vectors to surface your ideal partner.',color:'rgba(79,142,247,0.12)',accent:'var(--blue)'},
    {icon:'📊',title:'ROI Prediction',desc:'Forecast revenue impact and partnership success probability before you commit.',color:'rgba(139,92,246,0.12)',accent:'var(--purple)'},
    {icon:'🔒',title:'Risk Intelligence',desc:'Real-time risk scoring with market, legal, and operational factor analysis.',color:'rgba(0,245,200,0.12)',accent:'var(--neon)'},
    {icon:'⚡',title:'Instant Insights',desc:'Get deep AI explanations for every recommendation, not just scores.',color:'rgba(236,72,153,0.12)',accent:'var(--pink)'},
    {icon:'🌐',title:'Global Network',desc:'Access 50,000+ vetted companies across 120 industries worldwide.',color:'rgba(34,211,238,0.12)',accent:'var(--cyan)'},
    {icon:'📈',title:'Live Analytics',desc:'Track partnership performance with real-time dashboards and alerts.',color:'rgba(245,158,11,0.12)',accent:'var(--amber)'},
  ];
  const steps = [
    {title:'Create Profile',desc:'Tell us about your company, goals, and ideal partnership criteria.'},
    {title:'AI Analysis',desc:'Our engine processes your data against thousands of potential partners.'},
    {title:'Review Matches',desc:'Explore ranked matches with full AI transparency and scoring.'},
    {title:'Connect & Grow',desc:'Initiate partnerships with AI-guided negotiation support.'},
  ];
  
  return (
    <div style={{minHeight:'100vh'}}>
      <nav className="nav nav-glass">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <img src="/logo.png" alt="Collabrix Logo" style={{ height: 40, objectFit: 'contain', borderRadius: 10, background: '#fff', padding: 2 }} />
        </div>
        <div style={{display:'flex',gap:24,fontSize:14,color:'var(--text2)'}}>
          {['Features','Partners','Pricing','About'].map(l=><span key={l} style={{cursor:'pointer',transition:'color 0.2s'}} onMouseEnter={e=>e.target.style.color='var(--text)'} onMouseLeave={e=>e.target.style.color='var(--text2)'}>{l}</span>)}
        </div>
        <div style={{display:'flex',gap:10}}>
          <button className="btn btn-outline" style={{padding:'8px 20px'}} onClick={onEnter}>Sign In</button>
          <button className="btn btn-primary" style={{padding:'8px 20px'}} onClick={onEnter}>Get Started</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg">
          <div className="orb" style={{width:600,height:600,background:'radial-gradient(circle,rgba(79,142,247,0.3),transparent 70%)',top:'-10%',left:'-5%',animationDelay:'0s'}}></div>
          <div className="orb" style={{width:500,height:500,background:'radial-gradient(circle,rgba(139,92,246,0.25),transparent 70%)',top:'20%',right:'-5%',animationDelay:'3s'}}></div>
          <div className="orb" style={{width:300,height:300,background:'radial-gradient(circle,rgba(0,245,200,0.15),transparent 70%)',bottom:'10%',left:'30%',animationDelay:'6s'}}></div>
        </div>
        <div style={{position:'relative',zIndex:1,maxWidth:800}}>
          <div style={{display:'inline-flex',alignItems:'center',gap:8,padding:'6px 16px',background:'rgba(0,245,200,0.1)',border:'1px solid rgba(0,245,200,0.2)',borderRadius:50,fontSize:13,color:'var(--neon)',marginBottom:24}}>
            ✨ AI-Powered Platform  •  500+ Successful Partnerships
          </div>
          <h1><span className="hero-gradient">Find the Perfect<br/>Business Partner</span> with AI</h1>
          <p style={{fontSize:18,color:'var(--text2)',maxWidth:560,margin:'0 auto 36px',lineHeight:1.7}}>
            Collabrix uses advanced machine learning to match you with the most compatible business partners, predict ROI, and minimize risk — all in minutes.
          </p>
          <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
            <button className="btn btn-primary" style={{fontSize:15,padding:'14px 32px'}} onClick={onEnter}>🚀 Get Started Free</button>
            <button className="btn btn-outline" style={{fontSize:15,padding:'14px 32px'}} onClick={() => setShowDemo(true)}>▶ Watch Demo</button>
          </div>
          <div style={{marginTop:48,display:'flex',justifyContent:'center',gap:32,flexWrap:'wrap'}}>
            {[['500+','Companies'],['87%','Match Accuracy'],['$2.4B','ROI Generated'],['120','Industries']].map(([v,l])=>(
              <div key={l} style={{textAlign:'center'}}>
                <div style={{fontFamily:'Syne',fontWeight:800,fontSize:28,background:'var(--grad)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{v}</div>
                <div style={{fontSize:13,color:'var(--text2)'}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'80px 48px',maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:48}}>
          <h2 style={{fontFamily:'Syne',fontWeight:800,fontSize:36,marginBottom:12}}>Everything you need to</h2>
          <h2 style={{fontFamily:'Syne',fontWeight:800,fontSize:36,background:'var(--grad)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>find the right partner</h2>
          <p style={{fontSize:16,color:'var(--text2)',marginTop:12}}>Powered by AI trained on thousands of successful business partnerships</p>
        </div>
        <div className="features-grid">
          {features.map(f=>(
            <div key={f.title} className="glass feature-card">
              <div className="feature-icon" style={{background:f.color}}>{f.icon}</div>
              <h3 style={{fontFamily:'Syne',fontWeight:700,fontSize:17,marginBottom:8,color:f.accent}}>{f.title}</h3>
              <p style={{fontSize:14,color:'var(--text2)',lineHeight:1.6}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{padding:'60px 48px 80px',background:'var(--bg2)'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontFamily:'Syne',fontWeight:800,fontSize:32}}>How Collabrix works</h2>
            <p style={{fontSize:15,color:'var(--text2)',marginTop:8}}>From profile to partnership in 4 simple steps</p>
          </div>
          <div className="steps">
            {steps.map(s=>(
              <div key={s.title} className="glass step-card">
                <h3 style={{fontFamily:'Syne',fontWeight:700,fontSize:16,marginBottom:8,marginTop:8}}>{s.title}</h3>
                <p style={{fontSize:14,color:'var(--text2)',lineHeight:1.5}}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'80px 48px',maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',padding:'60px',background:'linear-gradient(135deg,rgba(79,142,247,0.1),rgba(139,92,246,0.1))',border:'1px solid var(--border)',borderRadius:24}}>
          <h2 style={{fontFamily:'Syne',fontWeight:800,fontSize:36,marginBottom:16}}>Ready to find your ideal<br/>business partner?</h2>
          <p style={{color:'var(--text2)',marginBottom:28,fontSize:15}}>Join 2,000+ companies already using Collabrix to build transformative partnerships</p>
          <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
            <button className="btn btn-neon" style={{fontSize:15,padding:'14px 36px'}} onClick={onEnter}>⚡ Start Free Trial</button>
            <button className="btn btn-outline" style={{fontSize:15,padding:'14px 36px'}} onClick={onEnter}>📞 Talk to Sales</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <img src="/logo.png" alt="Collabrix Logo" style={{ height: 32, objectFit: 'contain', borderRadius: 8, background: '#fff', padding: 2 }} />
        </div>
        <div style={{fontSize:13,color:'var(--text2)'}}>© 2024 Collabrix Inc. All rights reserved.</div>
        <div style={{display:'flex',gap:16,fontSize:13,color:'var(--text2)'}}>
          {['Privacy','Terms','Contact'].map(l=><span key={l} style={{cursor:'pointer'}}>{l}</span>)}
        </div>
      </footer>

      {showDemo && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(5, 8, 22, 0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }} onClick={() => setShowDemo(false)}>
          <div style={{ position: 'relative', width: '90%', maxWidth: 900, background: 'var(--bg2)', borderRadius: 24, padding: 8, border: '1px solid var(--border)' }} onClick={e => e.stopPropagation()}>
            {/* Close Button */}
            <button onClick={() => setShowDemo(false)} style={{
              position: 'absolute', top: -16, right: -16, background: 'var(--surface)',
              border: '1px solid var(--border)', borderRadius: 50, width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text)', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
            }}>
              <Icons.x />
            </button>
            
            {/* Embedded Video Placeholder */}
            <div style={{ width: '100%', aspectRatio: '16/9', background: '#000', borderRadius: 16, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               {/* Replace this YouTube URL with your actual Hackathon Pitch video later */}
               <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                  title="Collabrix Demo Video" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
               </iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
