import{useEffect,useState}from'react';
import{Link}from'react-router-dom';
import{api}from'../api';
import Hero from'../components/Hero';
import MovieCard from'../components/MovieCard';

const GBG={
  'Sci-Fi':'linear-gradient(160deg,#05050f,#12006a)',
  'Thriller':'linear-gradient(160deg,#0a0000,#5a0000)',
  'Action':'linear-gradient(160deg,#0a0200,#7a1800)',
  'Crime':'linear-gradient(160deg,#060010,#420060)',
  'Western':'linear-gradient(160deg,#080400,#5c2800)',
  'Animation':'linear-gradient(160deg,#000c14,#004a68)',
  'Drama':'linear-gradient(160deg,#000a0a,#004050)',
};

function SecTitle({children}){
  return<div className="sec-title">{children}</div>;
}

function StatCard({label,value,desc,to}){
  return(
    <Link to={to} className="stat-card">
      <div style={{fontSize:11,color:'var(--text-2)',textTransform:'uppercase',letterSpacing:1,fontWeight:600,marginBottom:10}}>{label}</div>
      <div style={{fontSize:40,fontWeight:800,color:'var(--accent)',lineHeight:1,marginBottom:6}}>{value??'—'}</div>
      <div style={{fontSize:12,color:'var(--muted)'}}>{desc}</div>
      <div style={{marginTop:14,fontSize:11,color:'var(--text-2)',display:'flex',alignItems:'center',gap:6}}>
        <span>Gérer</span>
        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </Link>
  );
}

function WideCard({movie}){
  if(!movie)return null;
  const[imgErr,setImgErr]=useState(false);
  const bg=GBG[movie.genre]||'linear-gradient(160deg,#0a0a0b,#1a1d27)';
  const hasImg=movie.image_url&&!imgErr;
  return(
    <div className="wc" style={{borderRadius:10,overflow:'hidden',background:bg,position:'relative',height:230,display:'flex',alignItems:'flex-end',cursor:'pointer'}}>
      {hasImg&&(
        <img src={movie.image_url} alt={movie.title} onError={()=>setImgErr(true)}
          style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'center 25%',filter:'brightness(.5)'}}/>
      )}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.2) 55%,transparent 100%)'}}/>
      <div style={{position:'relative',zIndex:2,padding:'0 24px 24px'}}>
        {movie.genre&&<div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:'uppercase',color:'var(--accent)',marginBottom:6}}>{movie.genre}</div>}
        <div style={{fontWeight:800,fontSize:19,letterSpacing:'-0.5px',lineHeight:1.2,textShadow:'0 2px 12px rgba(0,0,0,.8)'}}>{movie.title}</div>
        <div style={{fontSize:12,color:'rgba(255,255,255,.5)',marginTop:5}}>
          {[movie.release_year,movie.duration&&`${movie.duration} min`].filter(Boolean).join(' · ')}
        </div>
      </div>
    </div>
  );
}

function ScreeningRow({s}){
  const dt=new Date(s.start_time);
  const time=dt.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  const date=dt.toLocaleDateString('fr-FR',{weekday:'short',day:'2-digit',month:'short'});
  return(
    <div className="sr" style={{background:'var(--card)',borderRadius:8,border:'1px solid var(--border)',padding:'14px 20px',display:'grid',gridTemplateColumns:'56px 1fr auto',alignItems:'center',gap:16,transition:'border-color .2s'}}>
      <div style={{textAlign:'center'}}>
        <div style={{fontSize:17,fontWeight:800,color:'var(--accent)',lineHeight:1}}>{time}</div>
      </div>
      <div>
        <div style={{fontWeight:600,fontSize:14,lineHeight:1.3}}>{s.movie_title}</div>
        <div style={{fontSize:12,color:'var(--muted)',marginTop:2}}>{s.room_name}</div>
      </div>
      <div style={{fontSize:12,color:'var(--muted)',textAlign:'right',textTransform:'capitalize'}}>{date}</div>
    </div>
  );
}

export default function Home(){
  const[movies,setMovies]=useState([]);
  const[rooms,setRooms]=useState([]);
  const[screenings,setScreenings]=useState([]);
  useEffect(()=>{
    api.getMovies().then(setMovies);
    api.getRooms().then(setRooms);
    api.getScreenings().then(setScreenings);
  },[]);

  const trending=movies.slice(0,5);
  const latest=movies.slice(5,10);
  const banners=movies.slice(8,10);

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh'}} className="page-enter">
      <Hero movie={movies[0]||null}/>
      <div style={{maxWidth:1280,margin:'0 auto',padding:'48px 28px 72px'}}>

        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginBottom:56}} className="sg">
          <StatCard label="Films"   value={movies.length}     desc="dans le catalogue"   to="/films"/>
          <StatCard label="Salles"  value={rooms.length}      desc="salles configurées"  to="/salles"/>
          <StatCard label="Séances" value={screenings.length} desc="séances planifiées"  to="/planning"/>
        </div>

        {trending.length>0&&(
          <section style={{marginBottom:48}}>
            <SecTitle>Tendances</SecTitle>
            <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:14}} className="g5">
              {trending.map(m=><MovieCard key={m.id} movie={m}/>)}
            </div>
          </section>
        )}

        {latest.length>0&&(
          <section style={{marginBottom:48}}>
            <SecTitle>Nouveaux Films</SecTitle>
            <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:14}} className="g5">
              {latest.map(m=><MovieCard key={m.id} movie={m}/>)}
            </div>
          </section>
        )}

        {banners.length>0&&(
          <section style={{marginBottom:48}}>
            <SecTitle>À l'affiche</SecTitle>
            <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:16}} className="g2r">
              {banners.map(m=><WideCard key={m.id} movie={m}/>)}
            </div>
          </section>
        )}

        {screenings.length>0&&(
          <section>
            <SecTitle>Prochaines séances</SecTitle>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {screenings.slice(-5).reverse().map(s=><ScreeningRow key={s.id} s={s}/>)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
