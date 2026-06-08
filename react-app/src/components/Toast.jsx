const C={success:'var(--success)',error:'var(--danger)',info:'var(--accent)'};
const IC={
  success:<svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>,
  error:  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  info:   <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>,
};
export default function Toast({toasts}){
  if(!toasts.length)return null;
  return(
    <>
      <style>{`@keyframes tIn{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
      <div style={{position:'fixed',bottom:24,right:24,zIndex:9999,display:'flex',flexDirection:'column',gap:10}}>
        {toasts.map(t=>(
          <div key={t.id} style={{
            background:'#18191e',
            border:`1px solid ${C[t.type]||C.info}33`,
            borderLeft:`3px solid ${C[t.type]||C.info}`,
            borderRadius:8,padding:'13px 16px',minWidth:270,maxWidth:340,
            boxShadow:'0 8px 32px rgba(0,0,0,.8)',
            display:'flex',alignItems:'center',gap:12,fontSize:13,
            animation:'tIn .3s cubic-bezier(.4,0,.2,1)',
          }}>
            <span style={{color:C[t.type]||C.info,flexShrink:0,display:'flex'}}>{IC[t.type]||IC.info}</span>
            <span style={{color:'var(--text)',lineHeight:1.4}}>{t.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
