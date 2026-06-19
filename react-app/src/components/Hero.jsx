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
  const[c1,c2,c3]=GBG[movie.genre]||['#0a0a0b','#141518','#1e2130'];
  const hasImg=movie.image_url&&!imgErr;

  return(
    <div style={{position:'relative',minHeight:580,overflow:'hidden',background:`linear-gradient(135deg,${c1} 0%,${c2} 50%,${c3} 100%)`,display:'flex',alignItems:'center'}}>
      {hasImg&&(
        <div style={{position:'absolute',right:0,top:0,bottom:0,width:'42%',zIndex:1,overflow:'hidden'}}>
          <img src={movie.image_url} alt={movie.title} onError={()=>setImgErr(true)}
            style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top',filter:'brightness(.7) saturate(.9)'}}/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to right,'+c1+' 0%,transparent 40%)'}}/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,'+c1+' 0%,transparent 35%)'}}/>
        </div>
      )}
      {!hasImg&&(
        <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at 70% 50%,${c3}66 0%,transparent 65%)`}}/>
      )}
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:'40%',background:'linear-gradient(to top,var(--bg),transparent)',zIndex:2}}/>

      <div style={{position:'relative',zIndex:3,padding:'80px clamp(24px,5vw,72px)',maxWidth:660}}>
        <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(255,205,0,.1)',border:'1px solid rgba(255,205,0,.2)',borderRadius:4,padding:'4px 12px',marginBottom:22}}>
          <span style={{color:'var(--accent)',fontSize:10,fontWeight:700,letterSpacing:3,textTransform:'uppercase'}}>En vedette</span>
        </div>

        <h1 style={{fontSize:'clamp(32px,5vw,60px)',fontWeight:800,lineHeight:1.06,letterSpacing:'-2px',marginBottom:18,textShadow:'0 2px 30px rgba(0,0,0,.6)'}}>{movie.title}</h1>

        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:22}}>
          {movie.genre&&<Chip label={movie.genre} accent/>}
          {movie.release_year&&<Chip label={movie.release_year}/>}
          {movie.duration&&<Chip label={`${movie.duration} min`}/>}
          {movie.director&&<Chip label={movie.director}/>}
        </div>

        {movie.description&&(
          <p style={{fontSize:13.5,color:'rgba(255,255,255,.6)',lineHeight:1.8,maxWidth:480,marginBottom:32,display:'-webkit-box',WebkitLineClamp:3,WebkitBoxOrient:'vertical',overflow:'hidden'}}>
            {movie.description}
          </p>
        )}

        <div style={{display:'flex',gap:14,flexWrap:'wrap',alignItems:'center'}}>
          <button style={{
            background:'var(--accent)',color:'#000',fontWeight:700,border:'none',
            borderRadius:8,padding:'14px 36px',fontSize:14,letterSpacing:.3,
            display:'flex',alignItems:'center',gap:10,cursor:'pointer',
            transition:'background .2s,box-shadow .2s,transform .2s'}}
            onMouseEnter={e=>{e.currentTarget.style.background='var(--accent2)';e.currentTarget.style.boxShadow='0 0 28px rgba(255,205,0,.4)';e.currentTarget.style.transform='translateY(-2px)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='var(--accent)';e.currentTarget.style.boxShadow='none';e.currentTarget.style.transform='translateY(0)';}}>
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            Voir le film
          </button>
          <button style={{
            background:'transparent',color:'rgba(255,255,255,.75)',fontWeight:500,
            border:'1px solid rgba(255,255,255,.2)',borderRadius:8,padding:'13px 28px',fontSize:14,
            cursor:'pointer',transition:'background .2s,border-color .2s,color .2s'}}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,.08)';e.currentTarget.style.borderColor='rgba(255,255,255,.4)';e.currentTarget.style.color='#fff';}}
            onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.borderColor='rgba(255,255,255,.2)';e.currentTarget.style.color='rgba(255,255,255,.75)';}}>
            Bande-annonce
          </button>
        </div>
      </div>
    </div>
  );
}
function Chip({label,accent}){
  return(
    <span style={{
      background:accent?'var(--accent)':'rgba(255,255,255,.08)',
      color:accent?'#000':'rgba(255,255,255,.7)',
      border:accent?'none':'1px solid rgba(255,255,255,.1)',
      fontSize:11,fontWeight:accent?700:500,padding:'4px 12px',borderRadius:4,letterSpacing:.3
    }}>{label}</span>
  );
}
