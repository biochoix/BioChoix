/* BioChoix v0.34: contexte interne déduit des antécédents, sans question supplémentaire. */
(()=>{
const form=document.getElementById('profile'), context=document.getElementById('context')||document.getElementById('stage');
if(!form||!context)return;
const disease=location.pathname.split('/').pop().replace('.html','');
const psoriasis=context.id==='context';
const targeted={psoriasis:['ADA','ETA','IFX','CZP','UST','SEC','IXE','BRO','BIM','GUS','RIS','TIL','APR','DEU'], 'dermatite-atopique':['dup','tra','leb','nem','upa','abr','bar'], verneuil:['ada','sec','bim','ifx'], lichen:['jak']}[disease]||[];
const conventional={psoriasis:['MTX','CIC','ACI','UVB'], 'dermatite-atopique':['cyc','mtx','uv'], verneuil:['ab','clinda'], lichen:['pred','aci','hcq','mtx','mmf','uv']}[disease]||[];
const hist=id=>document.querySelector('[data-bc-history="'+id+'"]')?.value||'none';
const failed=id=>['failure','intolerance','partial'].includes(hist(id));
function sync(){
 const priorTarget=targeted.some(id=>hist(id)!=='none');
 const priorFailed=conventional.some(failed);
 context.value=priorTarget?'switch':priorFailed?(psoriasis?'second':'failed'):(psoriasis?'first':'systemic');
 // The older engine has a hidden legacy history block; do not dispatch a context change
 // which would clear history controls. The dedicated individual histories stay accessible.
}
form.addEventListener('change',sync);form.addEventListener('reset',()=>setTimeout(sync,0));
// capture on document before existing capture handlers for pediatric profiles
 document.addEventListener('submit',e=>{if(e.target===form)sync();},true);
sync();
})();
