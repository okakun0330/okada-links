(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>[...document.querySelectorAll(s)];
if(!('IntersectionObserver' in window))return;
document.documentElement.classList.add('js');

// scroll progress
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{className:'progress'}));
bar.setAttribute('aria-hidden','true');
const move=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};
addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move();

// count up: the final text stays in the HTML
const count=el=>{
  const node=el.firstChild,full=node.textContent,m=full.match(/[\d,]+/);
  if(!m||still)return;
  const to=+m[0].replace(/,/g,''),t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/1300),v=Math.round(to*(1-Math.pow(1-p,3)));
    node.textContent=p<1?full.replace(m[0],v.toLocaleString('en-US')):full;if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
};

// reveal on scroll, staggered
const items=$('.hero h1,.hero .en,.lead,.map,.card,.h2,.btn,.page>h1,.page>.en,.page>p,.hb-logo,.hb-duo,.list li,.stats>div,.steps li,.bars,.biz>div,.co div,.price-box,.members>*,.video,.embed,.thumbs figure,.year,.photos img,.dots');
items.forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>{
  es.filter(e=>e.isIntersecting).forEach((e,i)=>{
    const t=e.target;t.style.setProperty('--d',Math.min(i,8)*70+'ms');t.classList.add('in');
    t.querySelectorAll('[data-count]').forEach(count);io.unobserve(t);
  });
},{rootMargin:'0px 0px -6% 0px'});
items.forEach(e=>io.observe(e));

// tap ripple
document.addEventListener('pointerdown',e=>{
  const t=e.target.closest('.card,.btn');if(!t||still)return;
  const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2;
  const c=document.createElement('span');c.className='rip';
  c.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  t.appendChild(c);c.addEventListener('animationend',()=>c.remove());
});
})();
