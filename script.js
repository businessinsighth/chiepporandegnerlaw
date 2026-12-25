document.documentElement.classList.add('js');
const b=document.querySelector('.menu'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
