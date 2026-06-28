import{useEffect,useState}from'react';
import{getMovieCredits,tmdbImg,hasTmdbKey}from'../tmdb';

function Skeleton({w,h,r=6,style={}}){
  return<div className="skeleton" style={{width:w,height:h,borderRadius:r,flexShrink:0,...style}}/>;
}

function Avatar({person,sub}){
  const[err,setErr]=useState(false);
  const photo=!err&&tmdbImg(person.profile_path);
  const initials=person.name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
  return(
    <div style={{textAlign:'center',flexShrink:0,width:100}}>
      <div style={{width:80,height:80,borderRadius:'50%',overflow:'hidden',background:'#2a2a2a',margin:'0 auto 10px',border:'2px solid #333',flexShrink:0}}>
        {photo
          ?<img src={photo} alt={person.name} onError={()=>setErr(true)} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top'}}/>
          :<div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,fontWeight:800,color:'var(--accent)'}}>{initials}</div>
        }
      </div>
      <div style={{fontSize:12,fontWeight:600,color:'#e5e5e5',lineHeight:1.3,wordBreak:'break-word'}}>{person.name}</div>
      {sub&&<div style={{fontSize:11,color:'#737373',marginTop:3,fontStyle:'italic',lineHeight:1.3}}>{sub}</div>}
    </div>
  );
}

export default function MovieModal({movie,onClose}){
  const[credits,setCredits]=useState(null);
  const[loading,setLoading]=useState(true);

  useEffect(()=>{
    let cancelled=false;
    setLoading(true);
    setCredits(null);
    getMovieCredits(movie.title,movie.release_year).then(data=>{
      if(!cancelled){setCredits(data);setLoading(false);}
    });
    return()=>{cancelled=true;};
  },[movie.id]);

  useEffect(()=>{
    const h=e=>e.key==='Escape'&&onClose();
    window.addEventListener('keydown',h);
    return()=>window.removeEventListener('keydown',h);
  },[onClose]);

  useEffect(()=>{
    document.body.style.overflow='hidden';
    return()=>{document.body.style.overflow='';};
  },[]);

  const tmdbDirector=credits?.crew?.find(p=>p.job==='Director');
  const director=tmdbDirector??{name:movie.director,profile_path:null};
  const cast=credits?.cast?.slice(0,10)??[];
  const noKey=!hasTmdbKey();

  return(
    <div className="modal-backdrop" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-box">
        <button onClick={onClose} className="modal-close" aria-label="Fermer">✕</button>

        {/* Hero */}
        <div style={{position:'relative',minHeight:280,overflow:'hidden',background:'#0a0a0a',display:'flex',alignItems:'center'}}>
          {movie.image_url&&(
            <img src={movie.image_url} alt="" aria-hidden
              style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(.22) blur(6px)',transform:'scale(1.08)',zIndex:0}}/>
          )}
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to right,rgba(0,0,0,.92) 0%,rgba(0,0,0,.5) 100%)',zIndex:1}}/>
          <div style={{position:'absolute',bottom:0,left:0,right:0,height:'55%',background:'linear-gradient(to top,#1a1a1a,transparent)',zIndex:1}}/>

          <div style={{position:'relative',zIndex:2,display:'flex',gap:28,padding:'32px 32px 40px',alignItems:'flex-start',width:'100%'}}>
            {movie.image_url&&(
              <img src={movie.image_url} alt={movie.title}
                style={{width:130,height:195,objectFit:'cover',borderRadius:8,flexShrink:0,boxShadow:'0 16px 48px rgba(0,0,0,.7)'}}/>
            )}
            <div style={{flex:1,minWidth:0}}>
              <h2 style={{fontSize:'clamp(20px,3.5vw,34px)',fontWeight:800,lineHeight:1.1,marginBottom:14,letterSpacing:'-1px',color:'#fff'}}>
                {movie.title}
              </h2>
              <div style={{display:'flex',flexWrap:'wrap',fontSize:13.5,color:'rgba(255,255,255,.6)',marginBottom:18}}>
                {[movie.genre,movie.release_year,movie.duration&&`${movie.duration} min`].filter(Boolean).map((v,i,arr)=>(
                  <span key={i} style={{display:'flex',alignItems:'center'}}>
                    {v}{i<arr.length-1&&<span style={{margin:'0 10px',opacity:.35}}>|</span>}
                  </span>
                ))}
              </div>
              {movie.description&&(
                <p style={{fontSize:13.5,color:'rgba(255,255,255,.5)',lineHeight:1.8,marginBottom:20,display:'-webkit-box',WebkitLineClamp:3,WebkitBoxOrient:'vertical',overflow:'hidden'}}>
                  {movie.description}
                </p>
              )}
              {director?.name&&(
                <div style={{fontSize:13,color:'rgba(255,255,255,.45)'}}>
                  Réalisateur · <span style={{color:'#fff',fontWeight:600}}>{director.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Casting */}
        <div style={{padding:'24px 32px 36px'}}>
          <h3 style={{fontSize:15,fontWeight:700,marginBottom:20,color:'#fff',letterSpacing:'.2px'}}>Casting</h3>

          {loading&&(
            <div style={{display:'flex',gap:20,overflow:'hidden'}}>
              {Array.from({length:7}).map((_,i)=>(
                <div key={i} style={{flexShrink:0,width:100,textAlign:'center'}}>
                  <Skeleton w={80} h={80} r={40} style={{margin:'0 auto 10px'}}/>
                  <Skeleton w={80} h={11} r={4} style={{margin:'0 auto 6px'}}/>
                  <Skeleton w={60} h={10} r={4} style={{margin:'0 auto'}}/>
                </div>
              ))}
            </div>
          )}

          {!loading&&cast.length>0&&(
            <div style={{display:'flex',gap:20,overflowX:'auto',paddingBottom:6,scrollbarWidth:'none'}}>
              {cast.map(p=><Avatar key={p.cast_id??p.id} person={p} sub={p.character}/>)}
            </div>
          )}

          {!loading&&cast.length===0&&noKey&&(
            <div style={{background:'#1f1f1f',border:'1px solid #2a2a2a',borderRadius:8,padding:'16px 20px',fontSize:13,color:'#a3a3a3',lineHeight:1.7}}>
              <span style={{color:'var(--accent)',fontWeight:700}}>Pour voir les acteurs avec leurs photos :</span><br/>
              1. Crée un compte gratuit sur{' '}
              <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer" style={{color:'var(--accent)'}}>themoviedb.org/settings/api</a><br/>
              2. Copie ta clé API (v3)<br/>
              3. Ajoute dans <code style={{background:'#2a2a2a',padding:'1px 6px',borderRadius:3}}>react-app/.env</code> :{' '}
              <code style={{background:'#2a2a2a',padding:'1px 6px',borderRadius:3}}>VITE_TMDB_KEY=ta_clé</code>
            </div>
          )}

          {/* Director photo row (when we have it from TMDB) */}
          {!loading&&tmdbDirector&&(
            <div style={{marginTop:28}}>
              <h3 style={{fontSize:15,fontWeight:700,marginBottom:20,color:'#fff'}}>Réalisateur</h3>
              <Avatar person={tmdbDirector} sub="Réalisateur"/>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
