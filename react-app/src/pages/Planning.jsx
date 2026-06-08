import{useEffect,useState}from'react';
import{api}from'../api';
import{Select,BtnPrimary,FormCard,Grid2,Field}from'../components/FormInput';

function detectConflicts(ss){
  const ids=new Set();const byRoom={};
  ss.forEach(s=>(byRoom[s.room_id]=byRoom[s.room_id]||[]).push(s));
  Object.values(byRoom).forEach(list=>{
    list.sort((a,b)=>new Date(a.start_time)-new Date(b.start_time));
    for(let i=0;i<list.length-1;i++){
      if((new Date(list[i+1].start_time)-new Date(list[i].start_time))/3600000<3){
        ids.add(list[i].id);ids.add(list[i+1].id);
      }
    }
  });
  return ids;
}

function ScreeningRow({s,conflict}){
  const dt=new Date(s.start_time);
  const time=dt.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  const day=dt.toLocaleDateString('fr-FR',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});
  return(
    <div style={{
      background:'var(--card)',borderRadius:8,
      border:`1px solid ${conflict?'rgba(239,68,68,.5)':'var(--border)'}`,
      padding:'16px 20px',
      display:'grid',gridTemplateColumns:'auto 1fr auto',gap:20,alignItems:'center',
      transition:'border-color .2s',
      ...(conflict?{boxShadow:'0 0 0 1px rgba(239,68,68,.15)'}:{})
    }} className={conflict?'':'sr'}>
      <div style={{
        background:conflict?'rgba(239,68,68,.1)':'rgba(255,205,0,.08)',
        border:`1px solid ${conflict?'rgba(239,68,68,.2)':'rgba(255,205,0,.15)'}`,
        borderRadius:8,padding:'10px 14px',textAlign:'center',minWidth:58
      }}>
        <div style={{fontSize:17,fontWeight:800,color:conflict?'var(--danger)':'var(--accent)',lineHeight:1}}>{time}</div>
      </div>
      <div>
        <div style={{fontWeight:600,fontSize:14,display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}}>
          {s.movie_title}
          {conflict&&(
            <span style={{fontSize:10,fontWeight:700,letterSpacing:.8,textTransform:'uppercase',color:'var(--danger)',background:'rgba(239,68,68,.1)',border:'1px solid rgba(239,68,68,.25)',padding:'2px 8px',borderRadius:4}}>
              Conflit
            </span>
          )}
        </div>
        <div style={{fontSize:12,color:'var(--muted)',marginTop:3}}>{s.room_name}</div>
      </div>
      <div style={{fontSize:12,color:'var(--muted)',textAlign:'right',textTransform:'capitalize',whiteSpace:'nowrap'}}>{day}</div>
    </div>
  );
}

export default function Planning({toast}){
  const[ss,setSs]=useState([]);
  const[movies,setMovies]=useState([]);
  const[rooms,setRooms]=useState([]);
  const[form,setForm]=useState({movie_id:'',room_id:'',start_time:''});
  const load=()=>api.getScreenings().then(setSs);
  useEffect(()=>{load();api.getMovies().then(setMovies);api.getRooms().then(r=>setRooms(r.filter(x=>parseInt(x.active)===1)));},[]);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const conflicts=detectConflicts(ss);

  function handleSubmit(e){
    e.preventDefault();
    api.createScreening({movie_id:parseInt(form.movie_id),room_id:parseInt(form.room_id),start_time:form.start_time.replace('T',' ')+':00'})
      .then(res=>{
        if(res.error)toast(res.error,'error');
        else{toast('Séance ajoutée au planning','success');setForm({movie_id:'',room_id:'',start_time:''});load();}
      });
  }

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh',padding:'40px 28px',maxWidth:1280,margin:'0 auto'}} className="page-enter">
      <div style={{marginBottom:32}}>
        <h1 style={{fontSize:26,fontWeight:800,letterSpacing:'-0.5px'}}>Planning des <span style={{color:'var(--accent)'}}>Séances</span></h1>
        <p style={{fontSize:13,color:'var(--muted)',marginTop:6}}>{ss.length} séance{ss.length!==1?'s':''} planifiée{ss.length!==1?'s':''}</p>
      </div>

      <FormCard title="Planifier une séance">
        <form onSubmit={handleSubmit}>
          <Grid2>
            <Field label="Film *">
              <Select value={form.movie_id} onChange={f('movie_id')} required>
                <option value="">Sélectionner un film</option>
                {movies.map(m=><option key={m.id} value={m.id}>{m.title} ({m.duration} min)</option>)}
              </Select>
            </Field>
            <Field label="Salle *">
              <Select value={form.room_id} onChange={f('room_id')} required>
                <option value="">Sélectionner une salle</option>
                {rooms.map(r=><option key={r.id} value={r.id}>{r.name} — {r.type}</option>)}
              </Select>
            </Field>
            <Field label="Date et heure *" style={{gridColumn:'1/-1'}}>
              <input type="datetime-local" value={form.start_time} onChange={f('start_time')} required
                style={{background:'#111215',border:'1px solid #1e2130',color:'var(--text)',borderRadius:8,padding:'10px 14px',fontSize:13,outline:'none',width:'100%',colorScheme:'dark',transition:'border-color .2s,box-shadow .2s'}}
                onFocus={e=>{e.target.style.borderColor='var(--accent)';e.target.style.boxShadow='0 0 0 3px rgba(255,205,0,.08)';}}
                onBlur={e=>{e.target.style.borderColor='#1e2130';e.target.style.boxShadow='none';}}/>
            </Field>
          </Grid2>
          <BtnPrimary type="submit" style={{marginTop:16}}>Ajouter la séance</BtnPrimary>
        </form>
      </FormCard>

      {conflicts.size>0&&(
        <div style={{background:'rgba(239,68,68,.06)',border:'1px solid rgba(239,68,68,.25)',borderRadius:8,padding:'14px 18px',marginBottom:24,display:'flex',gap:12,alignItems:'flex-start'}}>
          <svg width="16" height="16" fill="none" stroke="var(--danger)" strokeWidth="2" viewBox="0 0 24 24" style={{flexShrink:0,marginTop:1}}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <div>
            <div style={{fontSize:13,fontWeight:600,color:'#fca5a5',marginBottom:2}}>Conflits de planning détectés</div>
            <div style={{fontSize:12,color:'rgba(252,165,165,.7)'}}>Certaines séances dans la même salle sont séparées de moins de 3 heures.</div>
          </div>
        </div>
      )}

      <div className="sec-title" style={{marginBottom:16}}>Séances planifiées</div>
      {ss.length===0
        ?(
          <div style={{textAlign:'center',padding:'80px 20px',color:'var(--muted)'}}>
            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24" style={{opacity:.3,display:'block',margin:'0 auto 16px'}}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            <p style={{fontSize:14}}>Aucune séance planifiée</p>
          </div>
        )
        :<div style={{display:'flex',flexDirection:'column',gap:8}}>
          {ss.map(s=><ScreeningRow key={s.id} s={s} conflict={conflicts.has(s.id)}/>)}
        </div>
      }
      <style>{`@keyframes pr{0%,100%{box-shadow:0 0 0 0 rgba(239,68,68,.3)}60%{box-shadow:0 0 0 6px rgba(239,68,68,0)}}`}</style>
    </div>
  );
}
