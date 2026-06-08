import{useEffect,useState}from'react';
import{api}from'../api';
import{Input,Select,BtnPrimary,FormCard,Grid2,Field}from'../components/FormInput';

const TYPE_COLOR={'IMAX':'#3b82f6','3D':'#8b5cf6','4DX':'#f97316','Standard':'#6b7280'};

function RoomCard({r}){
  const pct=Math.min(Math.round(r.capacity/500*100),100);
  const active=parseInt(r.active)===1;
  const tc=TYPE_COLOR[r.type]||TYPE_COLOR.Standard;
  return(
    <div className="card" style={{padding:'22px 24px'}}>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18}}>
        <div>
          <div style={{fontSize:16,fontWeight:700,letterSpacing:'-0.3px',marginBottom:4}}>{r.name}</div>
          <span style={{fontSize:10,fontWeight:700,letterSpacing:1,textTransform:'uppercase',color:tc,background:`${tc}18`,padding:'3px 10px',borderRadius:4}}>
            {r.type}
          </span>
        </div>
        <span style={{
          fontSize:10,fontWeight:700,letterSpacing:.8,textTransform:'uppercase',
          color:active?'#000':'var(--muted)',
          background:active?'var(--accent)':'var(--border)',
          padding:'4px 10px',borderRadius:4
        }}>{active?'Active':'Inactive'}</span>
      </div>
      <div>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginBottom:8}}>
          <span style={{color:'var(--muted)',fontWeight:500}}>Capacité</span>
          <span style={{color:'var(--accent)',fontWeight:700}}>{r.capacity} places</span>
        </div>
        <div style={{background:'var(--border)',borderRadius:99,height:4,overflow:'hidden'}}>
          <div style={{height:'100%',width:`${pct}%`,background:'linear-gradient(to right,var(--accent),var(--accent2))',borderRadius:99,transition:'width .8s cubic-bezier(.4,0,.2,1)'}}/>
        </div>
        <div style={{fontSize:10,color:'var(--muted)',marginTop:6,textAlign:'right'}}>{pct}% de capacité max.</div>
      </div>
    </div>
  );
}

export default function Salles({toast}){
  const[rooms,setRooms]=useState([]);
  const[form,setForm]=useState({name:'',capacity:'',type:'Standard'});
  const load=()=>api.getRooms().then(setRooms);
  useEffect(()=>{load();},[]);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));

  function handleSubmit(e){
    e.preventDefault();
    api.createRoom({...form,capacity:parseInt(form.capacity)}).then(res=>{
      if(res.error)toast(res.error,'error');
      else{toast('Salle créée avec succès','success');setForm({name:'',capacity:'',type:'Standard'});load();}
    });
  }

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh',padding:'40px 28px',maxWidth:1280,margin:'0 auto'}} className="page-enter">
      <div style={{marginBottom:32}}>
        <h1 style={{fontSize:26,fontWeight:800,letterSpacing:'-0.5px'}}>Gestion des <span style={{color:'var(--accent)'}}>Salles</span></h1>
        <p style={{fontSize:13,color:'var(--muted)',marginTop:6}}>{rooms.length} salle{rooms.length!==1?'s':''} configurée{rooms.length!==1?'s':''}</p>
      </div>

      <FormCard title="Ajouter une salle">
        <form onSubmit={handleSubmit}>
          <Grid2>
            <Field label="Nom de la salle *"><Input placeholder="ex. Salle Lumière" value={form.name} onChange={f('name')} required/></Field>
            <Field label="Capacité (places) *"><Input type="number" placeholder="ex. 120" value={form.capacity} onChange={f('capacity')} required min="1"/></Field>
            <Field label="Type de salle" style={{gridColumn:'1/-1'}}>
              <Select value={form.type} onChange={f('type')} style={{gridColumn:'1/-1'}}>
                <option>Standard</option><option>IMAX</option><option>3D</option><option>4DX</option>
              </Select>
            </Field>
          </Grid2>
          <BtnPrimary type="submit" style={{marginTop:16}}>Créer la salle</BtnPrimary>
        </form>
      </FormCard>

      <div className="sec-title" style={{marginBottom:20}}>Salles disponibles</div>
      {rooms.length===0
        ?(
          <div style={{textAlign:'center',padding:'80px 20px',color:'var(--muted)'}}>
            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24" style={{opacity:.3,display:'block',margin:'0 auto 16px'}}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            <p style={{fontSize:14}}>Aucune salle configurée</p>
          </div>
        )
        :<div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:16}} className="rg">
          {rooms.map(r=><RoomCard key={r.id} r={r}/>)}
        </div>
      }
    </div>
  );
}
