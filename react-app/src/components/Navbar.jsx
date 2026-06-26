import{NavLink}from'react-router-dom';
import{useState}from'react';
const LINKS=[{to:'/',label:'Accueil'},{to:'/films',label:'Films'},{to:'/salles',label:'Salles'},{to:'/planning',label:'Planning'}];
export default function Navbar(){
  const[open,setOpen]=useState(false);
  return(
    <>
      <nav style={{position:'sticky',top:0,zIndex:300,background:'rgba(20,20,20,.97)',backdropFilter:'blur(16px)',borderBottom:'1px solid #2a2a2a'}}>
        <div style={{maxWidth:1400,margin:'0 auto',padding:'0 28px',height:64,display:'flex',alignItems:'center'}}>
          <NavLink to="/" style={{display:'flex',alignItems:'center',gap:8,marginRight:40,flexShrink:0,textDecoration:'none'}}>
            <div style={{width:30,height:30,background:'var(--accent)',borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              <svg width="14" height="14" fill="#fff" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <span style={{fontWeight:800,fontSize:18,letterSpacing:'-0.5px',lineHeight:1}}>
              <span style={{color:'var(--accent)'}}>My</span><span style={{color:'#e5e5e5'}}>Cinema</span>
            </span>
          </NavLink>

          <div style={{display:'flex',alignItems:'center',flex:1}} className="desk-nav">
            {LINKS.map(l=>(
              <NavLink key={l.to} to={l.to} end={l.to==='/'} className={({isActive})=>'nav-link'+(isActive?' active':'')}>{l.label}</NavLink>
            ))}
          </div>

          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <div style={{display:'flex',alignItems:'center',gap:8,background:'#1f1f1f',border:'1px solid #2a2a2a',borderRadius:8,padding:'8px 14px',fontSize:12,color:'#737373',width:190,cursor:'text',transition:'border-color .2s'}} className="search-box">
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              Rechercher un film…
            </div>

            <button style={{background:'transparent',border:'none',color:'#a3a3a3',width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:8,transition:'color .2s'}}
              onMouseEnter={e=>e.currentTarget.style.color='#fff'}
              onMouseLeave={e=>e.currentTarget.style.color='#a3a3a3'}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>

            <div style={{width:34,height:34,borderRadius:'50%',background:'var(--accent)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:14,color:'#fff',cursor:'pointer',flexShrink:0,letterSpacing:'.5px'}}>
              M
            </div>
          </div>

          <button onClick={()=>setOpen(o=>!o)} className="ham" style={{display:'none',background:'none',border:'none',color:'#fff',fontSize:20,marginLeft:12,padding:4,lineHeight:1}}>{open?'✕':'☰'}</button>
        </div>
        {open&&(
          <div style={{background:'#1a1a1a',borderTop:'1px solid #2a2a2a',padding:'10px 16px 16px'}}>
            {LINKS.map(l=>(
              <NavLink key={l.to} to={l.to} end={l.to==='/'} onClick={()=>setOpen(false)}
                className={({isActive})=>'nav-link'+(isActive?' active':'')}
                style={{display:'block',padding:'11px 14px',borderRadius:6}}>{l.label}</NavLink>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
