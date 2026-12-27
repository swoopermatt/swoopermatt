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

// the real Swoop video plays by itself, without sound, while it is on screen; a tap opens it with sound
(()=>{const b=document.getElementById("play");if(!b||matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver"in window))return;const id=(b.href.match(/youtu\.be\/([\w-]+)/)||[])[1],Y="https://www.youtube-nocookie.com";if(!id)return;let f=null;
const on=()=>{if(f||!b.isConnected)return;const g=f=document.createElement("iframe");g.className="auto";g.tabIndex=-1;g.setAttribute("aria-hidden","true");g.allow="autoplay; encrypted-media";g.referrerPolicy="strict-origin-when-cross-origin";g.onload=()=>{let c=0;const q=setInterval(()=>{if(!g.isConnected||++c>40)return clearInterval(q);g.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}',Y)},250)};g.src=Y+"/embed/"+id+"?autoplay=1&mute=1&controls=0&loop=1&playlist="+id+"&playsinline=1&rel=0&enablejsapi=1&origin="+encodeURIComponent(location.origin);b.append(g)},off=()=>{if(f){f.remove();f=null;b.classList.remove("live")}};
addEventListener("message",e=>{if(!f||e.source!==f.contentWindow||e.origin!==Y)return;const g=f;try{const d=JSON.parse(e.data),i=d.info;if(d.event=="onStateChange"?i===1:i&&i.playerState===1)setTimeout(()=>{g.classList.add("go");b.classList.add("live")},500);if(d.event=="onError"){g.classList.remove("go");b.classList.remove("live")}}catch(_){}});
new IntersectionObserver(v=>{v[v.length-1].isIntersecting?on():off()},{rootMargin:"150px 0px"}).observe(b)})();
