// near(el, fn): run fn once, when el is about a screen and a half away
let LZ=' loading="lazy"';addEventListener('load',()=>LZ='');
const calmQ=[],near=(el,fn,m='150% 0px')=>{if(!el)return;let did=0;const go=()=>{if(did)return;did=1;o.disconnect();fn()},o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting))go()},{rootMargin:m});o.observe(el);calmQ.push([el,go])},fetchPic=f=>{const i=new Image();i.src=f;i.decode?.().catch(()=>{});return i};
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen=(el,cb,at=.35)=>new IntersectionObserver(e=>e.forEach(x=>cb(x.isIntersecting)),{threshold:at}).observe(el);

// Night: one ad built in nine steps while the moon crosses
const pop=(i,x='')=>`class="pop ${x}" style="--i:${i}`,thumb=(n,x,y,i)=>`<span ${pop(i)}"><img${LZ} src="ad-${n}.webp" alt=""><em ${pop(i+3)};left:${x}%;top:${y}%"></em></span>`;
const box=(i,hi,...u)=>`<span ${pop(i,hi?'hi':'')}">${u.map(r=>`<u style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></u>`).join('')}</span>`;
const AD='<img'+LZ+' class="full" src="ad-pm4.webp" alt="">';
const STEPS=[
 ['ic-meta','Reads the numbers','Which ads bring people in, and what each one costs.',`<h4>Last week’s ads</h4><div class="bars">${[34,52,96,41].map((h,i)=>`<i ${i===2?'class="hi"':''} style="height:${h}%;--i:${i}"></i>`).join('')}</div>`],
 ['ic-fatigue','Studies your ads','What the good ones have in common.',`<h4>Your best two</h4><div class="trio">${thumb('quiet',61,48,0)}${thumb('rain',50,42,1)}</div><p ${pop(6,'sums')};margin:0">One candle, lit, after dark.</p>`],
 ['ic-comp','Watches competitors','The ads other brands keep paying to run.',`<h4>Still running</h4>${[['12 days','#a9bcae',30],['88 days','#a5452c',60,1],['31 days','#8fa3c8',90]].map((r,i)=>`<p ${pop(i,'riv '+(r[3]?'hi':''))};--y:${r[2]}cqw;--k:${r[1]};margin:0">${r[0]}</p>`).join('')}`],
 ['ic-library','Sorts the formats','It picks one from the 45 in the library.',`<h4>Which format?</h4><div class="fmts">${box(0,0,[10,12,36,76],[54,12,36,76])}${box(1,0,[14,16,72,10],[14,38,60,10],[14,60,66,10])}${box(2,1,[18,12,64,14],[34,42,32,46])}${box(3,0,[16,14,68,34],[16,58,30,10],[16,74,48,10])}</div>`],
 ['ic-strat','Picks the angle','Each new ad starts with an idea worth testing.',`<h4>The angle</h4><p ${pop(0,'angle')};margin:0">A candle that ends the work day.</p>`],
 ['ic-voc','Writes the copy','Headline and text, from the words your customers use.',`<p class="copyl" style="margin:0">${[...'My 4 pm|candle.'].map((c,i)=>c==='|'?'<br>':`<s style="--i:${i}">${c}</s>`).join('')}</p><div class="blank"></div>`],
 ['candle','Makes the picture','In your colors, your fonts and your logo.',AD.replace('full','full paint')],
 ['ic-comply','Inspects it','Spelling, logo, claims and ad policy.',`${AD}<div class="oks">${['Spelling','Logo','Claims','Ad policy'].map((t,i)=>`<span ${pop(i*1.6)}">✓ ${t}</span>`).join('')}</div>`],
 ['ic-kit','Learns your rules','When you kill an ad and say why, it writes that down.',`${AD}<p ${pop(0,'rule')};margin:0"><b>You said “too loud”.</b>So this one is quiet.</p>`]];
const night=$('night'),moon=$('moon'),tool=$('tool');let step=-1,timer=0,rest=false;
$('sheet').innerHTML=STEPS.map(s=>`<div>${s[3]}</div>`).join('');
$('shelf').innerHTML=STEPS.map((s,i)=>`<button aria-label="Step ${i+1}: ${s[1]}"><img src="${s[0]}.webp" alt="" loading="lazy"></button>`).join('');
const pages=[...$('sheet').children],tools=[...$('shelf').children];
// the circuit: one loop of wire, the nine stations spaced evenly along it
const wire=()=>{const c=$('circ'),W=c.clientWidth,H=c.clientHeight;if(!W)return;const m=innerWidth>860?44:32,w=W-2*m,h=H-2*m,r=Math.min(80,h/4,w/4),x=m,y=m;
 const d=`M${x+w/2} ${y}H${x+w-r}A${r} ${r} 0 0 1 ${x+w} ${y+r}V${y+h-r}A${r} ${r} 0 0 1 ${x+w-r} ${y+h}H${x+r}A${r} ${r} 0 0 1 ${x} ${y+h-r}V${y+r}A${r} ${r} 0 0 1 ${x+r} ${y}Z`;
 $('wire').setAttribute('viewBox',`0 0 ${W} ${H}`);['wbase','wtop','wlit'].forEach(k=>$(k).setAttribute('d',d));const b=$('wbase'),L=b.getTotalLength();
 tools.forEach((t,k)=>{const q=b.getPointAtLength(((k-1.5)/9*L+L)%L);t.style.left=q.x+'px';t.style.top=q.y+'px'})};
wire();addEventListener('resize',wire);
const sail=()=>{const u=.05+Math.max(0,step)/8*.9,w=moon.offsetWidth;moon.style.transform=`translate(${(night.clientWidth-w)*u}px,${Math.abs(2*u-1)**6*night.clientHeight*(innerWidth>860?.24:.03)+14}px) rotate(${-14+step*3}deg)`};
const show=i=>{if(i===step)return;step=i;night.dataset.at=i;pages.forEach((p,k)=>p.classList.toggle('on',k===i));tools.forEach((t,k)=>{t.classList.toggle('at',k===i);t.classList.toggle('did',k<i);t.setAttribute('aria-pressed',k===i)});$('wlit').style.strokeDasharray=`${i} ${9-i}`;
 $('now').innerHTML=`<b>${i+1}. ${STEPS[i][1]}</b>${STEPS[i][2]}`;tool.src=STEPS[i][0]+'.webp';sail();
 // the tool is picked up from the shelf
 if(!calm){tool.className='';const a=tools[i].getBoundingClientRect(),b=tool.getBoundingClientRect();if(b.width)tool.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width})`},{transform:'translate(0,-18px) scale(1.06)',offset:.8},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,.1,.2,1)'}).onfinish=()=>{if(!rest)tool.className='busy'}}};
const run=()=>{clearTimeout(timer);timer=setTimeout(()=>{show((step+1)%9);run()},step===8?3800:2500)};
addEventListener('resize',sail);
if(calm){rest=true;show(8)}else{show(0);seen($('sheet'),on=>{shown=on;if(on&&!rest){tool.className='busy';run()}else if(!on){rest=false;clearTimeout(timer);tool.className=''}})}
let shown=false;tools.forEach((t,i)=>t.onclick=()=>{rest=true;clearTimeout(timer);show(i);timer=setTimeout(()=>{rest=false;if(shown){tool.className='busy';run()}},7000)});

// Morning: approve or kill
const ADS=[['rain','A mood sells better than a scent name.'],['final','A louder sale gets more clicks.'],['pm4','Buyers’ own words beat ours.'],['quiet','Calm ads did well for you, so this one is calm.']];
let left,yes,why,busy,ok;
const place=()=>left.forEach((c,i)=>{const d=left.length-1-i;c.style.transform=`translate(${d*9}px,${d*-10}px) rotate(${d*2.6}deg)`;c.inert=d>0});
const deal=()=>{yes=0;ok=[];why=[];busy=false;$('deck').innerHTML=[...ADS].reverse().map(a=>`<div class="ad"><img loading="lazy" src="ad-${a[0]}.webp" alt="Sample candle ad"><p><b>We think:</b> ${a[1]}</p><i></i></div>`).join('');left=[...$('deck').children];place();
 $('choose').hidden=false;$('why').hidden=$('again').hidden=true;$('tally').textContent=''};
const go=(c,k)=>{setTimeout(()=>{c.style.transform='';c.classList.add('gone-'+k);left.pop();place();busy=false;
 if(!left.length){$('choose').hidden=true;$('again').hidden=false;$('tally').textContent='';$('deck').insertAdjacentHTML('afterbegin',`<div class="sum"><b>${yes?yes+' ready to launch.':'Nothing to launch today.'}</b>${why.length?`<p>${why.length} killed. The next ads will know why: ${[...new Set(why)].join(', ').toLowerCase()}.</p>`:'<p>None killed. The next ads will build on these.</p>'}${yes?`<div class="minis">${ok.map(k=>`<img${LZ} src="ad-${k}.webp" alt="">`).join('')}</div><div class="send"><button aria-pressed="false" data-s="Waiting in Ads Manager, paused. Your media buyer switches them on.">Send to Ads Manager</button><button aria-pressed="false" data-s="Saved to your Drive folder, each under its ad name.">Put in Drive</button></div><p class="sent" role="status"></p>`:''}</div>`);$('deck').querySelectorAll('.send button').forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed','true');$('deck').querySelector('.sent').textContent=x.dataset.s})}
 else{$('choose').hidden=false}},650)};
$('yes').onclick=()=>{if(busy)return;busy=true;const c=left.at(-1);yes++;ok.push(ADS[4-left.length][0]);c.querySelector('i').textContent='Approved';c.classList.add('yes');$('tally').textContent='Approved. It goes on the launch list.';go(c,'yes')};
const WHY=['Too loud','Wrong look','Seen it before'];
$('why').innerHTML=WHY.map(w=>`<button class="pill lite">${w}</button>`).join('');
$('no').onclick=()=>{if(busy)return;busy=true;const c=left.at(-1);c.querySelector('i').textContent='Killed';c.classList.add('no');$('choose').hidden=true;$('why').hidden=false;$('tally').textContent='Killed. What was wrong with it?';$('why').firstChild.focus({preventScroll:true})};
[...$('why').children].forEach((b,i)=>b.onclick=()=>{why.push(WHY[i]);$('why').hidden=true;$('tally').textContent=`Noted: ${WHY[i].toLowerCase()}.`;go(left.at(-1),'no')});
$('redo').onclick=deal;deal();

// Talk to an ad
const swap=f=>{$('cth').style.backgroundImage=`url(${f}.webp)`;const b=$('adB'),a=$('adA');if(b.src&&b.classList.contains('on'))a.src=b.src;b.classList.remove('on');b.src=f+'.webp';b.decode().catch(()=>{}).then(()=>requestAnimationFrame(()=>b.classList.add('on')))};
const HOOKS=['Close the laptop. Light this.','Work ends when this is lit.','4 pm. Your hour.'];
const fit=()=>{const tin=$('tin'),box=$('clog').clientHeight,H=tin.offsetHeight;let o=Math.max(0,H-box);
 if(o>0){const k=[...$('talk').children].map(x=>x.offsetTop).find(y=>y-9>=o);if(k!=null)o=k-9}
 tin.style.translate=`0 ${-o}px`};
const say=(me,it)=>{const t=$('talk');t.querySelectorAll('.new').forEach(x=>x.classList.remove('new'));t.insertAdjacentHTML('beforeend',`<p class="me new">${me}</p><p class="it new">${it}</p>`);$('chips').classList.remove('new');$('chips').offsetHeight;$('chips').classList.add('new')};
// The edit, shown on the ad itself. Rects are [left, top, width, height] in % of the ad.
const LOGO0=[12.4,49.6,75.2,14.9],LOGO1=[39.5,6,21,4.1],HEAD=[14,10.6,72,21.05];
const crop=(f,r)=>`background:url(${f}.webp) ${r[0]/(100-r[2])*100}% ${r[1]/(100-r[3])*100}%/${1e4/r[2]}% ${1e4/r[3]}% no-repeat`;
const fxAt=r=>`left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%`;
let fxT=[],fxR=0,fxEnd=null,cur='ad-pm4-s1';
const fxStop=()=>{cancelAnimationFrame(fxR);fxT.forEach(clearTimeout);fxT=[];$('adfx').innerHTML='';$('shotad').classList.remove('busy');if(fxEnd){const f=fxEnd;fxEnd=null;f()}};
const edit=(to,kind,done)=>{fxStop();const from=cur;cur=to;const fin=()=>{swap(to);done&&done()};
 if(calm){fin();return}
 const fx=$('adfx'),at=(ms,f)=>fxT.push(setTimeout(f,ms));$('shotad').classList.add('busy');fxEnd=fin;
 if(kind==='logo'){const TX=12.8,TY=60,TW=77.1,TH=14.4,S1=.25,EX=40.3,EY=5.9,HY=5.05,bg='background:url(';
  fx.innerHTML=`<i style="left:0;top:0;width:100%;height:34%;background:url(ad-pm4-clean.webp) 0 0/100% 294.12% no-repeat"></i><i style="left:20%;top:4%;width:60%;height:24%;${bg}fx-head.webp) 0 0/100% 100%"></i><i style="${fxAt([10,57.7,80,18])};${crop(to,[10,57.7,80,18])}"></i><i style="${bg}fx-logo.webp) 0 0/100% 100%"></i><i class="fxb"></i><i class="fxm"></i>`;
  const [,hd,,lg,bx,cu]=fx.children,e=x=>x<0?0:x>1?1:x*x*(3-2*x),seg=(t,a,b)=>e((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,t0=performance.now();let sw=0;
  const draw=t=>{const k1=seg(t,950,1700),k2=seg(t,1950,2650),s=mix(1,S1,k1),x=mix(TX,EX,k2),y=mix(TY,EY,k2);
   lg.style.cssText=`left:${x-2.8*s}%;top:${y-2.3*s}%;width:${80*s}%;height:${18*s}%;${bg}fx-logo.webp) 0 0/100% 100%`;
   bx.style.cssText=`left:${x-1.2}%;top:${y-1}%;width:${TW*s+2.4}%;height:${TH*s+2}%;opacity:${t>500&&t<2700?1:0}`;bx.classList.toggle('hold',(t>950&&t<1700)||(t>1950&&t<2650));
   hd.style.top=4+HY*k2+'%';
   let cx,cy;const hx=x+TW*s+1.2,hy=y+TH*s+1,mx=x+TW*s/2,my=y+TH*s/2;
   if(t<650){const k=seg(t,0,500);cx=mix(104,50,k);cy=mix(92,67,k)}
   else if(t<950){const k=seg(t,650,950);cx=mix(50,hx,k);cy=mix(67,hy,k)}
   else if(t<1700){cx=hx;cy=hy}
   else if(t<1950){const k=seg(t,1700,1950);cx=mix(hx,mx,k);cy=mix(hy,my,k)}
   else if(t<2700){cx=mx;cy=my}
   else{const k=seg(t,2700,3100);cx=mix(mx,mx+34,k);cy=mix(my,my+30,k)}
   cu.style.cssText=`left:${cx}%;top:${cy}%;opacity:${t<2700?1:1-seg(t,2700,3050)};scale:${(t>500&&t<620)||(t>950&&t<1700)||(t>1950&&t<2650)?.86:1}`;
   if(t>2760&&!sw){sw=1;swap(to)}
   if(t<3500)fxR=requestAnimationFrame(()=>draw(performance.now()-t0));else{fxEnd=null;fxStop();done&&done()}};
  draw(0)}
 else{const L=[[HEAD[0],HEAD[1],HEAD[2],HEAD[3]/2],[HEAD[0],HEAD[1]+HEAD[3]/2,HEAD[2],HEAD[3]/2]];
  fx.innerHTML=L.map(r=>`<i class="fxw" style="${fxAt(r)};${crop('ad-pm4-blank',r)};clip-path:inset(0 0 0 100%)"></i>`).join('')+L.map(r=>`<i class="fxw" style="${fxAt(r)};${crop(to,r)};clip-path:inset(0 100% 0 0)"></i>`).join('')+`<i class="fxs sel" style="${fxAt(HEAD)}"></i><i class="fxc"></i>`;
  const el=[...fx.children],c=fx.lastChild,N=7,D=40;let t=300;const car=(r,x)=>{c.style.cssText=`top:${r[1]+r[3]*.12}%;height:${r[3]*.76}%;left:${r[0]+r[2]*x}%`};car(L[1],1);
  [1,0].forEach(n=>{for(let k=1;k<=N;k++){const x=1-k/N;at(t+=D,()=>{el[n].style.clipPath=`inset(0 0 0 ${x*100}%)`;car(L[n],x)})}});t+=160;
  [0,1].forEach(n=>{for(let k=1;k<=N;k++){const x=k/N;at(t+=D+10,()=>{el[2+n].style.clipPath=`inset(0 ${100-x*100}% 0 0)`;car(L[n],x)})}});
  at(t+=180,()=>swap(to));at(t+=320,()=>{fxEnd=null;fxStop();done&&done()})}};
const chatStep=(label,to,kind,working,doneText,next)=>{$('chips').classList.add('mine');$('chips').innerHTML=`<button>${label}</button>`;$('chips').firstChild.onclick=()=>{say(label,`<span class="wk">${working}<i></i><i></i><i></i></span>`);const it=$('talk').lastElementChild;$('chips').innerHTML='<span>Working on the ad...</span>';fit();
  edit(to,kind,()=>{it.textContent=doneText;next();fit()})}};
const first=()=>chatStep('The logo is covering the candle. Move it to the top.','ad-pm4-l2','logo','Moving the logo','Done. The logo is above the headline now. Nothing else changed.',brand);
const brand=()=>chatStep('Now use our brand book.','ad-pm4-b0','head','Setting your brand font and color','Done. Your brand font and color are on it, and on every ad after this.',second);
const second=()=>{$('chips').innerHTML='<button>Good. Give me three other headlines.</button>';$('chips').firstChild.onclick=()=>{const t=$('talk');t.querySelectorAll('.new').forEach(x=>x.classList.remove('new'));t.insertAdjacentHTML('beforeend','<p class="me new">Good. Give me three other headlines.</p>');third();fit()}};
const third=()=>{$('chips').innerHTML='<span>Tap a headline to see it on the ad.</span>';$('talk').insertAdjacentHTML('beforeend','<div class="hk new" role="group" aria-label="Three headlines"><span>Here are three headlines.</span>'+HOOKS.map(h=>`<button aria-pressed="false">${h}</button>`).join('')+'</div>');const bs=[...$('talk').querySelectorAll('.hk button')];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));edit('ad-pm4-b'+(i+1),'head',()=>{$('chips').innerHTML='<span>Done. Tap another to compare.</span>'});if(!calm)$('chips').innerHTML='<span>Changing the headline...</span>'})};
// the orange "Press send" pill: presses whatever waits in the message box, rests while the ad is changing, and tries the next headline once there are three
{const ps=$('psend');let hold=0;const line=()=>{const b=$('chips').querySelector('button');if(b)return b;const h=[...$('talk').querySelectorAll('.hk button')];return h.length&&!$('chips').textContent.startsWith('Changing')?h[(h.findIndex(x=>x.getAttribute('aria-pressed')==='true')+1)%h.length]:null};const sync=()=>{const end=!!$('talk').querySelector('.hk'),t=end?'Next headline':'Press send';ps.setAttribute('aria-disabled',!line());ps.classList.toggle('pickone',end);if(ps.textContent!==t)ps.textContent=t};
ps.onclick=()=>{const b=line();if(!b||performance.now()<hold)return;hold=performance.now()+400;b.click()};new MutationObserver(sync).observe($('chips'),{childList:true})}
first();near($('shotad'),()=>['fx-logo','fx-head',...['l2','b0','b1','b2','b3','blank','clean'].map(k=>'ad-pm4-'+k)].forEach(f=>fetchPic(f+'.webp')));

// Format library: one candle, drawn live in each format
const can=(css,c='')=>`<div class="can ${c}" style="${css}"><img src="candle.webp" alt="" width="640" height="761">${c?'<span class="plain"></span>':''}</div>`;
const pic=n=>`<img${LZ} class="adimg" src="ad-${n}.webp" alt="">`;
const FORMATS=[
 ['Us vs. them','Use it when people already buy something like it.','#e9c99a',pic('f1')],
 ['Pointer callout','Use it when the details sell the product.','#e9c99a',pic('f2')],
 ['Founder’s note','Use it when the reason behind the product is the story.','#e9c99a',pic('f3')],
 ['Handwritten note','Use it when polished ads get skipped.','#e9c99a',pic('f4')],
 ['Three reasons','Use it when people need a little more before they buy.','#e9c99a',pic('f5')],
 ['Myth vs. fact','Use it when a wrong belief stops the sale.','#e9c99a',pic('f6')],
 ['Don’t buy this if','Use it to turn away the wrong buyer and interest the right one.','#e9c99a',pic('f7')]];
const hk=n=>['#e9c99a',pic('h'+n)];
const HOOKT=[
 ['Call-out','Says who the ad is for, so the right people stop.<i>Starts like: “[Who they are]? ...”</i>',...hk(1)],
 ['Question','Asks something they answer in their head.<i>Starts like: “When did you last ...?”</i>',...hk(2)],
 ['Everyday problem','Names an annoyance they already know.<i>Starts like: “Tired of [the annoyance]?”</i>',...hk(3)],
 ['Curiosity','Holds back one piece, so they look for it.<i>Starts like: “This is what ...”</i>',...hk(4)],
 ['Against the grain','Tells them to stop doing the usual thing.<i>Starts like: “Stop [usual thing].”</i>',...hk(5)],
 ['Number','One real number does the talking.<i>Starts like: “[Number] [thing].”</i>',...hk(6)],
 ['How to','Teaches one small thing.<i>Starts like: “How to [result] ...”</i>',...hk(7)]];
let LIB=FORMATS,fi=-1,fauto=0,ftouched=0,chipsF=[];
let fTop=$('fad'),fLow=$('fad2'),fEnd=0;
const fDone=()=>{clearTimeout(fEnd);fEnd=0;const old=fTop;fTop=fLow;fLow=old;old.classList.remove('tuck');old.classList.add('under');old.setAttribute('aria-hidden','true');fTop.classList.remove('under');fTop.removeAttribute('aria-hidden')};
const setF=i=>{const f=LIB[i],put=c=>{c.style.background=f[2];c.innerHTML=f[3];c.setAttribute('aria-label',`Sample candle ad: ${f[0]}`)};
 chipsF.forEach((c,k)=>c.setAttribute('aria-pressed',k===i));$('when').innerHTML=`<b>${f[0]}</b>${f[1]}`;
 if(fEnd)fDone();
 if(fi===-1||calm)put(fTop);else if(i!==fi){put(fLow);fTop.classList.add('tuck');fEnd=setTimeout(fDone,820)}fi=i};
let fshown=false;const fplay=()=>{clearInterval(fauto);if(fshown&&!calm)fauto=setInterval(()=>setF((fi+1)%LIB.length),2800)};
const fitBooks=()=>requestAnimationFrame(()=>chipsF.forEach(c=>{c.style.fontSize='';const cs=getComputedStyle(c),room=c.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2,r=document.createRange();r.selectNodeContents(c);
 let f=parseFloat(cs.fontSize);while(f>10.5&&r.getBoundingClientRect().height>room){f-=.5;c.style.fontSize=f+'px'}}));
const swB=[...$('fsw').children];
const setLib=m=>{LIB=m?HOOKT:FORMATS;swB.forEach((b,k)=>b.setAttribute('aria-pressed',k===m));
 $('fchips').innerHTML=LIB.map(f=>`<button class="bk" aria-pressed="false">${f[0]}</button>`).join('')+`<i class="bk bmore">+${m?8:38} more</i>`;
 chipsF=[...$('fchips').querySelectorAll('button')];chipsF.forEach((c,i)=>c.onclick=()=>{clearInterval(fauto);clearTimeout(ftouched);setF(i);ftouched=setTimeout(fplay,8000)});
 fitBooks();if(fEnd)fDone();const was=fi;fi=-1;if(was<0||calm){setF(0)}else{fi=-2;setF(0)}};
swB.forEach((b,m)=>b.onclick=()=>{clearInterval(fauto);clearTimeout(ftouched);setLib(m);ftouched=setTimeout(fplay,8000)});
setLib(0);document.fonts.ready.then(fitBooks);addEventListener('resize',fitBooks);
// the hook and format photos are fetched ahead, so a card never opens blank
near(document.querySelector('.lib'),()=>{window._pre=[...FORMATS,...HOOKT].map(f=>{const m=/src="([^"]+)"/.exec(f[3]);return m?fetchPic(m[1]):0})},'220% 0px');
seen($('fad'),on=>{fshown=on;clearTimeout(ftouched);fplay()},.5);



// Make an ad: say who it is for, get three ideas, each built from a real ad
const fm=n=>[FORMATS[n][2],FORMATS[n][3]];
const BUYERS=[
 ['Someone who works late',[[...fm(3),'Built from your best ad','Your quiet ads do well, so this one whispers.'],[...fm(6),'From a competitor’s ad, 88 days running','The layout is borrowed. The words are yours.'],[...fm(2),'From a brand outside candles','A founder’s note, the way a coffee brand tells it.']]],
 ['Someone buying a gift',[['#e9c99a',pic('gift'),'Built from your best ad','Gift buyers want the moment, not the jar.'],['#e9c99a',pic('g2'),'From a competitor’s ad, 88 days running','A list is easy to read on a phone.'],['#e9c99a',pic('g3'),'From a brand outside candles','Compare it with what they’d buy instead.']]],
 ['Someone not sure about candles',[[...fm(5),'Built from your best ad','It answers the doubt before they scroll on.'],[...fm(1),'From a competitor’s ad, 88 days running','The details do the selling.'],[...fm(4),'From a brand outside candles','Three short reasons, no hard sell.']]]];
$('mchips').innerHTML=BUYERS.map(b=>`<button aria-pressed="false">${b[0]}</button>`).join('');
let who=-1,idea=0,mauto=0,mwait=0,mshown=false,tabB=[];const whoB=[...$('mchips').children];
const setI=i=>{idea=i;const d=BUYERS[who][1][i];$('ideas').innerHTML=`<div class="fad" role="img" aria-label="Sample candle ad, idea ${i+1}" style="--i:0;background:${d[0]}">${d[1]}</div>`;$('mnum').textContent=`Idea ${i+1} of 3`;$('msrc').innerHTML=`<b>${d[2]}</b>${d[3]}`;tabB.forEach((t,k)=>t.setAttribute('aria-pressed',k===i))};
const setW=i=>{who=i;whoB.forEach((c,k)=>c.setAttribute('aria-pressed',k===i));
 $('itabs').innerHTML=BUYERS[i][1].map((d,k)=>`<button aria-pressed="false" aria-label="Idea ${k+1}"><span class="fad" aria-hidden="true" style="background:${d[0]}">${d[1]}</span></button>`).join('');
 tabB=[...$('itabs').children];tabB.forEach((c,k)=>c.onclick=()=>mine(()=>setI(k)));setI(0)};
// it runs by itself: the ideas turn on a phone, then the next buyer is dealt
const mplay=()=>{clearInterval(mauto);if(mshown&&!calm)mauto=setInterval(()=>{if(idea<2)setI(idea+1);else setW((who+1)%BUYERS.length)},2600)};
const mine=f=>{clearInterval(mauto);clearTimeout(mwait);f();mwait=setTimeout(mplay,9000)};
whoB.forEach((c,i)=>c.onclick=()=>mine(()=>setW(i)));
setW(0);seen($('ideas'),on=>{mshown=on;clearTimeout(mwait);if(on&&!calm)setW(who);mplay()},.3);

// Waitlist: the form sits in the screen on the desk
const tall=matchMedia('(max-aspect-ratio:9/10)'),D={w:2688,h:2040,x:861,y:1222,sw:963,sh:521,top:1180,end:2010,r:7},T={w:1216,h:2670,x:403,y:1505,sw:373,sh:821,top:1476,end:2560,r:26};
const alive2=DeskLive($('live2'),$('glow2'));
// Phones: the opening's laptop, seen close, stands on the desk with the form on its screen. Numbers are the pictures' own pixels (build-source/v20-laptop/bake.py)
const LAP={plate:1625,w:1360,h:1101,x:132,y:861,lid:[139,1167,127],scr:[173,162,960,721],lip:2106};
const seatLap=()=>{const W=$('waitlist').clientWidth,k=Math.min((W-10)/(LAP.lid[1]-LAP.lid[0]),.62),full=Math.max(window.glass||($('lvh')||{}).offsetHeight||innerHeight),bar=window.glass?58:0,hd=$('head2').offsetHeight,lh=(LAP.h-LAP.lid[2])*k,desk=(LAP.lip-LAP.y-LAP.h)*k,
  rest=full-bar-hd-lh-desk,gap=Math.max(20,Math.min(88,rest*.44)),H=Math.max(full,hd+gap+lh+desk+36+bar),x=W/2-(LAP.lid[0]+LAP.lid[1])/2*k,y=hd+gap-LAP.lid[2]*k,im=$('desk2'),l=$('lap2');
 im.style.width=LAP.plate+'px';im.style.transform=`translate(${x-LAP.x*k}px,${y-LAP.y*k}px) scale(${k})`;
 l.hidden=false;l.style.width=LAP.w+'px';l.style.transform=`translate(${x}px,${y}px) scale(${k})`;
 Object.assign($('formbox').style,{left:x+LAP.scr[0]*k+'px',top:y+LAP.scr[1]*k+'px',width:LAP.scr[2]*k+'px',height:LAP.scr[3]*k+'px',borderRadius:'4px'});$('waitlist').style.height=H+'px'};
// both pictures come together, late: until the laptop is ready the form stands on its own cream card, never on a shadow without a laptop
const lapIn=()=>{const l=$('lap2'),im=$('desk2');if(l.src||!tall.matches)return;l.loading=im.loading='eager';l.src='wait-lap.webp';const d=new Image();d.src='wait-desk.webp';Promise.all([l.decode(),d.decode()]).then(()=>{if(tall.matches){im.src=d.src;$('waitlist').classList.add('up')}}).catch(()=>{})};
near($('waitlist'),()=>{window.__near2=1;lapIn()});
const seat=()=>{$('waitlist').classList.toggle('onlap',tall.matches);if(tall.matches){if(!$('waitlist').classList.contains('up'))$('desk2').removeAttribute('src');else $('desk2').src='wait-desk.webp';if(window.__near2)lapIn();return seatLap()}$('lap2').hidden=true;const P=tall.matches?T:D,W=$('waitlist').clientWidth,s=tall.matches?Math.min(.8*W,430)/P.sw:Math.max(W/P.w*1.12,innerHeight/1560,560/P.sw),k=Math.max(s,W/P.w),x=W/2-(P.x+P.sw/2)*k,y=Math.min(0,$('head2').offsetHeight+34-P.top*k);
 const im=$('desk2');im.style.width=P.w+'px';im.src=tall.matches?'desk-phone.webp':'desk.webp';im.style.transform=`translate(${x}px,${y}px) scale(${k})`;alive2.place(tall.matches,x,y,k);
 $('keys').hidden=tall.matches;$('keys').style.transform=`translate(${x+850*k}px,${y+1770*k}px) scale(${k})`;
 // On a phone the clay phone runs off the bottom of the section, so the whole section fits one screen
 const cut=tall.matches&&W<=600?Math.min(P.sh*k,Math.max(400,(window.glass||($('lvh')||$('svh')||{}).offsetHeight||innerHeight)-26-(y+P.y*k))):0;
 Object.assign($('formbox').style,{left:x+P.x*k-1+'px',top:y+P.y*k-1+'px',width:P.sw*k+2+'px',height:(cut?cut+28:P.sh*k+2)+'px',borderRadius:cut?P.r*k+'px '+P.r*k+'px 0 0':P.r*k+'px'});$('waitlist').style.height=(cut?y+P.y*k+cut+26:y+P.end*k)+'px'};
document.fonts.ready.then(seat);addEventListener('resize',seat);tall.addEventListener('change',seat);
// The clay keys go down as you type
const KEYS=[[950,1780,59,21],[1018,1780,55,21],[1085,1780,54,21],[1151,1780,53,21],[1216,1780,53,21],[1280,1780,55,21],[1346,1780,54,21],[1410,1780,51,21],[1472,1780,51,21],[1534,1780,53,21],[1595,1780,51,21],[1656,1780,57,21],[935,1834,68,25],[1011,1834,67,25],[1456,1834,111,25],[1577,1834,73,25],[1658,1834,80,25]],kg=$('keys').getContext('2d');
let lastKey=-1,keyUp=0;
$('email').addEventListener('input',()=>{const im=$('desk2');if(calm||tall.matches||!im.complete)return;let n;do n=Math.random()*KEYS.length|0;while(n===lastKey);lastKey=n;
 const [x,y,w,h]=KEYS[n],X=x-850,Y=y-1770;kg.clearRect(0,0,1000,110);kg.fillStyle='#20120d';kg.beginPath();kg.roundRect(X-1,Y-1,w+2,h+3,7);kg.fill();
 kg.save();kg.beginPath();kg.roundRect(X+2,Y+6,w-4,h-3,6);kg.clip();kg.drawImage(im,x,y,w,h,X,Y+6,w,h);kg.fillStyle='rgba(20,8,4,.22)';kg.fillRect(X,Y,w,h+9);kg.restore();
 clearTimeout(keyUp);keyUp=setTimeout(()=>kg.clearRect(0,0,1000,110),130)});
// Address that saves the emails. Empty on the private preview, so nothing is sent from it.
const SAVE=document.documentElement.dataset.save||'',T0=performance.now();
const msg=(t,bad)=>{$('msg').textContent=t;$('msg').className=bad?'bad':'';if(bad)$('email').setAttribute('aria-invalid','true');else $('email').removeAttribute('aria-invalid')};
const WHO=['My own brand','Clients','My employer','Not making ads yet'];
const thanks=window.__thanks=email=>{$('form').innerHTML=`<div class="thanks" tabindex="-1"><b role="status">You’re on the list.</b><p>I’ll write to you when Scaleroom opens.</p><p class="tq" id="tq">One quick question, if you like. Who do you make ads for?</p><div class="twho" role="group" aria-labelledby="tq">${WHO.map(w=>`<button type="button">${w}</button>`).join('')}</div><a class="pill tli" href="https://www.linkedin.com/in/mukulsanthosh" target="_blank" rel="noopener">Follow me on LinkedIn</a></div>`;
 const bs=[...$('form').querySelectorAll('.twho button')];bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));$('tq').textContent='Noted, thank you.';
  if(SAVE)fetch(SAVE,{method:'POST',headers:{'content-type':'text/plain;charset=utf-8'},body:JSON.stringify({email,who:b.textContent})}).catch(()=>{})});
 $('form').firstChild.focus({preventScroll:true})};
$('form').onsubmit=async e=>{e.preventDefault();const email=$('email').value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){msg('Check the email address. It should look like name@example.com.',true);$('email').focus();return}
 if(!SAVE){msg('The waitlist isn’t switched on yet, so your email was not saved.');return}
 $('send').disabled=true;msg('Saving...');
 try{const r=await fetch(SAVE,{method:'POST',headers:{'content-type':'text/plain;charset=utf-8'},body:JSON.stringify({email,company:$('company').value,ms:Math.round(performance.now()-T0)})});if(!r.ok)throw r.status;if(!(await r.json()).ok)throw 0;
  thanks(email)}
 catch(x){msg('That didn’t save. Please try again in a minute.',true);$('send').disabled=false}};
}

{const f=document.getElementById('fig'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=(el,cb,at)=>new IntersectionObserver(e=>e.forEach(x=>cb(x.isIntersecting)),{threshold:at}).observe(el);if(f){let t=0,on=false;
 const put=(k,x)=>{f.style.backgroundPosition=k*100/3+'% 0';f.style.transform='translateX(calc(var(--dx)*'+x+'))'};
 // wave eight beats, step in, lean, hold, step back out
 const SEQ=[[0,1,260],[1,1,220],[0,1,220],[1,1,220],[0,1,220],[1,1,220],[0,1,220],[1,1,300],[2,.5,260],[3,0,6500],[2,.5,260]];
 const run=i=>{if(!on)return;const s=SEQ[i%SEQ.length];put(s[0],s[1]);t=setTimeout(run,s[2],i+1)};
 // the photo shakes, he pops up behind it, hops onto the rim, leaps off with confetti, lands, stands, waves "Hi!", then leans
 let jr=0;const me=f.parentNode,face=me.querySelector('.face'),sec=me.closest('section'),JP='url(me-jump.webp)',JR='url(me-jumpr.webp)';near(sec,()=>{window._me=['me.webp','me-jump.webp','me-jumpr.webp'].map(fetchPic)});
 const fx=document.createElementNS('http://www.w3.org/2000/svg','svg');fx.setAttribute('class','mfx');fx.setAttribute('viewBox','0 0 100 100');fx.setAttribute('aria-hidden','true');me.appendChild(fx);
 const ORG='#e5712a',NAVY='#22305a',CRM='#fffaf1',GOLD='#f3b445',INK='#14100d',cl=v=>Math.max(0,Math.min(1,v)),
  back=u=>{const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)},
  ticks=(cx,cy,r,len,as,u,col,w)=>as.map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),r0=r+9*u,r1=r0+len*(1-u*.6);return `<line x1="${cx+c*r0}" y1="${cy+s*r0}" x2="${cx+c*r1}" y2="${cy+s*r1}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${cl(2.4-u*2.4)}"/>`}).join(''),
  CONF=Array.from({length:18},(_, i)=>{const r=n=>{const x=Math.sin(i*12.9898+n*78.233)*43758.5453;return x-Math.floor(x)};return {a:(205+r(1)*130)*Math.PI/180,v:70+r(2)*70,rot:r(3)*360,sp:(r(4)-.5)*900,c:[ORG,NAVY,CRM,GOLD][i%4],w:2.6+r(5)*2,h:1.3+r(6)*.9}}),
  confetti=(u,T)=>CONF.map(c=>{const t=u*T/1000,x=50+Math.cos(c.a)*c.v*t*.62,y=3+Math.sin(c.a)*c.v*t*.62+95*t*t;return `<rect x="${-c.w/2}" y="${-c.h/2}" width="${c.w}" height="${c.h}" rx=".5" fill="${c.c}" stroke="rgba(60,30,10,.35)" stroke-width=".25" opacity="${cl(3-u*3)}" transform="translate(${x} ${y}) rotate(${c.rot+c.sp*t})"/>`}).join(''),
  bubble=(x,y,k,o)=>`<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><path d="M-11 -15h22a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-6l-4 5-1-5h-11a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" fill="rgba(60,30,10,.28)" transform="translate(.5 1.3)"/><path d="M-11 -15h22a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-6l-4 5-1-5h-11a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" fill="${CRM}"/><text x="0" y="-2.6" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="800" font-size="9.5" fill="${INK}">Hi!</text></g>`,
  pose=(k,r)=>{f.style.backgroundImage=r?JR:JP;f.style.backgroundPosition=k*100/3+'% 0'},
  // e 0 = feet under the middle of the photo, 1 = his spot beside it; up is in % of his height
  at=(e,up,s,sx,sy)=>{f.style.transform=`translate(calc(var(--dx)*${e} + ${-74.8*(1-e)}%),${-up}%) scale(${s*(sx||1)},${s*(sy||1)})`},
  photo=(r,dy,sy)=>{face.style.transform=r||dy||sy?`translateY(${dy||0}%) rotate(${r||0}deg) scaleY(${sy||1})`:''};
 let fxs=[];const add=(dur,fn)=>fxs.push({t0:performance.now(),dur,fn}),paint=()=>{const n=performance.now();fxs=fxs.filter(x=>n-x.t0<x.dur);fx.innerHTML=fxs.map(x=>x.fn((n-x.t0)/x.dur)).join('')};
 const tail=()=>{if(!on||!fxs.length){fxs=[];fx.innerHTML='';return}paint();jr=requestAnimationFrame(tail)};
 const jump=()=>{const t0=performance.now(),dxu=parseFloat(getComputedStyle(me).getPropertyValue('--dx'))*1.026||0,X=126.7+dxu,
   D=me.offsetWidth,room=Math.max(40,me.getBoundingClientRect().top-sec.getBoundingClientRect().top-10)/D,   // free space above the photo, in photo widths
   sP=Math.max(.36,Math.min(.72,room/1.12)),RIM=86,arc=Math.max(4,Math.min(20,(room/1.3-(.83*(sP+.3*(1-sP))-.05))*100*.8)),
   QP=[.32,.3,.28,.26,.24,.22,.2].find(k=>((RIM+RIM*k*k/(1-2*k)-87.7)/100*1.3+.705*1.3*(sP+(1-sP)*.25))*D<=room*D+56)||.2,W=520,HOP=640,PER=460,B=Math.max(6,Math.min(30,room*77-82.7*sP))+(RIM-22)*.25,LP=780,LD=260,ST=340;let fired={};
  const once=(k,fn)=>{if(!fired[k]){fired[k]=1;fn()}};
  f.style.transformOrigin='56.7% 100%';f.style.zIndex=0;f.style.opacity=0;fxs=[];
  const step=()=>{if(!on){photo();return}let t=performance.now()-t0;
   if(t<W){const q=t/W;photo(5*Math.sin(q*Math.PI*4)*(1-q*.4));once('w',()=>add(W,u=>ticks(50,50,54,6,[150,165,195,210,-30,-15,15,30],u,ORG,1.8)))}
   else if((t-=W)<HOP){const q=t/HOP,up=22+(RIM-22)*q+B*Math.sin(Math.PI*q),front=up>RIM+2||q>.6,st=1+.08*Math.sin(Math.PI*cl(q/.7));   // one move: up from behind the photo, over the top, down onto the rim
    photo(0,-1.2*Math.sin(Math.PI*cl(q/.3)),1);f.style.opacity=1;pose(q>.8?0:1);if(front)f.style.zIndex=2;at(0,up,sP,(q>.8?-1:1)/st,st);
    once('p',()=>add(460,u=>ticks(50,50,53,8,[222,240,258,282,300,318],u,INK,1.7)))}
   else if((t-=HOP)<PER){const q=t/PER,k=Math.sin(Math.PI*cl(q/.35));pose(0);f.style.zIndex=2;at(0,RIM-1.5*k,sP,-(1+.05*k),1-.07*k);photo(0,1.2*k,1-.02*k);
    if(q>.6){const a=(q-.6)/.4;at(0,RIM-2.5*a,sP,-(1+.05*a),1-.1*a);photo(0,1.4*a,1-.025*a)}}
   else if((t-=PER)<LP){const q=t/LP,e=q,s=sP+(1-sP)*q*q*(3-2*q),bb=-RIM/(1-2*QP),up=Math.max(0,RIM-2*bb*QP*q+bb*q*q),st=1+.04*Math.sin(Math.PI*q);pose(q<.2?0:1,1);at(e,up,s,1/st,st);photo(0,-1.6*Math.sin(Math.PI*cl(q/.4)),1);
    once('l',()=>{add(1300,u=>confetti(u,1300));add(480,u=>`<circle cx="50" cy="50" r="${51+12*u}" fill="none" stroke="${ORG}" stroke-width="${2.2*(1-u)}" opacity="${cl(1.5-u*1.5)}"/>`+ticks(50,50,55,9,[236,254,272,290,308],u,ORG,2.2))})}
   else if((t-=LP)<LD+ST){const k=Math.sin(Math.PI*Math.min(1,t/170));photo();
    if(t<LD){pose(2,1);at(1,0,1,1+.06*k,1-.08*k)}else{pose(3);at(1,0,1)}
    once('d',()=>add(520,u=>[-1,1].map(d=>`<ellipse cx="${X+d*(15+17*u)}" cy="${113.5-3.5*u}" rx="${4+6*u}" ry="${2.4+3*u}" fill="${CRM}" stroke="rgba(90,50,20,.35)" stroke-width=".5" opacity="${cl(1.7-u*1.7)}"/>`).join('')+ticks(X,114,24,6,[190,204,336,350],u,INK,1.5)))}
   else{f.style.backgroundImage='';run(0);const hx=X-34,hy=22;add(1900,u=>bubble(hx,hy,u<.16?back(u/.16):u>.88?1-(u-.88)/.12:1,u>.88?cl(1-(u-.88)/.12):1));tail();return}
   paint();jr=requestAnimationFrame(step)};step()};
 if(calm)put(3,0);else{f.style.opacity=0;put(0,1);seen(me,v=>{clearTimeout(t);cancelAnimationFrame(jr);on=v;if(v)jump();else{f.style.opacity=0;f.style.backgroundImage='';fxs=[];fx.innerHTML='';photo()}},.5)}}}

{document.querySelectorAll('.room').forEach(r=>new IntersectionObserver(e=>e.forEach(x=>r.classList.toggle('inview',x.isIntersecting)),{threshold:.08}).observe(r))}

{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!calm&&matchMedia('(hover:hover)').matches){let tx=0,ty=0,x=0,y=0,on=false;
 const step=()=>{x+=(tx-x)*.07;y+=(ty-y)*.07;const live=Math.abs(tx-x)+Math.abs(ty-y)>.003;if(!live){x=tx;y=ty}
  document.querySelectorAll('.room.inview').forEach(r=>(r._mv??=r.querySelectorAll('.shotad,.deck,.fwrap,.me,.mone,.sheet,h2,.lead,.shelf,.wire')).forEach(e=>{e.style.setProperty('--mx',x.toFixed(2));e.style.setProperty('--my',y.toFixed(2))}));
  if(live)requestAnimationFrame(step);else on=false};
 addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!on){on=true;requestAnimationFrame(step)}},{passive:true})}
// How it works: the film from inside Scaleroom, with the Lumen sample ads
if(window.Film){const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=(el,cb,at=.35)=>new IntersectionObserver(e=>e.forEach(x=>cb(x.isIntersecting)),{threshold:at}).observe(el);const fw=$('flmw'),ico=n=>({decide:'fi-decide',kpi:'fi-kpi',make:'fi-make',comp:'fi-comp',comply:'fi-comply',lp:'fi-lp',strat:'fi-strat',voice:'fi-voice',trend:'fi-trend',send:'fi-chat'}[n]||'fi-chat')+'.webp';
 const rooms=[['research','comp'],['plan','strat'],['make','make'],['checks','comply'],['approve','decide'],['pages','lp'],['numbers','kpi']].map(r=>({id:r[0],ico:r[1],name:r[0],items:[{id:r[0]}]}));
 const g={intro:'',who:{agents:'The agents',you:'You',team:'Your media buyer'},loop:'Results and your reasons go back into the plan, so the next ads start from what worked.',
  map:[{t:'Research',who:'agents',when:'Every week',d:'Trends, competitor ads and customer words.',room:'research'},{t:'Plan',who:'agents',when:'Monday',d:'Two or three things to test this week.',room:'plan'},{t:'Make',who:'agents',when:'Weeknights',d:'New concepts with copy and prompts.',room:'make'},{t:'Check',who:'agents',when:'With every ad',d:'Your rules, before you see it.',room:'checks'},{t:'Approve',who:'you',when:'Every day',d:'Approve or kill, with a reason.',room:'approve'},{t:'Launch',who:'team',when:'Same day',d:'The ad goes live under the same name.',room:''},{t:'Land',who:'you',when:'Thursday',d:'The page the click opens.',room:'pages'},{t:'Measure',who:'agents',when:'Every morning',d:'What it cost and what it brought in.',room:'numbers'}],
  film:{ads:['ad-pm4.webp','ad-quiet.webp','ad-rain.webp'],words:{brand:'Lumen Candle Co.',metric:'Cost per sale',judge:'Judge it on cost per sale',cta:'Shop now',quote:['I light it when','the laptop shuts.']}}};
 fw.innerHTML=Film.html({rooms,ico},g);Film.mount(fw);
 const box=fw.querySelector('[data-film]'),btn=fw.querySelector('[data-film-play]');let fin=false,fmine2=0;
 const going=()=>btn.textContent.trim()==='Pause';
 fw.addEventListener('click',e=>{if(e.target.closest('[data-film-step]'))fmine2=Date.now()});
 seen(fw,on=>{fin=on;if(calm)return;if(on!==going())btn.click()},.25);
 // it keeps running by itself: when the film ends, or a replayed step ends, it starts again
 if(!calm)setInterval(()=>{if(fin&&!going()&&Date.now()-fmine2>2600)btn.click()},1300)}
}

{const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,run=$('nrun'),night=$('night'),dsk=$('dsk'),say=$('nsay'),ad=$('nad'),ok=$('nok'),tag=$('ntag'),orb=$('norb'),tabs=[...$('nst').children],hp=[...dsk.querySelectorAll('.hp')],q=x=>dsk.querySelector(x),qa=x=>[...dsk.querySelectorAll(x)];
const scr=qa('.nscr p'),bl=qa('.nbrief p'),brief=q('.nbrief'),post=qa('.npost span'),page=q('.npage'),btn=q('.nbtn'),meas=q('.nmeas'),nin=q('.nin'),dec=q('.ndec'),num=q('.nmeas strong'),bar=q('.nbar i');
// the same eight steps as the product's own How it works: who works (0 binoculars, 1 pencil, 2 stamp, -1 nobody) and the line
const ST=[['Trends, competitor ads and customer words.',0],['One thing to test, for one buyer, in one format.',1],['The ad is written and laid down.',1],['Checked against ad platform policy and your own rules, before you see it.',2],['Morning. You approve it, or kill it with a reason.',-1],['Your media buyer puts it live under the same name.',-1],['The page the click opens.',0],['What it cost against the goal.',1]];
const cl=x=>Math.max(0,Math.min(1,x)),ez=x=>1-(1-cl(x))**3,on=(e,v)=>e.classList.toggle('on',!!v),RULES=['Ad platform policy','Brand look','Real claims'],PASS=[0,14,31,52,68,86,100];
let last=-1;
// each helper has eight clay poses; the scroll picks the pose, the place and what it carries
const M={"a0": [387, 436, 179], "a1": [456, 430, 155], "b0": [365, 442, 181], "b1": [381, 426, 205], "c0": [389, 440, 200], "c1": [458, 527, 286], "a2": [368, 531, 170], "a3": [379, 480, 186], "a4": [432, 533, 147], "a5": [461, 477, 164], "a6": [504, 439, 156], "a7": [392, 512, 197], "b2": [435, 467, 201], "b3": [462, 421, 205], "b4": [424, 520, 272], "b5": [469, 484, 310], "b6": [473, 410, 252], "b7": [454, 528, 230], "c2": [378, 500, 193], "c3": [386, 454, 203], "c4": [554, 504, 163], "c5": [558, 446, 356], "c6": [451, 485, 272], "c7": [487, 600, 259]},im=hp.map(h=>h.querySelector('img')),car=hp.map(h=>{const e=document.createElement('span');e.className='ncar';h.appendChild(e);return e}),card=q('.ncard'),HOME=[-.62,.55,.5],AT=[.1,-.14,.06];
near(night,()=>{window._nh=Object.keys(M).map(n=>fetchPic('nh-'+n+'.webp'))});
const tile=(i,t)=>`<img${LZ} src="fi-${i}.webp" alt="">${t}`,wk=(u,n=7)=>2+Math.floor(u*n)%2,hopf=u=>Math.abs(Math.sin(u*Math.PI*5));
const act=(s,k)=>{const H=[0,1,2].map(()=>({f:1,fr:0,fl:0,c:'',x:0,y:0}));let hit=0;const A=H[0],B=H[1],C=H[2];
 // walk in to the sheet between k0 and k1 with pose pair 2/3
 const inn=(o,k0,k1,c)=>{if(k>=k0&&k<k1){const u=(k-k0)/(k1-k0);o.f=1-u;o.fr=wk(u);o.y=-hopf(u)*.03;if(c)o.c=c;return 1}if(k>=k1)o.f=0;return 0},
 out=(o,k0,k1,walk)=>{if(k>=k0&&k<k1){const u=(k-k0)/(k1-k0);o.f=u;o.y=-hopf(u)*.03;if(walk){o.fr=wk(u);o.fl=1}else o.fr=0;return 1}if(k>=k1){o.f=1;o.fr=0}return 0},
 at=(o,k0,k1,fr)=>{if(k>=k0&&k<k1){o.fr=fr;return (k-k0)/(k1-k0)}return -1};
 if(s===0){const t=k<.46?.05:.5;if(k>=t){inn(A,t,t+.17,k<.46?tile('voice','Their words'):tile('trend','Trends'));at(A,t+.17,t+.25,4);if(k>=t+.17&&k<t+.2)A.c=k<.46?tile('voice','Their words'):tile('trend','Trends');out(A,t+.25,t+.37)}if(k>.9)A.fr=5}
 if(s===1){inn(B,0,.2,'This week\u2019s test');at(B,.45,.6,4);at(B,.6,.75,5);at(B,.75,.9,6);if(k>=.45&&k<.9)B.x=Math.sin(k*70)*.012}
 if(s===2){B.f=0;const u=at(B,.08,.25,4);if(u>=0)B.y=-Math.abs(Math.sin(u*Math.PI*3))*.2;at(B,.55,.7,5);at(B,.7,.82,6);at(B,.82,.86,7);out(B,.86,1,1);
  inn(A,.22,.42,'<img class="pic" src="candle.webp" alt="">The picture');at(A,.42,.5,4);if(k>=.42&&k<.45)A.c='<img class="pic" src="candle.webp" alt="">The picture';out(A,.5,.62)}
 if(s===3){inn(C,0,.22);at(C,.5,.66,4);if(at(C,.66,.78,5)>=0)hit=k>=.7&&k<.73;at(C,.78,.88,6);out(C,.88,1,1)}
 if(s===4&&k>.5)H.forEach((o,i)=>{o.fr=7;o.y=-Math.abs(Math.sin(k*Math.PI*9+i))*.05});
 if(s===5){inn(B,.1,.38,'The ad name');at(B,.38,.46,4);out(B,.46,.6,1)}
 if(s===6){if(k<.25){A.f=1-k/.25;A.y=-hopf(k/.25)*.03}else A.f=0;at(A,.28,.6,6);at(A,.6,.9,5);out(A,.9,1)}
 if(s===7){inn(B,0,.2);at(B,.4,.6,5);at(B,.6,.78,6);if(k>.8){B.fr=7;B.y=-Math.abs(Math.sin(k*Math.PI*14))*.05}if(k>.86)[A,C].forEach((o,i)=>{o.fr=7;o.y=-Math.abs(Math.sin(k*Math.PI*14+i+1))*.05})}
 const ah=card.offsetHeight,mob=innerWidth>860?1:.5;
 H.forEach((o,i)=>{const h=hp[i],n='abc'[i]+o.fr,[w,hh,ax]=M[n],sc=ah*.52/436*(i===2?1.06:1)*(mob<1?.84:1),e=im[i];
  if(e.dataset.n!==n){e.dataset.n=n;e.src='nh-'+n+'.webp'}
  e.style.width=w*sc+'px';e.style.left=h.offsetWidth/2-(o.fl?w-ax:ax)*sc+'px';e.style.transform=o.fl?'scaleX(-1)':'';
  h.style.translate=`${(HOME[i]*o.f*mob+AT[i]*(mob<1?-.9:1)*(1-o.f)+o.x)*ah}px ${o.y*ah}px`;
  if(car[i].dataset.c!==o.c){car[i].dataset.c=o.c;car[i].innerHTML=o.c}car[i].classList.toggle('on',!!o.c)});
 card.style.translate=hit?'-50% 4px':''};
const draw=P=>{const s=Math.min(7,Math.floor(P)),k=P-s,d=ST[s];
 if(s!==last){last=s;night.classList.toggle('day',s>3);say.textContent=d[0];tabs.forEach((b,i)=>{b.setAttribute('aria-pressed',i===s);b.classList.toggle('did',i<s)});}
 $('nst').style.setProperty('--p',Math.min(1,P/7));
 act(s,k);
 scr.forEach((e,i)=>on(e,s>0||k>=[-1,.25,.7][i]));
 brief.style.translate=(s<1?104:s>1?0:(1-ez((k-.2)/.2))*104)+'% 0';bl.forEach((e,i)=>on(e,s>1||(s===1&&k>.45+i*.15)));
 ad.style.visibility=s<2?'hidden':'visible';ad.style.clipPath=s===2?`inset(0 0 ${100-PASS[k<.1?0:k<.25?1:k<.45?2:k<.55?3:k<.7?4:k<.82?5:6]}% 0)`:'none';
 const n=s!==3||k<.25?0:k<.4?1:k<.55?2:3;on(tag,n>0||(s===5&&k>.4));if(n)tag.textContent=RULES.slice(0,n).join('  \u00b7  ')+(n===3?'  \u00b7  all pass':'');else if(s===5)tag.textContent='Same name: LUMEN_4pm_Headline_v1';
 on(ok,(s===3&&k>=.7)||(s===4&&(k<=.08||k>=.5))||(s===5&&k<=.1));ok.textContent=s>4||(s===4&&k>.3)?'Approved':'Checked';
 on(dec,s===4&&k>.08&&k<.5);on(dec.lastChild,s===4&&k>.32);brief.style.visibility=q('.nscr').style.visibility=s>2?'hidden':'';nin.classList.toggle('post',s>5||(s===5&&k>.1));on(post[0],s>5||(s===5&&k>.1));on(post[1],s>5||(s===5&&k>.28));
 page.style.translate=(s<6?104:s>6?0:(1-ez((k-.2)/.3))*104)+'% 0';on(btn,s>6||(s===6&&k>.7));
 meas.style.translate='0 '+(s<7?104:(1-ez((k-.15)/.25))*104)+'%';bar.style.setProperty('--w',(s<7?0:ez((k-.4)/.35)*79)+'%');on(num,s===7&&k>.78);
 const W=night.clientWidth,H=night.clientHeight,dk=Math.max(W*.1674,dsk.offsetHeight*.536),o=orb.offsetWidth,th=Math.PI*(1-.8*cl(P/4)),y0=H-dk*.95,top=H*(W>860?.31:.345);
 orb.style.transform=`translate(${W/2+Math.cos(th)*(W*.5-o*.9)-o/2}px,${y0-Math.sin(th)*(y0-top)-o/2}px)`};
// plays by the clock, one step every 2.6 s, only while in view; a tap on a step jumps to it
const STEP=2600,REST=3200;let P0=0,t0=0,seen=false,raf=0;
const tick=now=>{raf=0;if(!seen)return;if(!t0)t0=now-P0*STEP;let P=(now-t0)/STEP;if(P>=8+REST/STEP){t0=now;P=0}P0=Math.min(P,7.999);draw(P0);raf=requestAnimationFrame(tick)};
if(calm)draw(7.999);else{draw(0);new IntersectionObserver(e=>{seen=e[0].isIntersecting;t0=0;if(seen&&!raf)raf=requestAnimationFrame(tick)},{threshold:.35}).observe(night);
 tabs.forEach((b,i)=>b.onclick=()=>{P0=i;t0=0;draw(i);if(seen&&!raf)raf=requestAnimationFrame(tick)})}
addEventListener('resize',()=>draw(calm?7.999:P0))}

// Customer research: three things people keep saying, each one turned into a brief and an ad. Runs by itself; a tap picks one
{const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PAT=[
 ['Switching off after work','After work',[['Review','I shut the laptop and <mark>my head is still at work.</mark>'],['Comment','I need something that <mark>tells me the day is over.</mark>'],['Forum thread','Working from home, <mark>I never really clock off.</mark>']],
  'The work day never feels finished.','People who work from home','Naming that feeling will beat naming the scent.','Everyday problem hook','h3','Laptop shut. Head still at work?'],
 ['A gift that gets used','Gifts',[['Review','<mark>She lit it</mark> before we got to dessert.'],['Comment','I’m tired of gifts that <mark>end up in a drawer.</mark>'],['Forum thread','What do you bring a host <mark>who’ll really use it?</mark>']],
  'Most gifts end up in a drawer.','People buying for a host','Showing the moment she lights it will beat showing the jar.','Bold headline','gift','She’ll light it before dessert.'],
 ['A slow Sunday','Slow days',[['Review','<mark>Rainy Sunday,</mark> candle on, phone away.'],['Comment','It’s <mark>the only hour I sit still</mark> all week.'],['Forum thread','I save mine <mark>for bad weather.</mark>']],
  'Quiet time is hard to come by.','People who guard their Sundays','A mood will sell better than a scent name.','One scene, one line','rain','Rain outside. Sunday inside.']];
const notes=$('cnotes'),brief=$('cbrief'),box=$('cad2');
$('cpat').innerHTML=PAT.map((p,i)=>`<button aria-pressed="false"><b>${i+1}</b><span class="pl">${p[0]}</span><span class="ps">${p[1]}</span></button>`).join('');
box.innerHTML=PAT.map(p=>`<img loading="lazy" src="ad-${p[7]}.webp" width="760" height="950" alt="Sample candle ad: ${p[8]}">`).join('')+'<b>Built from their words</b>';
const tabs=[...$('cpat').children],ads=[...box.querySelectorAll('img')];let cur=0,tm=[],seen=false,busy=0;
const at=(ms,f)=>tm.push(setTimeout(f,ms)),stop=()=>{tm.forEach(clearTimeout);tm=[]};
const N=(p,k)=>`<span>“${p[2][k][1]}”</span><small>${p[2][k][0]}</small>`,B=(p,k)=>`<small>${['The problem','Who it’s for','What we think','Format'][k]}</small>${p[3+k]}`;
notes.innerHTML=[0,1,2].map(k=>`<p class="on">${N(PAT[0],k)}</p>`).join('')+'<i class="cn">3 people, one idea</i>';notes.classList.add('found');
brief.innerHTML='<b>Ad brief</b>'+[0,1,2,3].map(k=>`<div class="on${k===2?' hy':''}">${B(PAT[0],k)}</div>`).join('');
const nt=[...notes.querySelectorAll('p')],bl=[...brief.querySelectorAll('div')];
const setA=i=>ads.forEach((a,k)=>{a.classList.toggle('on',k===i);a.setAttribute('aria-hidden',k!==i)});
const press=i=>{cur=i;tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
const full=i=>{const p=PAT[i];press(i);nt.forEach((e,k)=>{e.innerHTML=N(p,k);e.classList.add('on')});bl.forEach((e,k)=>{e.innerHTML=B(p,k);e.classList.add('on')});setA(i);notes.classList.add('found')};
// one piece at a time leaves and the new one takes its place, so nothing ever stands empty
const swap=(e,html,ms)=>{at(ms,()=>e.classList.remove('on'));at(ms+230,()=>{e.innerHTML=html;e.offsetWidth;e.classList.add('on')})};
const play=i=>{stop();const p=PAT[i];press(i);notes.classList.remove('found');
 // the words land one by one, the repeated idea gets marked, then the brief is written, then the ad is laid down
 nt.forEach((e,k)=>swap(e,N(p,k),150+k*430));at(1950,()=>notes.classList.add('found'));
 bl.forEach((e,k)=>swap(e,B(p,k),2900+k*380));at(4900,()=>setA(i));at(9600,()=>play((i+1)%3))};
full(0);tabs.forEach((b,i)=>b.onclick=()=>calm?full(i):play(i));
if(!calm)new IntersectionObserver(e=>{const on=e[0].isIntersecting;if(on===seen)return;seen=on;if(on)play(cur);else{stop();full(cur)}},{threshold:.35}).observe($('cust'))}

// The dashboard comes apart as you scroll: it leans back in real perspective, its four layers part one after another, then it closes again.
// Every slab is one ready-made picture, so scrolling only moves pictures; the shape is worked out while it leans and then stays put
{const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,st=$('astack'),track=$('atrack'),scene=$('ascene'),pan=[...$('apan').children];
const L=[['Dashboard','top','#e6d6ba','#c9b189'],['Research','research','#2f4f8c','#213a69'],['Make','make','#c98420','#9c6212'],['Check','check','#2a5743','#1c3f30'],['Measure','measure','#38281f','#23170f']],NS='http://www.w3.org/2000/svg';
// the dashboard leans live (face, side and shadow); once it lies back every slab is one flat picture that only slides
st.innerHTML=L.map((l,i)=>`<div class="alay">${i?'':`<div class="alive"><i></i><svg width="2" height="2"><defs><linearGradient id="aeg" gradientUnits="userSpaceOnUse"><stop stop-color="${l[3]}"/><stop offset="1" stop-color="${l[2]}"/></linearGradient></defs><path fill="url(#aeg)"/></svg><img data-n="sl-top" alt="" width="1000" height="642" decoding="async"></div>`}<img class="aflat" data-n="sf-${l[1]}" alt="" decoding="async"></div>`).reverse().join('')+L.map(l=>`<b class="apill">${l[0]}</b>`).join('');
const lay=[...st.querySelectorAll('.alay')].reverse().map(e=>({e,flat:e.lastChild})),live=st.querySelector('.alive'),[shd,svg,face]=live.children,side=svg.querySelector('path'),lit=svg.querySelector('linearGradient'),pill=[...st.querySelectorAll('.apill')];
near(track,()=>st.querySelectorAll('img').forEach(i=>{i.src=i.dataset.n+(innerWidth<=860?'-s':'')+'.webp';i.decode().catch(()=>{})}));
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,io=t=>(t=cl(t))*t*(3-2*t),seg=(k,a,b)=>io((k-a)/(b-a));
const AX=56,AZ=-29,FAR=2300,TH=30,HW=500,HH=321,E=196,RAD=Math.PI/180,MG=80; // MG: room for the shadow around a flat picture
// where a point of a slab lands on the screen: x, y on the slab, h how far under its face, l how far it has leaned
const cam=l=>{const a=AZ*l*RAD,b=AX*l*RAD,c=Math.cos(a),n=Math.sin(a),f=Math.cos(b),g=Math.sin(b);return{c,n,f,g,at:(x,y,h=0)=>{const u=n*x+c*y,w=1-(u*g-h*f)/FAR;return[(c*x-n*y)/w,(u*f+h*g)/w]}}};
const RIM=[];for(const [x,y,a] of [[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(let i=0;i<=7;i++){const t=(a+i*90/7)*RAD;RIM.push([x*(HW-34)+34*Math.cos(t),y*(HH-34)+34*Math.sin(t)])}
const hull=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const half=Q=>{const o=[];for(const p of Q){while(o.length>1){const a=o.at(-2),b=o.at(-1);if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)o.pop();else break}o.push(p)}o.pop();return o};return[...half(P),...half(P.reverse())]};
const box=(()=>{const c=cam(1),P=RIM.flatMap(p=>[c.at(...p),c.at(...p,TH)]),X=P.map(p=>p[0]),Y=P.map(p=>p[1]);return{l:Math.min(...X),r:Math.max(...X),t:Math.min(...Y),b:Math.max(...Y),corner:c.at(HW,HH-150)}})();
let G=92,DX=0,W=0,H=0,sF=1,s=1,pw=[],small=false,was=-1,now=-1,goal=0,raf=0,shape='',seen=false;
const size=()=>{W=st.clientWidth;H=st.clientHeight;if(!W)return;small=innerWidth<=860;const pad=small?12:40,tall=box.b-box.t;
 sF=Math.min(W/1000,(H-pad*2)/650)*(small?1:.98);DX=small?-W*.045:-Math.min(76,W*.085);s=Math.min(W/((box.r-box.l)*(small?1.1:1.17)),(H-pad*2)/(tall+92*4+E));G=cl(((H-pad*2)/s-tall-E)/4,92,small?132:108);pw=pill.map(p=>[p.offsetWidth,p.offsetHeight]);lay.forEach(l=>{const f=l.flat.style;f.left=(box.l-MG)*s+'px';f.top=(box.t-MG)*s+'px';f.width=(box.r-box.l+2*MG)*s+'px';f.height=(box.b-box.t+2*MG)*s+'px'});was=-1;shape='';wake()};
const form=(lean,z)=>{const key=lean.toFixed(4)+z.toFixed(4);if(key===shape)return;shape=key;const c=cam(lean),m=(k,h=0)=>`matrix3d(${k*z*c.c},${k*z*c.f*c.n},0,${-k*c.n*c.g/FAR},${-k*z*c.n},${k*z*c.f*c.c},0,${-k*c.c*c.g/FAR},0,0,1,0,0,${z*h*c.g},0,${1+h*c.f/FAR})`;
 live.style.visibility=lean<1?'':'hidden';lay[0].flat.style.visibility=lean<1?'hidden':'';if(lean===1)return;
 const front=c.at(-HW+20,HH-10)[0]*z;face.style.transform=m(1);shd.style.transform=m(8,TH+46*lean);side.setAttribute('d','M'+hull(RIM.flatMap(p=>[c.at(...p),c.at(...p,TH)])).map(p=>(p[0]*z).toFixed(2)+' '+(p[1]*z).toFixed(2)).join('L')+'Z');lit.setAttribute('x1',front-26*z);lit.setAttribute('x2',front+34*z)};
const draw=k=>{
 // lean: how far it has leaned back. part: how far the layers are apart. a: which layer is being shown, 0 the dashboard, 1 to 4 the ones below
 let lean=calm?1:seg(k,.03,.15)*(1-seg(k,.89,.985));if(lean>.9995)lean=1;const part=calm?1:seg(k,.13,.23)*(1-seg(k,.81,.905)),a=calm?0:k>.79?4*(1-seg(k,.79,.87)):seg(k,.2,.27)+seg(k,.35,.42)+seg(k,.5,.57)+seg(k,.65,.72);
 const z=mix(sF,s,lean),off=i=>cl(i-a+1)*E,mid=(off(0)+off(4))/2,cy=-(box.t+box.b)/2*lean*z,Y=i=>cy+((i-2)*G+off(i)-mid)*z*part;
 form(lean,z);
 lay.forEach((l,i)=>{if(i)l.e.style.visibility=part<=0||lean<1?'hidden':'';l.e.style.transform=`translate3d(${DX*lean}px,${Y(i)}px,0)`});
 const step=calm?5:k<.17?0:k>=.81?5:k<.345?1:k<.495?2:k<.645?3:4;
 pill.forEach((p,i)=>{const v=cl((part-.5-i*.07)/.2),x=Math.min(W/2+(small?0:44)-pw[i][0],box.corner[0]*z+DX-(small?44:22)),y=Y(i)+box.corner[1]*z-pw[i][1]*.5;p.style.opacity=v;p.style.transform=`translate3d(${W/2+x}px,${H/2+y}px,0) scale(${mix(.7,1,v)})`;p.classList.toggle('on',step===i&&i>0&&step<5)});
 pan.forEach((p,i)=>p.classList.toggle('on',i===step))};
if(calm)pan[5].firstElementChild.textContent='All in one place.';
// it glides to where the scroll is, so a notched mouse wheel does not make it jump
let last=0;const read=()=>{const run=track.offsetHeight-scene.offsetHeight;return calm?.5:run>9?cl(-track.getBoundingClientRect().top/run):0};
const tick=t=>{raf=0;goal=read();const dt=Math.min(50,t-last||16);last=t;now=now<0||calm||!seen?goal:mix(now,goal,1-Math.exp(-dt/75));if(Math.abs(now-goal)<.0004)now=goal;if(now!==was){was=now;draw(now)}if(now!==goal)raf=requestAnimationFrame(tick)};
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(track);
size();document.fonts.ready.then(size);addEventListener('resize',size);addEventListener('scroll',()=>{if(seen)wake()},{passive:true});new ResizeObserver(size).observe(st)}

// One height for every section: the tallest one's, or the window's if that is taller. Phones keep each section's own height, fixed.
{const rooms=[...document.querySelectorAll('.room:not(.night)')];let lw=0;
const eq=()=>{rooms.forEach(r=>r.style.height='');const hs=rooms.map(r=>Math.ceil(r.getBoundingClientRect().height)),wide=innerWidth>860,m=Math.max(innerHeight,...hs);rooms.forEach((r,i)=>r.style.height=(wide?m:hs[i])+'px');lw=innerWidth};
eq();addEventListener('load',eq);document.fonts.ready.then(eq);addEventListener('resize',()=>{if(innerWidth!==lw)eq()});}

// The scroll mark: only inside the opening and the agents section, which play as you scroll
{const m=document.createElement('div');m.id='sgo';m.setAttribute('aria-hidden','true');m.innerHTML='<i></i>';document.body.append(m);
 const secs=['dive','nrun','atrack'].map(i=>document.getElementById(i)).filter(Boolean);let tick=0;
 const upd=()=>{tick=0;const H=innerHeight;const hk=window.heroK?.();let k=hk??-1;if(!(k>=0))for(const s of secs){if(hk!=null&&s.id==='dive')continue;const r=s.getBoundingClientRect(),run=r.height-H;if(run>H*.5&&r.top<=H*.2&&r.bottom>=H*.8){k=Math.min(1,Math.max(0,-r.top/run));break}}
  m.classList.toggle('on',k>=0);if(k>=0){m.firstChild.style.transform=`translateY(${k*54}px)`;m.classList.toggle('end',k>.985)}};
 addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(upd)},{passive:true});addEventListener('heromove',()=>{if(!tick)tick=requestAnimationFrame(upd)});addEventListener('resize',upd);upd()}

(()=>{const b=document.getElementById('tbox');b.classList.remove('shut');const hd=b.querySelector('.chd'),lg=b.querySelector('.clog'),cp=b.querySelector('.ccomp');
const rm=matchMedia('(prefers-reduced-motion:reduce)');const cl=x=>x<0?0:x>1?1:x,ez=x=>1-Math.pow(1-x,3);let was=-1;
const draw=()=>{const r=b.getBoundingClientRect(),vh=innerHeight;let q=rm.matches?1:cl((vh-r.top-40)/(r.height*.6));q=Math.round(q*200)/200;if(q===was)return;was=q;
 if(q>=1){b.style.clipPath='';b.style.opacity='';hd.style.opacity=lg.style.opacity=cp.style.opacity='';lg.style.translate=cp.style.translate='';return}
 const g=ez(cl(q/.6)),w=r.width,h=r.height,s=64;const R=(w-s)*(1-g),B=(h-s)*(1-g),rad=32-8*g;
 b.style.opacity=q<=0?0:1;b.style.clipPath=`inset(0 ${R}px ${B}px 0 round ${rad}px)`;
 hd.style.opacity=cl((q-.2)/.25);const m=cl((q-.55)/.25);lg.style.opacity=m;lg.style.translate=`0 ${(1-m)*18}px`;const c=cl((q-.75)/.25);cp.style.opacity=c;cp.style.translate=`0 ${(1-c)*18}px`};
let due=0;b.addEventListener('click',()=>{b.dataset.used=1;draw()});addEventListener('scroll',()=>{if(!due)due=requestAnimationFrame(()=>{due=0;draw()})},{passive:true});addEventListener('resize',draw);draw()})();

// Ad check: one made-up ad plays, the glass hovers, it pauses on the line that breaks a rule, then the result pops up
{const $=i=>document.getElementById(i),st=$('cstrip');if(st){const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fr=[...st.querySelectorAll('.cf')],wv=$('cwave'),aw=$('cadw'),mg=$('cmag'),mc=$('cmc'),sp=$('cspin'),tg=$('ctag'),sc=$('cscan'),cad=aw.querySelector('.cad');
 const F=['Meet Lumen.','Lit every night.','Cured my insomnia in 3 nights','Shop Lumen.'],BAD=2,N=44;
 let h='';for(let i=0;i<N;i++)h+='<s></s>';wv.innerHTML=h;const bars=[...wv.children],base=bars.map((b,i)=>22+Math.abs(Math.sin(i*1.7)*Math.cos(i*.45))*70);
 const Z=1.7,PATH=[[.72,.8],[.3,.66],[.68,.5],[.36,.36],[.62,.24],[.5,.175]],PLAY=3600,SPIN=1300,HOLD=5200,END=PLAY+SPIN+HOLD;let raf=0,t0=0,vis=false,idx=-1;
 const glass=(u,v)=>{const W=aw.offsetWidth,H=aw.offsetHeight,B=8,D=W*.6,x=u*W,y=v*H;mg.style.width=mg.style.height=D+'px';mg.style.transform=`translate(${x-D/2}px,${y-D/2}px)`;
  mc.style.width=W-2*B+'px';mc.style.height=H-2*B+'px';mc.style.transform=`translate(${D/2-(x-B)*Z}px,${D/2-(y-B)*Z}px) scale(${Z})`};
 const head=i=>{if(i===idx)return;idx=i;$('cadh').textContent=$('cadh2').textContent=F[i];fr.forEach((f,k)=>f.classList.toggle('cnow',k===i))};
 const draw=t=>{const q=Math.min(1,t/PLAY),c=fr.map(f=>f.offsetLeft+f.offsetWidth/2),x=c[0]+(c[BAD]-c[0])*q,W=st.clientWidth||1,paused=t>=PLAY;
  aw.style.setProperty('--q',q.toFixed(3));if(cad)cad.dataset.t='0:0'+Math.floor(q*6)+' / 0:11';cad&&cad.classList.toggle('stop',paused);sc.style.left=x-1.5+'px';head(Math.min(BAD,Math.floor(q*BAD+.5)));fr[BAD].classList.toggle('hit',paused);
  const kp=Math.round(x/W*(N-1)),tt=Math.min(t,PLAY);bars.forEach((b,k)=>{b.style.transform=`scaleY(${(base[k]*(.62+.38*Math.sin(tt/110+k*1.3))/100).toFixed(3)})`;b.className=paused&&Math.abs(k-kp)<2?'on':k<=kp?'pl':''});
  const n=PATH.length-1,g=q*n,k=Math.min(n-1,Math.floor(g)),f=g-k,e=f*f*(3-2*f),a=PATH[k],b=PATH[k+1];glass(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e);
  sp.classList.toggle('on',t>=PLAY&&t<PLAY+SPIN);tg.classList.toggle('show',t>=PLAY+SPIN&&t<END-350)};
 let odd=0;const tick=()=>{let t=performance.now()-t0;if(t>=END){t0=performance.now();t=0}if(odd^=1)draw(t);raf=vis?requestAnimationFrame(tick):0};
 if(calm)draw(PLAY+SPIN+1);else{draw(0);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf){t0=performance.now();raf=requestAnimationFrame(tick)}},{threshold:.35}).observe(st.closest('.room'))}
 addEventListener('resize',()=>{if(calm)draw(PLAY+SPIN+1)})}}

document.querySelectorAll('.room,.apart').forEach(r=>near(r,()=>{r.classList.add('near');r.querySelectorAll('img').forEach(i=>{i.loading='eager';if(i.src)i.decode().catch(()=>{})})}));

// About on phones: the story and the two lists are cards that shuffle by themselves
{const cols=document.querySelector('.about .cols'),nav=document.getElementById('shufn'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,nar=matchMedia('(max-width:600px)');
if(cols&&nav){const cards=[...cols.children],names=['About me','Background','Where I use AI'];let at=0,t=0,inview=false;
 nav.innerHTML=names.map((n,i)=>`<button aria-pressed="${i===0}">${n}</button>`).join('');const bs=[...nav.children];
 const show=i=>{cards.forEach((c,k)=>{c.classList.toggle('was',k===at&&k!==i);c.classList.toggle('on',k===i);if(k!==at&&k!==i)c.classList.remove('was');c.inert=k!==i});at=i;bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
 const plan=()=>{clearTimeout(t);if(inview&&!calm&&nar.matches)t=setTimeout(()=>{show((at+1)%cards.length);plan()},at===0?7000:4500)};
 const mode=()=>{const on=nar.matches;cols.classList.toggle('shuf',on);if(on)show(at);else cards.forEach(c=>{c.classList.remove('on','was');c.inert=false});plan()};
 bs.forEach((b,i)=>b.onclick=()=>{show(i);plan()});cols.addEventListener('click',()=>{if(nar.matches){show((at+1)%cards.length);plan()}});
 nar.addEventListener('change',mode);mode();new IntersectionObserver(e=>{inview=e[0].isIntersecting;plan()},{threshold:.4}).observe(cols)}}

// once the first screen is up and nobody is scrolling, the rest is fetched quietly, one section at a time from the top, so nothing has to load during a scroll
addEventListener('load',()=>{let busy=0;addEventListener('scroll',()=>busy=performance.now(),{passive:true});calmQ.sort((a,b)=>a[0].compareDocumentPosition(b[0])&4?-1:1);const idle=window.requestIdleCallback||(f=>setTimeout(f,60)),next=()=>{if(!calmQ.length)return;if(performance.now()-busy<500)return setTimeout(next,300);calmQ.shift()[1]();setTimeout(()=>idle(next),160)};if(!navigator.connection?.saveData)setTimeout(next,1400)});
// the opening's own pictures are unpacked while nobody is scrolling yet
addEventListener('load',()=>setTimeout(()=>{document.querySelectorAll('#dive img').forEach(i=>{if(i.currentSrc&&i.getClientRects().length)i.decode().catch(()=>{})});if(matchMedia('(max-aspect-ratio:9/10)').matches)window._lap=fetchPic('home-m.webp')},150));
