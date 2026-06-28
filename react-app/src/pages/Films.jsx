import{useEffect,useState}from'react';
import{api}from'../api';
import MovieCard from'../components/MovieCard';
import MovieModal from'../components/MovieModal';
import{Input,Textarea,BtnPrimary,FormCard,Grid2,Field}from'../components/FormInput';

const PP=8;
const empty={title:'',director:'',release_year:'',duration:'',genre:'',description:''};

function EmptyState(){
  return(
    <div style={{textAlign:'center',padding:'80px 20px',color:'var(--muted)'}}>
      <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24" style={{opacity:.3,marginBottom:16,display:'block',margin:'0 auto 16px'}}><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 8h10M7 12h7M7 16h5"/></svg>
      <p style={{fontSize:14}}>Aucun film dans le catalogue</p>
    </div>
  );
}

export default function Films({toast}){
  const[movies,setMovies]=useState([]);
  const[page,setPage]=useState(1);
  const[form,setForm]=useState(empty);
  const[selected,setSelected]=useState(null);
  const load=()=>api.getMovies().then(setMovies);
  useEffect(()=>{load();},[]);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const slice=movies.slice((page-1)*PP,page*PP);
  const pages=Math.ceil(movies.length/PP);

  function handleDelete(id){
    api.deleteMovie(id).then(res=>{
      if(res.error)toast(res.error,'error');
      else{toast('Film retiré du catalogue');load();}
    });
  }
  function handleSubmit(e){
    e.preventDefault();
    api.createMovie({...form,release_year:parseInt(form.release_year),duration:parseInt(form.duration)}).then(res=>{
      if(res.error)toast(res.error,'error');
      else{toast('Film ajouté avec succès','success');setForm(empty);load();}
    });
  }

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh',padding:'40px 28px',maxWidth:1280,margin:'0 auto'}} className="page-enter">
      {selected&&<MovieModal movie={selected} onClose={()=>setSelected(null)}/> }
      <div style={{marginBottom:32}}>
        <h1 style={{fontSize:26,fontWeight:800,letterSpacing:'-0.5px'}}>Catalogue <span style={{color:'var(--accent)'}}>Films</span></h1>
        <p style={{fontSize:13,color:'var(--muted)',marginTop:6}}>{movies.length} film{movies.length!==1?'s':''} enregistré{movies.length!==1?'s':''}</p>
      </div>

      <FormCard title="Ajouter un film">
        <form onSubmit={handleSubmit}>
          <Grid2>
            <Field label="Titre *"><Input placeholder="ex. Inception" value={form.title} onChange={f('title')} required/></Field>
            <Field label="Réalisateur"><Input placeholder="ex. Christopher Nolan" value={form.director} onChange={f('director')}/></Field>
            <Field label="Année de sortie *"><Input type="number" placeholder="ex. 2010" value={form.release_year} onChange={f('release_year')} required/></Field>
            <Field label="Durée (minutes) *"><Input type="number" placeholder="ex. 148" value={form.duration} onChange={f('duration')} required/></Field>
            <Field label="Genre" style={{gridColumn:'1/-1'}}><Input placeholder="ex. Sci-Fi, Thriller, Action…" value={form.genre} onChange={f('genre')} style={{gridColumn:'1/-1'}}/></Field>
            <Field label="Synopsis" style={{gridColumn:'1/-1'}}><Textarea placeholder="Résumé du film…" value={form.description} onChange={f('description')} style={{gridColumn:'1/-1'}}/></Field>
          </Grid2>
          <BtnPrimary type="submit" style={{marginTop:16}}>Enregistrer le film</BtnPrimary>
        </form>
      </FormCard>

      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
        <div className="sec-title" style={{margin:0}}>Films disponibles</div>
        {pages>1&&(
          <div style={{display:'flex',gap:6}}>
            {Array.from({length:pages},(_,i)=>i+1).map(p=>(
              <button key={p} onClick={()=>{setPage(p);window.scrollTo({top:0,behavior:'smooth'});}}
                style={{width:32,height:32,borderRadius:6,border:'1px solid',borderColor:p===page?'var(--accent)':'var(--border)',background:p===page?'rgba(255,205,0,.1)':'transparent',color:p===page?'var(--accent)':'var(--muted)',fontSize:12,fontWeight:600,transition:'all .2s'}}>{p}</button>
            ))}
          </div>
        )}
      </div>

      {slice.length===0
        ?<EmptyState/>
        :<div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16}} className="fg">
          {slice.map(m=><MovieCard key={m.id} movie={m} onDelete={handleDelete} onClick={setSelected}/>)}
        </div>
      }
    </div>
  );
}
