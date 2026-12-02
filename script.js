/* Content lives in content.js. These defaults only show if that file is missing. */
const DEFAULTS={
  name:"Alex Rivera",email:"hello@yourdomain.com",
  socials:[{name:"YouTube",url:"https://youtube.com/@yourchannel"},{name:"Instagram",url:"https://instagram.com/yourhandle"},{name:"LinkedIn",url:"https://linkedin.com/in/yourhandle"}],
  videos:[
    {title:"I Spent 30 Days Building a Tiny House",result:"2.1M views",note:"Story-driven vlog with custom map graphics",duration:"18:42"},
    {title:"The Truth About Budget Cameras",result:"64% avg. watched",note:"Tech review, sound design and color",duration:"12:08"},
    {title:"Day in the Life: Chef Edition",vertical:true,result:"5.4M views",duration:"0:58"},
    {title:"Podcast Highlight: Founder Stories",vertical:true,result:"1.2M views",duration:"0:45"},
    {title:"3 Editing Tricks in 30 Seconds",vertical:true,result:"820K views",duration:"0:32"},
    {title:"Channel Trailer 2026",category:"Motion graphics",result:"Brand refresh",note:"Kinetic typography and logo animation",duration:"1:15"}
  ],
  testimonials:[
    {quote:"Our average watch time jumped by 30% after Alex took over editing. He just gets pacing.",name:"Jordan Miles",role:"Tech creator, 480K subscribers"},
    {quote:"Fast, communicative, and never needs a second round of notes on the basics.",name:"Sara Kim",role:"Producer, Northwind Media"}
  ]
};
const SITE=Object.assign({},DEFAULTS,window.SITE||{});
const $=s=>document.querySelector(s);
document.querySelectorAll('.js-name').forEach(e=>e.textContent=SITE.name);
document.title=SITE.name+' – YouTube Video Editor';
$('#yr').textContent=new Date().getFullYear();
$('#mailLink').textContent=SITE.email;
$('#mailLink').href='mailto:'+SITE.email;

/* footer socials */
const IC={
  youtube:'<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9.2 4.5 2.8-4.5 2.8z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3"/>',
  tiktok:'<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.6 2 4.2 5 4.5"/>',
  x:'<path d="M5 4l14 16M19 4 5 20"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
$('#soc').innerHTML=SITE.socials.map(o=>{
  const k=o.name.toLowerCase().replace(/^twitter$/,'x');
  const ic=IC[k]||IC.link;
  return `<a href="${o.url}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${o.name}</a>`;
}).join('');

/* hero timeline */
const clips={
  t1:[[4,16,'Title','amber'],[24,14,'Lower third','coral'],[50,12,'Zoom punch','teal'],[70,22,'Chapter card','peri']],
  t2:[[0,18,'Hook','coral'],[18,26,'Story','peri'],[44,12,'B-roll','teal'],[56,16,'Reveal','amber'],[72,28,'Payoff and outro','coral']]
};
let n=0;
for(const id of ['t1','t2']){
  const el=$('#'+id);
  clips[id].forEach(([l,w,t,c])=>{
    const d=document.createElement('div');
    d.className='clip c-'+c;d.style.cssText=`left:${l}%;width:${w - .4}%;--i:${n++}`;d.textContent=t;el.appendChild(d);
  });
}
const wave=$('#t3'),w=document.createElement('div');w.className='clip c-teal';w.style.cssText=`left:0;width:99.6%;background:#2c2f38;--i:${n++}`;
w.innerHTML='<div class="wave">'+Array.from({length:110},(_,i)=>`<b style="height:${15+Math.abs(Math.sin(i*.45)*Math.cos(i*.13))*70}%"></b>`).join('')+'</div>';
w.style.padding='0';wave.appendChild(w);
const m=document.createElement('div');m.className='clip c-peri';m.style.cssText=`left:6%;width:88%;background:#2c2f38;color:#f1f0ed;--i:${n++}`;m.textContent='Music bed, ducked under dialogue';$('#t4').appendChild(m);

const body=$('#tlBody'),ph=$('#ph'),tc=$('#tc');
function seek(p){
  p=Math.max(0,Math.min(1,p));
  const lab=46,wdt=body.clientWidth-lab;
  ph.style.left=(lab+wdt*p)+'px';
  const f=Math.round(p*60*24),s=Math.floor(f/24),pad=x=>String(x).padStart(2,'0');
  tc.textContent=`00:${pad(Math.floor(s/60))}:${pad(s%60)}:${pad(f%24)}`;
}
function pos(e){const r=body.getBoundingClientRect();return (e.clientX-r.left-46)/(r.width-46)}
let user=false;
body.addEventListener('pointermove',e=>{user=true;seek(pos(e))});
body.addEventListener('pointerdown',e=>{user=true;seek(pos(e))});
/* one intro sweep after the clips land */
seek(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const t0=performance.now()+1100,dur=2400;
  requestAnimationFrame(function sweep(t){
    if(user)return;
    const k=Math.min(1,Math.max(0,(t-t0)/dur));
    seek(1-Math.pow(1-k,3));
    if(k<1)requestAnimationFrame(sweep);
  });
}else seek(.32);
addEventListener('resize',()=>seek(.32));

/* portfolio */
/* Works out the platform and ID from a pasted link: YouTube, TikTok or Instagram Reels */
function parse(u){
  u=String(u||'');let m;
  if(m=u.match(/tiktok\.com\/.*?video\/(\d+)/))return{p:'tiktok',id:m[1]};
  if(m=u.match(/instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/))return{p:'instagram',id:m[2],kind:m[1]};
  if(m=u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/))return{p:'youtube',id:m[1]};
  return{p:'',id:''};
}
const PNAME={youtube:'YouTube',tiktok:'TikTok',instagram:'Instagram'};
const GR=['linear-gradient(135deg,#5a3a3d,#25262c)','linear-gradient(135deg,#3a4150,#222329)','linear-gradient(135deg,#4a4538,#23242a)','linear-gradient(135deg,#3d4a46,#222329)','linear-gradient(135deg,#454150,#222329)','linear-gradient(135deg,#523f35,#24252b)'];
const VIDEOS=SITE.videos.map((v,i)=>{
  if(typeof v==='string')v={url:v};
  const q=v.youtubeId?{p:'youtube',id:v.youtubeId}:parse(v.url);
  const auto=q.p==='tiktok'||(q.p==='instagram'&&/^reels?$/.test(q.kind))||/\/shorts\//.test(v.url||'');
  const tall=!!(v.vertical??v.tall??auto);
  return {...v,id:q.id,plat:q.p,tall,cat:v.category||v.cat||(tall?'Short-form':'Long-form'),
    dur:v.duration||v.dur||'',g:v.g||GR[i%GR.length],title:v.title||'',
    thumb:v.thumbnail||(q.p==='youtube'?`https://i.ytimg.com/vi/${q.id}/hqdefault.jpg`:'')};
});
/* TikTok/Instagram: look for thumbs/<video id>.jpg (or .png/.webp) automatically */
function nx(el){const e=['jpg','png','webp'],n=+(el.dataset.n||0)+1;el.dataset.n=n;n<e.length?el.src=`thumbs/${el.dataset.auto}.${e[n]}`:el.remove()}
const ORDER=['Long-form','Short-form','Motion graphics'];
const rank=c=>{const i=ORDER.indexOf(c);return i<0?99:i};
const cats=[...new Set(VIDEOS.map(v=>v.cat))].sort((a,b)=>rank(a)-rank(b));
const fEl=$('#filters'),list=$('#work-list');
const card=(v,i)=>`<button class="card ${v.tall?'tall':'wide'}" data-i="${i}" aria-label="Play ${v.title||'video'}">
  <div class="thumb" style="--g:${v.g}">
    ${v.thumb||v.plat!=='youtube'?'<span class="ph"></span>':''}
    ${v.thumb?`<img loading="lazy" alt="" src="${v.thumb}" onerror="this.remove()">`:(v.id&&v.plat!=='youtube'?`<img alt="" data-auto="${v.id}" src="thumbs/${v.id}.jpg" onerror="nx(this)">`:'')}
    ${v.plat&&v.plat!=='youtube'?`<span class="badge">${v.plat==='instagram'?'Reels':'TikTok'}</span>`:''}
    <span class="play"></span>${v.dur?`<span class="dur">${v.dur}</span>`:''}
  </div>
  <div class="meta"><h3>${v.title||'Loading title…'}</h3><p>${v.result?`<span class="res">${v.result}</span>`:''}${!v.tall&&v.note?(v.result?' – ':'')+v.note:''}</p></div>
</button>`;
function render(sel){
  list.innerHTML=cats.filter(c=>sel==='All'||c===sel).map(c=>{
    const items=VIDEOS.map((v,i)=>[v,i]).filter(([v])=>v.cat===c);
    return `<div class="grp"><div class="grp-h"><h3>${c}</h3><span>${items.length} ${items.length==1?'video':'videos'}</span></div><div class="grid">${items.map(([v,i])=>card(v,i)).join('')}</div></div>`;
  }).join('');
}
fEl.innerHTML=['All',...cats].map((c,i)=>`<button aria-pressed="${i==0}" data-c="${c}">${c}</button>`).join('');
render('All');
/* Titles (and TikTok thumbnails, where TikTok allows it) are fetched automatically if you don't supply them */
VIDEOS.forEach((v,i)=>{
  if(v.title)return;
  const set=(t,th)=>{
    v.title=t;
    list.querySelectorAll(`[data-i="${i}"] h3`).forEach(h=>h.textContent=t);
    if(th&&!v.thumb){v.thumb=th;list.querySelectorAll(`[data-i="${i}"] .thumb`).forEach(el=>{const im=new Image();im.alt='';im.src=th;el.querySelectorAll('.ph').forEach(x=>x.remove());el.prepend(im)})}
  };
  const fallback=()=>set(v.plat==='tiktok'?'TikTok video':v.plat==='instagram'?'Instagram Reel':'Untitled video');
  const ep={youtube:'https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+v.id),
            tiktok:'https://www.tiktok.com/oembed?url='+encodeURIComponent(v.url)}[v.plat];
  if(!ep)return fallback();
  fetch(ep).then(r=>r.ok?r.json():Promise.reject()).then(d=>d.title?set(d.title,d.thumbnail_url):fallback()).catch(fallback);
});
fEl.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  fEl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  render(b.dataset.c);
});
const dlg=$('#dlg'),vid=$('#vid'),dlgLink=$('#dlgLink');
const embed=v=>({
  youtube:`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`,
  tiktok:`https://www.tiktok.com/player/v1/${v.id}?autoplay=1&music_info=0&description=0&rel=0`,
  instagram:`https://www.instagram.com/${/\/p\//.test(v.url)?'p':'reel'}/${v.id}/embed/`
}[v.plat]);
list.addEventListener('click',e=>{
  const c=e.target.closest('.card');if(!c)return;
  const v=VIDEOS[c.dataset.i];
  dlg.classList.toggle('tall',v.tall);
  $('#dlgTitle').textContent=v.title;
  dlgLink.hidden=!v.url;dlgLink.href=v.url||'#';dlgLink.textContent='Open on '+(PNAME[v.plat]||'site');
  vid.innerHTML=v.id
    ?`<iframe src="${embed(v)}" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no"></iframe>`
    :`<p>Add this video's link in content.js and it will play here.</p>`;
  dlg.showModal();
});
function closeDlg(){dlg.close();vid.innerHTML=''}
$('#close').onclick=closeDlg;
dlg.addEventListener('click',e=>{if(e.target===dlg)closeDlg()});
dlg.addEventListener('cancel',()=>{vid.innerHTML=''});

/* testimonials marquee */
const mq=$('#mq'),mqWrap=$('#marquee'),mqBtn=$('#mqPause');
const qHTML=t=>`<figure class="q"><blockquote>${t.quote}</blockquote><figcaption class="who"><div class="av">${t.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div><div><strong>${t.name}</strong><span>${t.role}</span></div></figcaption></figure>`;
function buildMarquee(){
  const one=SITE.testimonials.map(qHTML).join('');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  mqWrap.classList.toggle('static',reduce);mqBtn.hidden=reduce;
  mq.innerHTML=one;
  if(reduce)return;
  const setW=mq.scrollWidth;
  const reps=Math.max(1,Math.ceil(mqWrap.clientWidth/setW));
  const half=one.repeat(reps);
  mq.innerHTML=half+`<div style="display:contents" aria-hidden="true">${half}</div>`;
  mq.style.setProperty('--dur',(setW*reps/45)+'s'); /* 45px per second */
}
buildMarquee();
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(buildMarquee,250)});
mqBtn.addEventListener('click',()=>{
  const p=mqWrap.classList.toggle('paused');
  mqBtn.setAttribute('aria-pressed',p);mqBtn.textContent=p?'Play':'Pause';
});

/* contact: opens a pre-filled email to you. No third-party service involved */
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const subject=`Project inquiry: ${f.get('type')} (${f.get('name')})`;
  const body=`${f.get('msg')}\n\n---\nName: ${f.get('name')}\nReply to: ${f.get('email')}\nProject type: ${f.get('type')}`;
  location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  $('#note').textContent="Your email app should have opened with the message ready. If nothing happened, email me directly at "+SITE.email+".";
});
