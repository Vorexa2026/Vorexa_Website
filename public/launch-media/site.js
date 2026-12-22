(() => {

const steps=[
['Source note','Water at the loading bay.','A site note records water pooling after rain. A photo was logged. The cause and person responsible are not yet confirmed.','Needs review'],
['Proposed action','Inspect the bay and log the cause.','The assistant drafts an inspection task and keeps the source attached. It leaves the assignee and deadline blank until they are confirmed.','Draft action · owner unconfirmed'],
['Human sign-off','No evidence, no close-out.','A reviewer confirms who takes the task and checks the evidence. The issue stays open until that review is recorded.','Open · verification pending']];
for(const sample of document.querySelectorAll('.sample')) {
 const keys=['phase','scenario','detail','state'];
 const buttons=[...sample.querySelectorAll('[data-step]')];
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
 buttons.forEach((a,j)=>a.setAttribute('aria-pressed',String(i===j)));
 keys.forEach((key,k)=>{sample.querySelector('#'+key).textContent=steps[i][k]});
 }));
}
const nav=document.querySelector('.compact');
if(nav){
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.open=false}));
 nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.open){nav.open=false;nav.querySelector('summary').focus()}});
}
const generate=document.getElementById('generate-report'),result=document.getElementById('report-result');
if(generate&&result){
 generate.disabled=false;
 generate.addEventListener('click',()=>{
 result.hidden=false;document.getElementById('sample-pending').hidden=true;
 result.querySelector('h3').focus();
 });
 document.getElementById('print-report').addEventListener('click',()=>window.print());
}

for (const button of document.querySelectorAll("button[data-brief]")) {
 const field = document.getElementById(button.dataset.brief);
 const status = button.parentElement.querySelector(".copy-status");
 button.hidden = false;
 button.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(field.value); status.textContent = "Brief copied."; }
  catch { field.focus(); field.select(); status.textContent = "Text selected. Use your device’s Copy command."; }
 });
}
})();
