document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function setMenu(open){if(!toggle||!nav)return;toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);}
if(toggle&&nav){toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));nav.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false)});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus()}})}
const choice=document.querySelector('#service-choice'),next=document.querySelector('#inquiry-next');
const alias={'Field Technology Services':'Field Services','Infrastructure & Lifecycle Services':'Infrastructure Solutions','Operational Enablement':'Infrastructure Solutions'};
const requested=new URLSearchParams(location.search).get('service');const service=alias[requested]||requested;
if(choice&&[...choice.options].some(option=>option.value===service))choice.value=service;
if(next&&['http:','https:'].includes(location.protocol))next.value=new URL('thanks.html',location.href).href;