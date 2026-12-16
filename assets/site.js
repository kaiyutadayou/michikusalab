const menuButton=document.querySelector('.menu-button');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
  });
}
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const filters=document.querySelectorAll('[data-filter]');
const cards=document.querySelectorAll('[data-category]');
filters.forEach(button=>{
  button.addEventListener('click',()=>{
    filters.forEach(item=>item.classList.remove('active'));
    button.classList.add('active');
    const filter=button.dataset.filter;
    cards.forEach(card=>{
      card.hidden=filter!=='all'&&!card.dataset.category.split(' ').includes(filter);
    });
  });
});
document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});
