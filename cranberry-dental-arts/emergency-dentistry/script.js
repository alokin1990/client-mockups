const toggle=document.querySelector('[data-menu-toggle]');
const menu=document.querySelector('[data-menu]');
if(toggle&&menu){
  const close=()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')};
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open))});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.classList.contains('open')){close();toggle.focus()}});
  document.addEventListener('click',event=>{if(!menu.contains(event.target)&&!toggle.contains(event.target))close()});
  menu.addEventListener('click',event=>{if(event.target.closest('a'))close()});
}
