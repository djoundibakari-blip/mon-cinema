import{NavLink}from'react-router-dom';
import{useState}from'react';
const LINKS=[{to:'/',label:'Accueil'},{to:'/films',label:'Films'},{to:'/salles',label:'Salles'},{to:'/planning',label:'Planning'}];
export default function Navbar(){
  const[open,setOpen]=useState(false);
  return(
    <>
      <nav style={{position:'sticky',top:0,zIndex:300,background:'rgba(10,10,11,.96)',backdropFilter:'blur(16px)',borderBottom:'1px solid #1e2130'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 28px',height:60,display:'flex',alignItems:'center'}}>
          <NavLink to="/" style={{display:'flex',alignItems:'center',gap:0,marginRight:40,flexShrink:0,textDecoration:'none'}}>
            <span style={{fontWeight:800,fontSize:18,letterSpacing:'-0.5px',lineHeight:1}}>
              <span style={{color:'var(--accent)'}}>My</span><span style={{color:'#e8eaf0'}}>Cinema</span>
            </span>
          </NavLink>
          <div style={{display:'flex',alignItems:'center',flex:1}} className="desk-nav">
            {LINKS.map(l=>(
              <NavLink key={l.to} to={l.to} end={l.to==='/'} className={({isActive})=>'nav-link'+(isActive?' active':'')}>{l.label}</NavLink>
            ))}
          </div>
          <div style={{display:'flex',alignItems:'center',gap:8,background:'#111215',border:'1px solid #1e2130',borderRadius:8,padding:'8px 14px',fontSize:12,color:'#6b7280',width:190,marginRight:12,cursor:'text',transition:'border-color .2s'}}
            className="search-box">
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            Rechercher un film…
          </div>
          <button style={{background:'#111215',border:'1px solid #1e2130',borderRadius:8,width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-2)',flexShrink:0,transition:'border-color .2s,color .2s'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.color='#fff';}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='#1e2130';e.currentTarget.style.color='var(--text-2)';}}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
          </button>
          <button onClick={()=>setOpen(o=>!o)} className="ham" style={{display:'none',background:'none',border:'none',color:'#fff',fontSize:20,marginLeft:12,padding:4,lineHeight:1}}>{open?'✕':'☰'}</button>
        </div>
        {open&&(
          <div style={{background:'#111215',borderTop:'1px solid #1e2130',padding:'10px 16px 16px'}}>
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
