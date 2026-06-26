import{useState}from'react';

const GBG={
  'Sci-Fi':  ['#05050f','#100040','#1a0060'],
  'Thriller':['#100000','#3a0000','#600000'],
  'Action':  ['#0c0400','#4a1200','#7a2000'],
  'Crime':   ['#08000e','#2a003a','#440060'],
  'Western': ['#100600','#3e1800','#5c2800'],
  'Animation':['#000e18','#003050','#005068'],
  'Drama':   ['#000c0c','#002a30','#004050'],
};

export default function Hero({movie}){
  const[imgErr,setImgErr]=useState(false);
  if(!movie)return<div style={{height:580,background:'var(--surface)'}}/>;
  const[c1,c2,c3]=GBG[movie.genre]||['#141414','#1a1a1a','#222'];
  const hasImg=movie.image_url&&!imgErr;

  const meta=[movie.genre,movie.release_year,movie.duration&&`${movie.duration} min`,movie.director].filter(Boolean);

  return(
    <div style={{position:'relative',height:600,overflow:'hidden',background:`linear-gradient(135deg,${c1} 0%,${c2} 50%,${c3} 100%)`,display:'flex',alignItems:'center'}}>
      {hasImg&&(
        <img src={movie.image_url} alt={movie.title} onError={()=>setImgErr(true)}
          style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top',filter:'brightness(.38) saturate(.75)',zIndex:1}}/>
      )}
      {!hasImg&&(
        <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at 70% 50%,${c3}66 0%,transparent 65%)`,zIndex:1}}/>
      )}

      {/* Gradient gauche */}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(to right,rgba(0,0,0,.95) 0%,rgba(0,0,0,.65) 45%,rgba(0,0,0,.1) 100%)',zIndex:2}}/>
      {/* Fondu bas */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:'40%',background:'linear-gradient(to top,var(--bg),transparent)',zIndex:2}}/>

      <div style={{position:'relative',zIndex:3,padding:'0 clamp(24px,5vw,80px)',maxWidth:660}}>
        <p style={{fontSize:11,fontWeight:700,letterSpacing:3,textTransform:'uppercase',color:'var(--accent)',marginBottom:18}}>
          Film en vedette
        </p>

        <h1 style={{fontSize:'clamp(32px,5vw,58px)',fontWeight:800,lineHeight:1.06,letterSpacing:'-1.5px',marginBottom:18,textShadow:'0 2px 30px rgba(0,0,0,.8)',color:'#fff'}}>
          {movie.title}
        </h1>

        <div style={{display:'flex',alignItems:'center',flexWrap:'wrap',marginBottom:20,fontSize:14,color:'rgba(255,255,255,.7)',fontWeight:500}}>
          {meta.map((item,i)=>(
            <span key={i} style={{display:'flex',alignItems:'center'}}>
              {item}
              {i<meta.length-1&&<span style={{margin:'0 10px',opacity:.35}}>|</span>}
            </span>
          ))}
        </div>

        {movie.description&&(
          <p style={{fontSize:14,color:'rgba(255,255,255,.55)',lineHeight:1.8,maxWidth:480,marginBottom:32,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>
            {movie.description}
          </p>
        )}

        <div style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'center'}}>
          <button style={{
            background:'var(--accent)',color:'#fff',fontWeight:700,border:'none',
            borderRadius:6,padding:'13px 30px',fontSize:14,
            display:'flex',alignItems:'center',gap:9,cursor:'pointer',
            transition:'background .2s,transform .15s'}}
            onMouseEnter={e=>{e.currentTarget.style.background='var(--accent2)';e.currentTarget.style.transform='translateY(-2px)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='var(--accent)';e.currentTarget.style.transform='translateY(0)';}}>
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            Voir le film
          </button>
          <button style={{
            background:'rgba(109,109,110,.65)',color:'#fff',fontWeight:600,
            border:'none',borderRadius:6,padding:'13px 26px',fontSize:14,
            display:'flex',alignItems:'center',gap:9,cursor:'pointer',
            transition:'background .2s'}}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(109,109,110,.9)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(109,109,110,.65)'}>
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
            Plus d'infos
          </button>
        </div>
      </div>
    </div>
  );
}
