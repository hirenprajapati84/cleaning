
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.navlinks');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('[data-mail-form]');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const to=form.dataset.email||'YOUR-EMAIL@example.com';const subject=encodeURIComponent('Altis website enquiry – '+(d.get('service')||'Commercial cleaning'));const body=encodeURIComponent([...d.entries()].map(([k,v])=>k+': '+v).join('\n'));window.location.href=`mailto:${to}?subject=${subject}&body=${body}`;});}
