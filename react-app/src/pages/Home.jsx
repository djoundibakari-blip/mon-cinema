import{useEffect,useState,useRef}from'react';
import{Link}from'react-router-dom';
import{api}from'../api';
import Hero from'../components/Hero';
import MovieCard from'../components/MovieCard';
import MovieModal from'../components/MovieModal';

function ScrollSection({title,seeAllTo,children}){
  const ref=useRef(null);
  const scroll=dir=>ref.current?.scrollBy({left:dir*620,behavior:'smooth'});
  return(
    <section style={{marginBottom:52}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
        <h2 className="sec-title">{title}</h2>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          {seeAllTo&&<Link to={seeAllTo} style={{fontSize:13,color:'var(--accent)',fontWeight:600,whiteSpace:'nowrap'}}>Voir tout →</Link>}
          <div style={{display:'flex',gap:6}}>
            <button onClick={()=>scroll(-1)} className="arr-btn">‹</button>
            <button onClick={()=>scroll(1)} className="arr-btn">›</button>
          </div>
        </div>
      </div>
      <div ref={ref} className="scroll-row">
        {children}
      </div>
    </section>
  );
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
  const[selected,setSelected]=useState(null);
  useEffect(()=>{
    api.getMovies().then(setMovies);
    api.getRooms().then(setRooms);
    api.getScreenings().then(setScreenings);
  },[]);

  const trending=movies.slice(0,8);
  const latest=[...movies].reverse().slice(0,8);

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh'}} className="page-enter">
      {selected&&<MovieModal movie={selected} onClose={()=>setSelected(null)}/>}
      <Hero movie={movies[0]||null}/>

      <div style={{maxWidth:1400,margin:'0 auto',padding:'48px 28px 72px'}}>

        {trending.length>0&&(
          <ScrollSection title="Tendances" seeAllTo="/films">
            {trending.map(m=>(
              <div key={m.id} style={{width:185,flexShrink:0}}>
                <MovieCard movie={m} onClick={setSelected}/>
              </div>
            ))}
          </ScrollSection>
        )}

        {latest.length>0&&(
          <ScrollSection title="Nouveaux Films" seeAllTo="/films">
            {latest.map(m=>(
              <div key={m.id} style={{width:185,flexShrink:0}}>
                <MovieCard movie={m} onClick={setSelected}/>
              </div>
            ))}
          </ScrollSection>
        )}

        {screenings.length>0&&(
          <section style={{marginBottom:52}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
              <h2 className="sec-title">Prochaines séances</h2>
              <Link to="/planning" style={{fontSize:13,color:'var(--accent)',fontWeight:600}}>Voir tout →</Link>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {screenings.slice(-5).reverse().map(s=><ScreeningRow key={s.id} s={s}/>)}
            </div>
          </section>
        )}

        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}} className="sg">
          <StatCard label="Films"   value={movies.length}     desc="dans le catalogue"   to="/films"/>
          <StatCard label="Salles"  value={rooms.length}      desc="salles configurées"  to="/salles"/>
          <StatCard label="Séances" value={screenings.length} desc="séances planifiées"  to="/planning"/>
        </div>
      </div>
    </div>
  );
}
