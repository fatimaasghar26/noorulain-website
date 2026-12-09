{
/* ---------- the books: kind 'novel' lists on novels.html, everything else on novel.html (novelettes) ---------- */
const IG='https://www.instagram.com/noorulain_nn/';
/* Episodes come from a Google Sheet the writer fills in (columns: Novel, Episode, Title, Link), published as CSV. */
const EPISODES_CSV='https://docs.google.com/spreadsheets/d/e/2PACX-1vQH44K_EothmhUdIap6tI2fEaQidHtDZlhLzEcNgD5gXmnPn4lvN_UPgh-bP4jB0X4YO3JVDV9nybIz/pub?output=csv';
let EPS={};
const NOVELS=[
  {slug:'saaye-gawah-hain',kind:'novel',upcoming:true,form:'Novel',tag:'Upcoming',img:'covers/saaye-gawah-hain.jpg',ur:'سائے گواہ ہیں',tr:'Saaye Gawah Hain',
   line:'سائے اچھے ہوں یا برے، آپ کا پیچھا کبھی نہیں چھوڑتے۔',about:[]},
  {slug:'dastan-e-inkaar',read:'https://novelstudiopk.com/2026/02/20/novels/complete-novels/dastan-e-inkar-by-noor-ul-ain-complete/#flipbook-df_18802/1/',img:'covers/dastan-e-inkaar.jpg',ur:'داستانِ انکار',tr:'Dastan e Inkar',
   line:'کچھ کہانیاں محبت سے شروع ہوتی ہیں، اور انا پر ختم ہو جاتی ہیں۔',status:'Complete',genre:'Romantic tragedy, family drama',
   about:["داستانِ انکار ایک ایسے دل کی کہانی ہے جس نے محبت کو محسوس تو کیا، مگر قبول نہ کر سکا۔", "یہ وہ سفر ہے جہاں جذبات سچے تھے، مگر فیصلے غلط۔ جہاں خاموشی چیخوں سے زیادہ گونجتی رہی، اور ایک لفظ “نہیں” نے برسوں کی چاہت کو راکھ کر دیا۔", "یہ صرف دو دلوں کی جدائی نہیں، بلکہ ایک خاندان کے بکھرنے، رشتوں کے ٹوٹنے، اور دیر سے ہونے والے احساس کی داستان ہے۔", "یہاں سوال صرف محبت کا نہیں، یہاں سوال ہے: کیا غرور کی قیمت ہمیشہ پچھتاوا ہی ہوتی ہے؟"]},
  {slug:'dastan-e-inkaar-eid',read:'https://novelstudiopk.com/2026/03/21/novels/dastan-e-inkar-by-noorulain-complete-eid-special/#flipbook-df_19253/1/',tag:'Eid special',img:'covers/dastan-e-inkaar-eid.jpg',ur:'داستانِ انکار',tr:'Dastan e Inkar (Eid special)',
   line:'',
   about:["٢١ مارچ کا دن صرف عید کی خوشیوں کا دن ہی نہیں تھا، بلکہ اس دن ایک اور خاص خوشی بھی تھی۔ یہ دن ادھم کی سالگرہ کا دن تھا۔", "درحقیقت یہ دن صرف ادھم کے لیے ہی خاص نہیں تھا بلکہ اس کے لکھنے والی کے لیے بھی اتنا ہی اہم تھا، کیونکہ یہی وہ دن تھا جب ادھم کے کردار کو تخلیق کرنے والی بھی اس دنیا میں آئی تھی۔", "یوں ٢١ مارچ ایک ایسی تاریخ بن گئی جس میں عید کی خوشی، ادھم کی سالگرہ اور اس کے خالق کی سالگرہ، تینوں خوشیاں ایک ساتھ سمٹ آئی تھیں۔"]},
  {slug:'humsafar-mere-jaisa',read:'https://novelstudiopk.com/2026/06/09/uncategorized/humsafar-mara-jasa-by-noor-ul-ain-complete/#flipbook-df_20116/1/',img:'covers/humsafar-mere-jaisa.jpg',ur:'ہمسفر میرے جیسا',tr:'Humsafar Mery Jaisa',
   line:'',
   about:["یہ کہانی ہے خازم اور امیدِ بہار کی، دو ایسے لوگوں کی جو محبت، وفاداری اور قربانی کی نئی تعریف لکھتے ہیں۔ ایک طرف برسوں پرانی رنجشیں، انا اور خاندان کی ضد، اور دوسری طرف ایک ایسی محبت جو ہر آزمائش کے باوجود اپنے وجود پر قائم رہتی ہے۔", "خازم نے اپنی محبت کے لیے سب کچھ چھوڑ دیا، مگر قسمت نے اس سے اس کی سب سے قیمتی چیز ہی چھین لی۔ امیدِ بہار، جو اس کی زندگی کی روشنی تھی، ایک ایسے حادثے کا شکار ہوئی جس نے سب کچھ بدل کر رکھ دیا۔", "کیا محبت واقعی ہر زخم بھر دیتی ہے؟"]},
  {slug:'aakhri-naseehat',read:'https://novelstudiopk.com/2026/08/06/novels/akhri-nasihat-by-noor-ul-ain-complete/#flipbook-df_21122/1/',img:'covers/aakhri-naseehat.jpg',ur:'آخری نصیحت',tr:'Akhri Nashiyat',
   line:'',genre:'Islamic moral story, religious fiction',
   about:["جب عقیدت، اندھی تقلید کی شکل اختیار کر لے اور حق و باطل کی سرحدیں دھندلا جائیں تو انسان گمراہی کی ایسی راہوں پر چل پڑتا ہے جہاں واپسی ناممکن محسوس ہوتی ہے۔ مگر اللہ کی رحمت ہمیشہ ایک دروازہ کھلا رکھتی ہے۔", "آخری نصیحت ایک فکر انگیز افسانہ ہے جو شرک، باطل عقائد اور حق کی تلاش کے گرد گھومتا ہے۔"]},
  {slug:'ab-ke-hum-bichhde',read:'https://novelstudiopk.com/2026/08/14/novels/ab-ka-hum-bichray-by-noor-ul-ain-complete-novelette/#flipbook-df_21163/1/',img:'covers/ab-ke-hum-bichhde.jpg',ur:'اب کے ہم بچھڑے',tr:'Ab Ka Hum Bichary',
   line:'',
   about:["باران اور لالین کی محبت صرف جذبات کی کہانی نہیں بلکہ قربانی، جدائی، انتقام اور وفاداری کا امتحان ہے۔ جائیداد کی لالچ، اغوا، جان لیوا تعاقب اور گولیوں کی بارش کے درمیان دونوں ہر آزمائش کا سامنا کرتے ہیں۔", "کیا ان کی محبت ہر سازش پر غالب آ سکے گی، یا قسمت انہیں ہمیشہ کے لیے جدا کر دے گی؟"]},
  {slug:'dastan-baqi-hai',img:'covers/dastan-baqi-hai.jpg',ur:'داستان باقی ہے',tr:'Dastaan Baqi Hai',
   line:''}
];

/* ---------- covers: every book uses its real cover image from covers/ ---------- */
const cover=n=>`<img src="${n.img}" alt="Cover of ${n.tr}" width="600" height="800">`;
const kindOf=n=>n.kind||'novelette';
const pageFor=n=>kindOf(n)==='novel'?'novels.html':'novel.html';
const bookCard=n=>`<a class="book" href="${pageFor(n)}#${n.slug}"><span class="cover">${cover(n)}</span><span class="t-ur ur" lang="ur" dir="rtl">${n.ur}</span>${n.tag?`<span class="t-tag">${n.tag}</span>`:''}</a>`;

/* ---------- page wiring ---------- */
const page=document.body.dataset.page;
document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===page)a.setAttribute('aria-current','page')});
document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());

const shelf=document.getElementById('shelf');
if(shelf)shelf.innerHTML=NOVELS.filter(n=>!n.upcoming).map(bookCard).join('');
const upc=document.getElementById('upc');
if(upc){
  const soon=NOVELS.filter(n=>n.upcoming);
  upc.innerHTML=soon.map(bookCard).join('');
  if(!soon.length)upc.closest('section').hidden=true;
}

const view=document.getElementById('view');
const renderNovel=()=>{
  const slug=location.hash.slice(1),i=NOVELS.findIndex(n=>n.slug===slug);
  const KIND=page==='novels'?'novel':'novelette',LIST=NOVELS.filter(n=>kindOf(n)===KIND);
  if(i<0){
    const H=KIND==='novel'?'Novels':'Novelettes / Afsana';
    document.title=(KIND==='novel'?'Novels':'Novelettes')+' · Noor-ul-Ain';
    view.innerHTML=`<section class="band"><div class="wrap">
      <h1 style="font-size:clamp(42px,6vw,72px);margin-bottom:clamp(30px,4vw,56px)">${H}</h1>
      <div class="list">${LIST.map(n=>`<a class="row" href="#${n.slug}"><span class="cover">${cover(n)}</span>
        <div><p class="ur title" lang="ur" dir="rtl">${n.ur}</p><p class="tr">${n.tr}</p>
        ${n.tag?`<p style="margin:0 0 10px"><span class="pill">${n.tag}</span></p>`:''}
        ${n.line?`<p class="ur" lang="ur" dir="rtl" style="font-size:19px;text-align:left;color:var(--accent);margin-bottom:8px">${n.line}</p>`:''}
        ${n.about&&n.about.length?`<p class="ur d-about" lang="ur" dir="rtl">${n.about[0]}</p>`:''}<span class="more-link">Read more</span></div></a>`).join('')}</div>
      </div></section>`;
    return;
  }
  const n=NOVELS[i],SAME=NOVELS.filter(o=>kindOf(o)===kindOf(n)),L=SAME.length,k=SAME.indexOf(n),prev=SAME[(k+L-1)%L],next=SAME[(k+1)%L];
  document.title=n.tr+' · Noor-ul-Ain';
  view.innerHTML=`<section class="band detail-band"><div class="wrap">
    <div class="detail"><span class="cover">${cover(n)}</span>
    <div><h1 class="ur d-ur" lang="ur" dir="rtl">${n.ur}</h1>
      <p class="d-tr" style="margin-bottom:22px">${n.tr}</p>
      ${n.line?`<p class="ur d-line" lang="ur" dir="rtl">${n.line}</p>`:''}
      ${(n.about||[]).map(t=>`<p class="ur d-about" lang="ur" dir="rtl">${t}</p>`).join('')}
      <ul class="meta"><li>Urdu</li><li>${n.form||'Novelette'}</li>${n.status?`<li>${n.status}</li>`:''}${n.genre?`<li>${n.genre}</li>`:''}${n.tag?`<li>${n.tag}</li>`:''}</ul>
      <div class="actions">${n.read?`<a class="btn" href="${n.read}">Read on Novel Studio</a><a class="btn ghost" href="${IG}">Ask on Instagram</a>`:`<a class="btn" href="${IG}">Ask on Instagram</a>`}</div>
      </div></div>
    ${L>1?`<div class="pager"><a href="#${prev.slug}">← <span class="ur" lang="ur" dir="rtl">${prev.ur}</span></a><a href="#${next.slug}"><span class="ur" lang="ur" dir="rtl">${next.ur}</span> →</a></div>`:''}</div></section>
    ${episodesHTML(n)}
    <section class="band"><div class="wrap"><h2>More by Noor-ul-Ain</h2>
    <div class="others">${NOVELS.filter(o=>o!==n).map(bookCard).join('')}</div></div></section>`;
};
if(view){renderNovel();addEventListener('hashchange',()=>{renderNovel();scrollTo(0,0)})}

/* ---------- episodes from the Google Sheet ---------- */
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function parseCSV(t){const rows=[];let row=[],f='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===','){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}
    else f+=c}
  if(f||row.length){row.push(f);rows.push(row)}return rows}
const norm=v=>String(v||'').normalize('NFC').replace(/[\u064B-\u065F\u0670\u200c\u200d]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
function bookFor(name){const k=norm(name);if(!k)return null;
  const eid=/eid|عید/.test(k);
  return NOVELS.find(b=>{const keys=[b.slug.replace(/-/g,' '),norm(b.tr),norm(b.ur)];
    if(b.slug==='dastan-e-inkaar-eid')return eid&&keys.some(x=>k.includes(norm(b.ur))||k.includes('inkar')||k.includes('inkaar'));
    if(b.slug==='dastan-e-inkaar'&&eid)return false;
    return keys.includes(k)})||null}
function episodesHTML(n){const list=EPS[n.slug];if(!list||!list.length)return '';
  return `<section class="band eps"><div class="wrap"><h2>Episodes</h2><ol class="eplist">${list.map(e=>`<li><a href="${esc(e.link)}" target="_blank" rel="noopener">
    <span class="ep-n">Episode ${esc(e.no)}</span>${e.title?`<span class="ep-t ur" lang="ur" dir="auto">${esc(e.title)}</span>`:'<span class="ep-t"></span>'}<span class="ep-go">Read →</span></a></li>`).join('')}</ol></div></section>`}
if(view&&EPISODES_CSV){
  fetch(EPISODES_CSV).then(r=>r.ok?r.text():'').then(t=>{
    const rows=parseCSV(t).filter(r=>r.some(c=>c.trim()));if(!rows.length)return;
    const head=rows[0].map(h=>h.trim().toLowerCase());
    const col=(re,d)=>{const i=head.findIndex(h=>re.test(h));return i<0?d:i};
    const hasHead=head.some(h=>/novel|book|episode|link|title/.test(h));
    const cN=col(/^(novel|book|ناول)/,0),cE=col(/^(episode|ep|قسط|no|number)/,1),cT=col(/^(title|عنوان)/,2),cL=col(/^(link|url|لنک)/,3);
    const out={};
    for(const r of hasHead?rows.slice(1):rows){
      const b=bookFor(r[cN]),link=(r[cL]||'').trim(),no=parseFloat(String(r[cE]||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
      if(!b||!/^https?:\/\//i.test(link)||!isFinite(no))continue;
      (out[b.slug]=out[b.slug]||[]).push({no,title:(r[cT]||'').trim(),link});
    }
    for(const k in out)out[k].sort((a,b)=>b.no-a.no);
    EPS=out;renderNovel();
  }).catch(()=>{});
}


/* ---------- tiny falling stars over every page ---------- */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const cv=document.createElement('canvas');cv.id='stars';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  const cx=cv.getContext('2d');
  let W=0,H=0,dpr=1,col='#5e97a8',tick=0,run=true;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const make=top=>({x:rnd(0,W),y:top?rnd(-H*.2,0):rnd(0,H),r:rnd(.6,1.8),v:rnd(.05,.18),dx:rnd(-.04,.04),
    tw:rnd(0,6.28),ts:rnd(.01,.025),spark:Math.random()<.35,rot:rnd(0,6.28)});
  let stars=[];
  const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.round(Math.min(90,Math.max(30,W*H/16000)));
    while(stars.length<n)stars.push(make(false));stars.length=n;};
  const readCol=()=>{col=getComputedStyle(cv).color||col};
  const sparkle=(s,a)=>{const r=s.r*2.6;cx.save();cx.translate(s.x,s.y);cx.rotate(s.rot);cx.globalAlpha=a;cx.beginPath();
    for(let i=0;i<4;i++){cx.rotate(Math.PI/2);cx.lineTo(0,-r);cx.quadraticCurveTo(0,0,r*.28,-r*.28)}cx.closePath();cx.fill();cx.restore()};
  const frame=()=>{
    if(!run)return;
    if(tick++%90===0)readCol();
    cx.clearRect(0,0,W,H);cx.fillStyle=col;
    for(const s of stars){
      s.y+=s.v;s.x+=s.dx;s.tw+=s.ts;s.rot+=.0015;
      if(s.y>H+6||s.x<-6||s.x>W+6)Object.assign(s,make(true));
      const a=.35+.45*(.5+.5*Math.sin(s.tw));
      if(s.spark)sparkle(s,a);else{cx.globalAlpha=a;cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.283);cx.fill()}
    }
    cx.globalAlpha=1;requestAnimationFrame(frame);
  };
  size();readCol();addEventListener('resize',size);
  document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(frame)});
  requestAnimationFrame(frame);
}
}
