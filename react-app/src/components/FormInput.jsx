const base = {
  background:'#111215', border:'1px solid #1e2130',
  color:'var(--text)', borderRadius:8, padding:'10px 14px',
  fontSize:13, width:'100%', outline:'none',
  transition:'border-color .2s, box-shadow .2s',
};
const fo = e=>{e.target.style.borderColor='var(--accent)';e.target.style.boxShadow='0 0 0 3px rgba(255,205,0,.08)';};
const bl = e=>{e.target.style.borderColor='#1e2130';e.target.style.boxShadow='none';};

export const Label    = ({children})=><label style={{fontSize:11,fontWeight:600,letterSpacing:.8,textTransform:'uppercase',color:'var(--text-2)',display:'block',marginBottom:6}}>{children}</label>;
export const Input    = ({style,...p})=><input    style={{...base,...style}} onFocus={fo} onBlur={bl} {...p}/>;
export const Textarea = ({style,...p})=><textarea style={{...base,resize:'vertical',minHeight:80,...style}} onFocus={fo} onBlur={bl} {...p}/>;
export const Select   = ({children,style,...p})=>(
  <select style={{...base,cursor:'pointer',colorScheme:'dark',...style}} onFocus={fo} onBlur={bl} {...p}>
    {children}
  </select>
);
export function BtnPrimary({children,style,...p}){
  return(
    <button style={{
      background:'var(--accent)',color:'#000',fontWeight:700,
      borderRadius:8,padding:'11px 28px',fontSize:13,
      width:'100%',transition:'transform .2s,box-shadow .2s,background .2s',
      letterSpacing:.3,...style}}
      onMouseEnter={e=>{e.currentTarget.style.background='var(--accent2)';e.currentTarget.style.boxShadow='0 0 20px rgba(255,205,0,.3)';}}
      onMouseLeave={e=>{e.currentTarget.style.background='var(--accent)';e.currentTarget.style.boxShadow='none';}}
      {...p}>{children}</button>
  );
}
export function FormCard({title,children}){
  return(
    <div style={{background:'var(--surface)',borderRadius:'var(--radius)',padding:'24px 28px',marginBottom:32,border:'1px solid var(--border)'}}>
      {title&&<h3 style={{fontSize:13,fontWeight:700,letterSpacing:2,textTransform:'uppercase',color:'var(--text-2)',marginBottom:20,paddingBottom:14,borderBottom:'1px solid var(--border)'}}>{title}</h3>}
      {children}
    </div>
  );
}
export function Grid2({children}){
  return <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:16}}>{children}</div>;
}
export function Field({label,children}){
  return(
    <div className="field">
      {label&&<Label>{label}</Label>}
      {children}
    </div>
  );
}
