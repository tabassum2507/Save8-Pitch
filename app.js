(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement, motion=root.classList.contains('motion');
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));

/* sections: draw underlines once, pause anything off screen */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seen.unobserve(e.target)}}),{threshold:.35});
$$('h1,.sec-head,.seen-me').forEach(e=>seen.observe(e));
const live=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)),{rootMargin:'80px'});
$$('[data-live]').forEach(e=>live.observe(e));

/* hero search */
if(motion){
  const el=$('.typed'),text=el.textContent,res=$('.result');let i=0;
  el.textContent='';el.classList.add('typing');
  const step=()=>{i+=1;el.textContent=text.slice(0,i);if(i<text.length)setTimeout(step,20);else{res.classList.add('in');setTimeout(()=>el.classList.remove('typing'),900)}};
  setTimeout(step,200);
}

/* the price lift */
if(motion){
  const lift=$('.lift'),stage=$('.stage'),world=$('.world'),cab=$('.cab'),tower=$('.tower'),tag=$('.tag'),delta=$('.delta'),led=$('.panel-led');
  const floors=$$('.floor'),caps=$$('.caps .cap'),links=$$('.panel a'),cols=$$('.tag .d b'),lab=$('.tag-l'),cable=$('.cable'),far=$('.city.far'),near=$('.city.near');
  const FIRST=.35,DWELL=.56,END=FIRST+5+.8;
  const STEP=[[4000,'best price','−₹450',750],[3700,'after coupon','−₹300',760],[3650,'after gift card','−₹50',800],[3450,'pay today','−₹200',1050],[3339,'effective','₹111 later',900],[3339,'effective','',0]];
  let u,H,top,len,fy,fyG,mobile,cur=-1,target=0,idx=-2,timer,sway=0,raf=0;
  const css=n=>{const d=document.createElement('i');d.style.cssText='position:absolute;visibility:hidden;height:var('+n+')';lift.append(d);const h=d.getBoundingClientRect().height;d.remove();return h};
  const measure=()=>{u=tower.offsetWidth/940;H=stage.offsetHeight;top=lift.offsetTop+(lift.offsetParent===document.body?0:lift.offsetParent.offsetTop);len=lift.offsetHeight-H;mobile=innerWidth<=900;fy=css('--fy');fyG=mobile?58:fy;read();cur=target;kick()};
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const read=()=>{stage.classList.toggle('riding',scrollY>top-H*.12);target=clamp((scrollY-top)/len,0,1)*END};
  const setPrice=n=>String(n).split('').forEach((c,i)=>{cols[i].style.transform=`translateY(${-c*10}%)`});
  const arrive=(n)=>{
    const down=n>idx,prev=idx;idx=n;clearTimeout(timer);
    caps.forEach(c=>{const k=+c.dataset.cap;c.classList.toggle('is-on',k===n);c.classList.toggle('past',k<n)});
    links.forEach((a,i)=>{i===Math.max(n,0)&&n>-1?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current');a.classList.toggle('done',i<n)});
    led.textContent='54321G'[Math.max(n,0)];
    floors.forEach((f,i)=>f.classList.toggle('on',i<=n));
    cab.classList.toggle('on4',n===1);cab.classList.toggle('on3',n===2);
    stage.classList.toggle('printing',n===5);
    delta.classList.remove('pop');
    const s=n<0?[4450,'listed price','',0]:STEP[n],apply=()=>{setPrice(s[0]);lab.textContent=s[1];cab.classList.toggle('cut',n>=1)};
    if(down&&n>-1&&n-prev===1&&s[3]){timer=setTimeout(()=>{apply();if(s[2]){delta.textContent=s[2];void delta.offsetWidth;delta.classList.add('pop')}},s[3])}else apply();
  };
  const draw=()=>{
    const t=cur-FIRST;let f=0,moving=false;
    if(t>0){const k=Math.min(5,Math.floor(t)),r=t-k;f=k;if(k<5&&r>DWELL){const e=(r-DWELL)/(1-DWELL);f=k+ease(e);moving=e>.04&&e<.97}}
    const n=cur<FIRST*.55?-1:Math.round(f);
    const settled=n<0||Math.abs(f-n)<.06;
    if(settled&&n!==idx)arrive(n);
    cab.classList.toggle('open',n>-1&&settled&&!moving);
    const y0=mobile?12:18,intro=clamp(cur/(FIRST*.8),0,1),focus=fy+(fyG-fy)*clamp(f-4,0,1);
    const cam=y0+(focus-250*u-f*560*u-y0)*(f>0?1:ease(intro));
    world.style.transform=`translate3d(0,${cam.toFixed(1)}px,0)`;
    cab.style.transform=`translate3d(0,${(f*560*u).toFixed(1)}px,0)`;
    cable.style.transform=`scaleY(${((f*560+154)/2950).toFixed(4)})`;
    far.style.transform=`translate3d(0,${(-cur*H*.018).toFixed(1)}px,0)`;near.style.transform=`translate3d(0,${(-cur*H*.045+H*.1).toFixed(1)}px,0)`;
    floors.forEach((el,i)=>el.classList.toggle('far',Math.abs(i-f)>(mobile?1.95:1.6)));
  };
  const loop=()=>{
    const d=target-cur;sway+=(clamp(d*26,-9,9)-sway)*.12;
    cur=Math.abs(d)<.0008?target:cur+d*.16;draw();
    tag.style.transform=`rotate(${sway.toFixed(2)}deg)`;
    raf=(cur!==target||Math.abs(sway)>.05)?requestAnimationFrame(loop):0;
  };
  const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
  addEventListener('scroll',()=>{read();kick()},{passive:true});
  let w=0;const onSize=()=>{if(innerWidth!==w||!('ontouchstart' in window)){w=innerWidth;measure()}};
  addEventListener('resize',onSize);addEventListener('load',measure);
  const go=i=>scrollTo({top:top+(FIRST+i+.22)/END*len,behavior:'smooth'});
  links.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();go(i)}));
  $$('a[href="#lift"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top,behavior:'smooth'})}));
  measure();window.__lift={pos:i=>top+(FIRST+i+.22)/END*len,top:()=>top};
}

/* before / after */
const ba=$('.ba'),sw=$('.bigswitch button');
sw.addEventListener('click',()=>{const on=ba.classList.toggle('after');sw.setAttribute('aria-checked',on)});

/* tool 1: what will I really pay? */
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const pay=(i)=>{ // pure, so it is easy to test
  const n=(x,max=1e7)=>{x=parseFloat(x);return Number.isFinite(x)?clamp(x,0,max):0},pc=x=>n(x,100)/100,r=Math.round;
  const price=r(n(i.price)),coupon=r(Math.min(price*pc(i.cp),n(i.cc))),afterCoupon=price-coupon;
  const giftUsed=Math.min(n(i.ga),afterCoupon),gift=r(giftUsed*pc(i.gp));
  const card=Math.min(r(Math.min((afterCoupon-giftUsed)*pc(i.kp),n(i.kc))),afterCoupon-gift);
  const payToday=Math.max(0,afterCoupon-gift-card),cash=r(afterCoupon*pc(i.cb));
  return{price,coupon,gift,card,pay:payToday,cash,eff:Math.max(0,payToday-cash)};
};
const ids=['price','cp','cc','ga','gp','kp','kc','cb'],inp=Object.fromEntries(ids.map(i=>[i,$('#'+i)])),rng=Object.fromEntries(ids.map(i=>[i,$(`[data-for=${i}]`)]));
const fill=r=>r.style.setProperty('--f',(r.value-r.min)/(r.max-r.min)*100+'%');
const paint=()=>{
  const o=pay(Object.fromEntries(ids.map(i=>[i,inp[i].value])));
  $$('.t1-bill [data-row]').forEach(e=>{const k=e.dataset.row,minus=['coupon','gift','card','cash'].includes(k)&&o[k]>0;(e.matches('strong')?e:$('dd',e)).textContent=(minus?'−':'')+rs(o[k])});
  const box=$('.stack').clientHeight-40,H=box*(.5+.5*Math.min(1,o.price/8000)),min=30;
  const vals={coupon:o.coupon,gift:o.gift,card:o.card,cash:Math.min(o.cash,o.pay),eff:o.eff},live=Object.values(vals).filter(x=>x>0).length,free=Math.max(0,H-live*min),sum=o.price||1;
  for(const k in vals){const b=$(`[data-blk=${k}]`),h=vals[k]>0?min+free*vals[k]/sum:0;b.style.height=h+'px';b.classList.toggle('zero',!vals[k]);b.classList.toggle('row',h<52);$('b',b).textContent=rs(vals[k])}
};
ids.forEach(i=>{
  inp[i].addEventListener('input',()=>{rng[i].value=parseFloat(inp[i].value)||0;fill(rng[i]);paint()});
  inp[i].addEventListener('blur',()=>{const n=parseFloat(inp[i].value);inp[i].value=Number.isFinite(n)?clamp(n,0,+inp[i].max):0;rng[i].value=inp[i].value;fill(rng[i]);paint()});
  rng[i].addEventListener('input',()=>{inp[i].value=rng[i].value;fill(rng[i]);paint()});
  fill(rng[i]);
});
paint();addEventListener('resize',paint);

/* tool 2: should Agent8 show this deal? 30 minutes is my assumption */
const MAX_AGE=30;
const judge=({same,worked,clear,age})=>!same?['hide','Hide','Wrong product or variant. Never worth showing.']:!worked?['hide','Hide','The coupon failed at its last check.']:age>MAX_AGE?['check','Check again',`The price is ${age} minutes old. Look again first.`]:!clear?['check','Check again','The offer terms aren’t clear yet.']:['show','Show','Right product, live coupon, fresh price.'];
const q=['#q1','#q2','#q3'].map(x=>$(x)),age=$('#age'),scn=$('.t2-scene'),stamp=$('.stamp'),ver=$('.verdict');let t2;
const verdict=()=>{
  const [k,word,why]=judge({same:q[0].checked,worked:q[1].checked,clear:q[2].checked,age:+age.value});
  clearTimeout(t2);$('#ageo').textContent=age.value+' min';fill(age);
  const land=()=>{scn.dataset.v=k;scn.classList.remove('ride');stamp.textContent=word;stamp.classList.remove('wait','hit');void stamp.offsetWidth;stamp.classList.add('hit');ver.innerHTML=`<b>${word}.</b> ${why}`};
  if(!motion)return land();
  stamp.classList.add('wait');scn.classList.remove('ride');void scn.offsetWidth;scn.classList.add('ride');t2=setTimeout(land,1000);
};
[...q,age].forEach(e=>e.addEventListener('input',verdict));fill(age);

/* 90 days: the parcel follows the scroll */
if(motion){
  const road=$('.road'),mv=$('.mover'),svg=$('.road-d'),route=$('.route'),L=route.getTotalLength();let on=false,busy=false;
  const move=()=>{busy=false;const r=road.getBoundingClientRect(),small=innerWidth<=900,p=small?clamp((innerHeight*.55-r.top)/r.height,0,1):clamp((innerHeight*.72-r.top)/(innerHeight*.62),0,1);
    if(small){mv.style.transform=`translate3d(0,${(p*(r.height-50)).toFixed(1)}px,0)`;return}
    const s=svg.getBoundingClientRect(),k=s.width/1200,a=route.getPointAtLength(L*(.09+.83*p)),b=route.getPointAtLength(L*(.09+.83*p)+6);
    mv.style.transform=`translate3d(${(s.left-r.left+a.x*k-45).toFixed(1)}px,${(s.top-r.top+a.y*k-74).toFixed(1)}px,0) rotate(${(Math.atan2(b.y-a.y,b.x-a.x)*57.3).toFixed(1)}deg)`};
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)move()},{rootMargin:'100px'}).observe(road);
  const ask=()=>{if(on&&!busy){busy=true;requestAnimationFrame(move)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
}

/* copy email */
const copy=$('.copy'),MAIL='tabassumk7484@gmail.com';let ct;
copy.addEventListener('click',async()=>{
  let ok=true;try{await navigator.clipboard.writeText(MAIL)}catch{const m=$('.mail'),r=document.createRange();r.selectNodeContents(m);const s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch{ok=false}}
  copy.textContent=ok?'Copied':'Select it below';$('#copied').textContent=ok?'Email address copied':'Copy failed. The address is written below.';
  clearTimeout(ct);ct=setTimeout(()=>{copy.textContent='Copy email'},2000);
});
window.__pitch={pay,judge};
})();
