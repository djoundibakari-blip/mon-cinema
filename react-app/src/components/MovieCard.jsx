import{useState}from'react';
import{api}from'../api';

const GBG={
  'Sci-Fi':'linear-gradient(160deg,#05050f,#12006a)',
  'Thriller':'linear-gradient(160deg,#0a0000,#5a0000)',
  'Action':'linear-gradient(160deg,#0a0200,#7a1800)',
  'Crime':'linear-gradient(160deg,#060010,#420060)',
  'Western':'linear-gradient(160deg,#080400,#5c2800)',
  'Animation':'linear-gradient(160deg,#000c14,#004a68)',
  'Drama':'linear-gradient(160deg,#000a0a,#004050)',
};

export default function MovieCard({movie,onDelete,onClick,size}){
  const[imgErr,setImgErr]=useState(false);
  const h=size==='lg'?340:248;
  const bg=GBG[movie.genre]||'linear-gradient(160deg,#0a0a0b,#1a1d27)';
  const hasImg=movie.image_url&&!imgErr;

  async function del(e){
    e.stopPropagation();
    if(!confirm('Supprimer ce film ?'))return;
    await api.deleteMovie(movie.id);
    onDelete&&onDelete(movie.id);
  }

  return(
    <div className="mc" style={{background:bg,position:'relative',cursor:'pointer'}} onClick={()=>onClick&&onClick(movie)}>
      <div style={{height:h,overflow:'hidden',position:'relative',display:'flex',alignItems:'center',justifyContent:'center'}}>
        {hasImg&&(
          <img src={movie.image_url} alt={movie.title} onError={()=>setImgErr(true)}
            className="mc-img"
            style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
        )}
        {!hasImg&&(
          <div style={{width:'100%',height:'100%',background:bg,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <span style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:'uppercase',color:'rgba(255,255,255,.2)'}}>{movie.genre||'Film'}</span>
          </div>
        )}
        <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.1) 50%,transparent 100%)'}}/>
        {movie.genre&&(
          <div style={{position:'absolute',top:10,left:10,background:'rgba(0,0,0,.6)',backdropFilter:'blur(8px)',border:'1px solid rgba(255,255,255,.1)',borderRadius:20,padding:'3px 10px',fontSize:10,fontWeight:700,color:'rgba(255,255,255,.85)',textTransform:'uppercase',letterSpacing:1}}>
            {movie.genre}
          </div>
        )}
        <div className="mc-overlay">
          <button style={{background:'var(--accent)',color:'#fff',borderRadius:50,padding:'9px 22px',fontWeight:700,fontSize:12}}>Voir</button>
          {onDelete&&<button onClick={del} style={{background:'rgba(239,68,68,.9)',color:'#fff',borderRadius:50,padding:'9px 16px',fontWeight:700,fontSize:12}}>Retirer</button>}
        </div>
      </div>
      <div style={{padding:'12px 6px 6px'}}>
        <div style={{fontWeight:700,fontSize:13,lineHeight:1.35,overflow:'hidden',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical'}}>{movie.title}</div>
        <div style={{fontSize:11,color:'var(--muted)',marginTop:4,display:'flex',gap:6}}>
          {movie.release_year&&<span>{movie.release_year}</span>}
          {movie.duration&&<><span style={{opacity:.4}}>·</span><span>{movie.duration} min</span></>}
        </div>
      </div>
    </div>
  );
}
