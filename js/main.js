// js/main.js — comportamiento compartido por todas las páginas del portal
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// menú móvil
const bg=$('#bg');if(bg)bg.onclick=()=>{const o=$('#nv').classList.toggle('open');bg.setAttribute('aria-expanded',o)};
// botón volver arriba
const up=$('#up');if(up)up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// índice lateral: clic = desplazarse a la sección
document.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s){document.getElementById(s.dataset.s).scrollIntoView({behavior:'smooth'})}});

// plan de estudios: lee la variable PLAN definida en carreras/<carrera>/plan.js
function plan(P,tb,pt){const T=$(tb),W=$(pt);if(!T||!W)return;
function yr(k){[...T.children].forEach(b=>b.setAttribute('aria-selected',b.textContent===k));
W.innerHTML='<table><tr><th class="n">N°</th><th>Materia</th><th class="n">Teoría</th><th class="n">Práctica</th><th class="n">Total</th></tr>'+P[k].map((m,i)=>`<tr><td class="n">${i+1}</td><td>${m[0]}</td><td class="n">${m[1]}</td><td class="n">${m[2]}</td><td class="n">${m[3]}</td></tr>`).join('')+'</table>'}
Object.keys(P).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.setAttribute('role','tab');b.onclick=()=>yr(k);T.appendChild(b)});yr(Object.keys(P)[0])}
if(typeof PLAN!=='undefined')plan(PLAN,'#tb','#pt');

// resaltar en el índice la sección visible
const sec=$$('.cb section'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('aside.idx button').forEach(b=>b.classList.toggle('act',b.dataset.s===e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});sec.forEach(s=>io.observe(s));
