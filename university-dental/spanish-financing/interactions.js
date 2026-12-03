const header=document.querySelector('.site-header');
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#primary-nav');
function closeMenu(){header.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));header.classList.toggle('menu-open',!expanded);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&header.classList.contains('menu-open')){closeMenu();menu.focus();}});
matchMedia('(min-width:901px)').addEventListener('change',closeMenu);
document.querySelectorAll('#faq-list details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('#faq-list details').forEach(other=>{if(other!==detail)other.open=false;});}));
const actions=document.querySelector('.mobile-actions');
const heroActions=document.querySelector('#hero-actions');
const finalActions=document.querySelector('.contact-section .actions');
function updateActions(){const show=matchMedia('(max-width:640px)').matches&&heroActions.getBoundingClientRect().bottom<0&&(!finalActions||finalActions.getBoundingClientRect().top>innerHeight);actions.hidden=!show;document.body.classList.toggle('has-mobile-actions',show);}
const actionObserver=new IntersectionObserver(updateActions);actionObserver.observe(heroActions);if(finalActions)actionObserver.observe(finalActions);
let actionFrame=false;addEventListener('scroll',()=>{if(!actionFrame){actionFrame=true;requestAnimationFrame(()=>{actionFrame=false;updateActions();});}},{passive:true});
matchMedia('(max-width:640px)').addEventListener('change',updateActions);addEventListener('resize',updateActions);updateActions();
