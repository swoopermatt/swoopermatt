(()=>{const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,io="IntersectionObserver"in window;
// books: front cover, open pages, back cover, and back again
document.querySelectorAll(".bk").forEach((k,n)=>{let s=0,d=1,t=0,on=false;const wait=[1500,3600,2600];
const step=()=>{s+=d;if(s>=2){s=2;d=-1}else if(s<=0){s=0;d=1}k.dataset.s=s};
const plan=x=>{clearTimeout(t);if(on&&!calm)t=setTimeout(()=>{step();plan()},x||wait[s]+1250)};
k.addEventListener("click",()=>{step();plan(6000)});
if(io)new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v==on)return;on=v;v?plan(900+n%2*700):clearTimeout(t)},{threshold:.6}).observe(k)});
// sections drift in as you scroll
if(calm||!io)return;const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("on");o.unobserve(x.target);setTimeout(()=>x.target.classList.remove("mv","on"),1200)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".matt .in>*,.book .in>*,.story .in>*,.series .top,.series li,.series .buy,.eve .in>*,.stops .in>*,.brands .in>*").forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add("mv");o.observe(x)}})})();
