document.querySelectorAll('.enq').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const t=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');
if(e.submitter&&e.submitter.value==='mail')location.href='mailto:Empstechgloballimited@gmail.com?subject=Project%20enquiry&body='+encodeURIComponent(t);else window.open('https://wa.me/2349080882237?text='+encodeURIComponent(t),'_blank','noopener')}));
document.documentElement.classList.add('js');
const o=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('on')),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('section:not(.story)').forEach(e=>o.observe(e));
const st=document.querySelector('.story');if(st){const e=st.querySelector('.e'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;const go=()=>{const r=st.getBoundingClientRect();e.style.setProperty('--p',still?1:Math.min(1,Math.max(0,(-r.top/(r.height-innerHeight)-.08)/.7)))};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);go()}

/* New Year greeting: shows until 21 January 2027 (Nigeria time), then disappears by itself */
if(Date.now()<Date.parse('2027-01-22T00:00:00+01:00')){
const b=document.createElement('div');b.className='ny';b.innerHTML='<strong>Happy New Year 2027.</strong> Here’s to the work you’re building.';
for(let i=0;i<14;i++){const c=document.createElement('i');c.setAttribute('aria-hidden','true');c.style.cssText='left:'+(i*7+2)+'%;animation-delay:'+(i%5)*.35+'s';b.appendChild(c)}
document.body.prepend(b)}
