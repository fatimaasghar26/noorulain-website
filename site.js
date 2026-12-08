{
/* ---------- the five novels (synopses are placeholders until the author supplies her own) ---------- */
const IG='https://www.instagram.com/noorulain_nn/';
const NOVELS=[
  {slug:'saaye-gawah-hain',upcoming:true,form:'Novel',tag:'Ongoing',img:'covers/saaye-gawah-hain.jpg',ur:'سائے گواہ ہیں',tr:'Saaye Gawah Hain',
   line:'سائے اچھے ہوں یا برے، آپ کا پیچھا کبھی نہیں چھوڑتے۔',about:[],syn:'',
   motif:'book',p:{a:'#e4f2ef',b:'#9fcac6',ink:'#151c2c',lt:'#f4fbf9',gr:'#5e97a8'}},
  {slug:'dastan-e-inkaar',read:'https://novelstudiopk.com/2026/02/20/novels/complete-novels/dastan-e-inkar-by-noor-ul-ain-complete/#flipbook-df_18802/1/',img:'covers/dastan-e-inkaar.jpg',ur:'داستانِ انکار',tr:'Dastan e Inkar',
   line:'کچھ کہانیاں محبت سے شروع ہوتی ہیں، اور انا پر ختم ہو جاتی ہیں۔',status:'Complete',genre:'Romantic tragedy, family drama',
   about:["داستانِ انکار ایک ایسے دل کی کہانی ہے جس نے محبت کو محسوس تو کیا، مگر قبول نہ کر سکا۔", "یہ وہ سفر ہے جہاں جذبات سچے تھے، مگر فیصلے غلط۔ جہاں خاموشی چیخوں سے زیادہ گونجتی رہی، اور ایک لفظ “نہیں” نے برسوں کی چاہت کو راکھ کر دیا۔", "یہ صرف دو دلوں کی جدائی نہیں، بلکہ ایک خاندان کے بکھرنے، رشتوں کے ٹوٹنے، اور دیر سے ہونے والے احساس کی داستان ہے۔", "یہاں سوال صرف محبت کا نہیں، یہاں سوال ہے: کیا غرور کی قیمت ہمیشہ پچھتاوا ہی ہوتی ہے؟"],
   syn:'A single refusal, spoken at an unexpected moment, sets a household against itself. A story about the courage it takes to say no, and what it costs to keep saying it.',
   motif:'arch',p:{a:'#efeaf8',b:'#cbc0e6',ink:'#463b6b',lt:'#fbf9ff',gr:'#a99bd2'}},
  {slug:'dastan-e-inkaar-eid',read:'https://novelstudiopk.com/2026/03/21/novels/dastan-e-inkar-by-noorulain-complete-eid-special/#flipbook-df_19253/1/',tag:'Eid special',img:'covers/dastan-e-inkaar-eid.jpg',ur:'داستانِ انکار',tr:'Dastan e Inkar (Eid special)',
   line:'',
   about:["٢١ مارچ کا دن صرف عید کی خوشیوں کا دن ہی نہیں تھا، بلکہ اس دن ایک اور خاص خوشی بھی تھی۔ یہ دن ادھم کی سالگرہ کا دن تھا۔", "درحقیقت یہ دن صرف ادھم کے لیے ہی خاص نہیں تھا بلکہ اس کے لکھنے والی کے لیے بھی اتنا ہی اہم تھا، کیونکہ یہی وہ دن تھا جب ادھم کے کردار کو تخلیق کرنے والی بھی اس دنیا میں آئی تھی۔", "یوں ٢١ مارچ ایک ایسی تاریخ بن گئی جس میں عید کی خوشی، ادھم کی سالگرہ اور اس کے خالق کی سالگرہ، تینوں خوشیاں ایک ساتھ سمٹ آئی تھیں۔"],
   syn:'The Eid special of Dastan e Inkar, published separately from the complete novelette.',
   motif:'arch',p:{a:'#efeaf8',b:'#cbc0e6',ink:'#463b6b',lt:'#fbf9ff',gr:'#a99bd2'}},
  {slug:'humsafar-mere-jaisa',read:'https://novelstudiopk.com/2026/06/09/uncategorized/humsafar-mara-jasa-by-noor-ul-ain-complete/#flipbook-df_20116/1/',img:'covers/humsafar-mere-jaisa.jpg',ur:'ہمسفر میرے جیسا',tr:'Humsafar Mery Jaisa',
   line:'',
   about:["یہ کہانی ہے خازم اور امیدِ بہار کی، دو ایسے لوگوں کی جو محبت، وفاداری اور قربانی کی نئی تعریف لکھتے ہیں۔ ایک طرف برسوں پرانی رنجشیں، انا اور خاندان کی ضد، اور دوسری طرف ایک ایسی محبت جو ہر آزمائش کے باوجود اپنے وجود پر قائم رہتی ہے۔", "خازم نے اپنی محبت کے لیے سب کچھ چھوڑ دیا، مگر قسمت نے اس سے اس کی سب سے قیمتی چیز ہی چھین لی۔ امیدِ بہار، جو اس کی زندگی کی روشنی تھی، ایک ایسے حادثے کا شکار ہوئی جس نے سب کچھ بدل کر رکھ دیا۔", "کیا محبت واقعی ہر زخم بھر دیتی ہے؟"],
   syn:'Two people share a long road and slowly find that the one beside them mirrors more than they expected. A novel about companionship, chance and choosing whom to walk with.',
   motif:'hills',p:{a:'#f1f5ea',b:'#d2dfc9',ink:'#3c5440',lt:'#f8fbf3',gr:'#8fac88'}},
  {slug:'aakhri-naseehat',read:'https://novelstudiopk.com/2026/08/06/novels/akhri-nasihat-by-noor-ul-ain-complete/#flipbook-df_21122/1/',img:'covers/aakhri-naseehat.jpg',ur:'آخری نصیحت',tr:'Akhri Nashiyat',
   line:'',genre:'Islamic moral story, religious fiction',
   about:["جب عقیدت، اندھی تقلید کی شکل اختیار کر لے اور حق و باطل کی سرحدیں دھندلا جائیں تو انسان گمراہی کی ایسی راہوں پر چل پڑتا ہے جہاں واپسی ناممکن محسوس ہوتی ہے۔ مگر اللہ کی رحمت ہمیشہ ایک دروازہ کھلا رکھتی ہے۔", "آخری نصیحت ایک فکر انگیز افسانہ ہے جو شرک، باطل عقائد اور حق کی تلاش کے گرد گھومتا ہے۔"],
   syn:'A few words of advice are left behind, and each time they are remembered over the years they mean something new. A tender novel about guidance, grief and growing up.',
   motif:'lamp',p:{a:'#fdeadb',b:'#f2c7a6',ink:'#6b3d29',lt:'#fff8f0',gr:'#e2a983'}},
  {slug:'ab-ke-hum-bichhde',read:'https://novelstudiopk.com/2026/08/14/novels/ab-ka-hum-bichray-by-noor-ul-ain-complete-novelette/#flipbook-df_21163/1/',img:'covers/ab-ke-hum-bichhde.jpg',ur:'اب کے ہم بچھڑے',tr:'Ab Ka Hum Bichary',
   line:'',
   about:["باران اور لالین کی محبت صرف جذبات کی کہانی نہیں بلکہ قربانی، جدائی، انتقام اور وفاداری کا امتحان ہے۔ جائیداد کی لالچ، اغوا، جان لیوا تعاقب اور گولیوں کی بارش کے درمیان دونوں ہر آزمائش کا سامنا کرتے ہیں۔", "کیا ان کی محبت ہر سازش پر غالب آ سکے گی، یا قسمت انہیں ہمیشہ کے لیے جدا کر دے گی؟"],
   syn:'Some partings only look final in hindsight. A novel of distance, waiting and the people we carry with us long after we have let go.',
   motif:'boats',p:{a:'#e5eff6',b:'#bdd3e3',ink:'#2d475f',lt:'#f6fbfe',gr:'#86a8c2'}},
  {slug:'dastan-baqi-hai',img:'covers/dastan-baqi-hai.jpg',ur:'داستان باقی ہے',tr:'Dastaan Baqi Hai',
   line:'کچھ کہانیاں ختم نہیں ہوتیں، بس ٹھہر جاتی ہیں۔',
   syn:'When an old trunk of letters is opened after many years, a family learns that the story they were told was only half of it. Stories about memory, inheritance and the words that outlive us.',
   motif:'book',p:{a:'#e4f2ef',b:'#9fcac6',ink:'#151c2c',lt:'#f4fbf9',gr:'#5e97a8'}}
];

/* ---------- drawn fallback cover, used until a novel has its real cover in covers/ ---------- */
let uid=0;
const boat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="17" rx="44" ry="4" fill="#5f87a6" opacity=".35"/>
  <path d="M-32 0H32L22 13H-22Z" fill="#fdfefe"/><path d="M0 0H32L22 13H0Z" fill="#e1ebf3"/>
  <path d="M-14 0L0-30L14 0Z" fill="#f5f9fc"/><path d="M0-30L14 0H0Z" fill="#d3e1ec"/></g>`;
const ART={
  book(p){
    let pages='';
    for(let i=0;i<6;i++){
      const x=150+(i%2?1:-1)*(18+i*12),y=332-i*34,r=(i%2?16:-14)+i*4,s=(1-i*.08).toFixed(2);
      pages+=`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${(1-i*.11).toFixed(2)}"><rect x="-15" y="-11" width="30" height="22" rx="1.5" fill="#fffaf8"/><path d="M-9-4H9M-9 1H9M-9 6H3" stroke="${p.b}" stroke-width="1.3"/></g>`;
    }
    return `<circle cx="150" cy="212" r="100" fill="${p.lt}" opacity=".32"/><circle cx="150" cy="212" r="70" fill="${p.lt}" opacity=".9"/>
    <rect y="394" width="300" height="56" fill="${p.gr}"/>
    <ellipse cx="150" cy="401" rx="120" ry="8" fill="${p.ink}" opacity=".18"/>
    <path d="M150 372C118 352 82 350 44 360V398C82 388 118 390 150 404Z" fill="#fffaf8"/>
    <path d="M150 372C182 352 218 350 256 360V398C218 388 182 390 150 404Z" fill="#e2efee"/>
    <path d="M150 372V404" stroke="${p.b}" stroke-width="1.5"/>
    <path d="M64 369C90 361 116 363 140 375M64 379C90 371 116 373 140 385M160 375C184 363 210 361 236 369M160 385C184 373 210 371 236 379" stroke="${p.b}" fill="none" opacity=".8"/>
    ${pages}`;
  },
  arch(p){
    const tones=['#ddd5ef','#cec3e7','#bdafde','#a898cf','#8f7ebf'];
    const arches=tones.map((c,i)=>{const w=212-i*38,x0=150-w/2,top=132+i*30,r=w/2;
      return `<path d="M${x0} 400V${top+r}A${r} ${r} 0 0 1 ${x0+w} ${top+r}V400Z" fill="${c}" stroke="${p.lt}" stroke-opacity=".55"/>`}).join('');
    const petals=[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-9" rx="6" ry="10" fill="#f4d7e4" transform="rotate(${a})"/>`).join('');
    return `${arches}<ellipse cx="150" cy="392" rx="22" ry="40" fill="#f3eefc" opacity=".35"/>
    <rect y="400" width="300" height="50" fill="${p.gr}"/><ellipse cx="156" cy="402" rx="34" ry="5" fill="${p.ink}" opacity=".25"/>
    <path d="M152 402C146 372 166 348 158 320" stroke="#6f8f6c" stroke-width="2.4" fill="none"/>
    <path d="M154 368C170 356 182 360 186 366C176 372 164 374 154 368Z" fill="#8fae8a"/>
    <path d="M152 384C138 374 126 376 122 382C132 388 144 390 152 384Z" fill="#7f9f7a"/>
    <g transform="translate(158 312)">${petals}<circle r="5" fill="#e8b45f"/></g>`;
  },
  hills(p){
    const trees=[[54,312,9],[70,318,7],[236,318,8],[252,314,10]].map(([x,y,r])=>`<path d="M${x} ${y}V${y+12}" stroke="#6f8c69" stroke-width="2"/><circle cx="${x}" cy="${y-r/2}" r="${r}" fill="#7d9b76"/><path d="M${x} ${y-r*1.5}A${r} ${r} 0 0 1 ${x+r} ${y-r/2}H${x}Z" fill="#91ae89"/>`).join('');
    return `<circle cx="206" cy="214" r="54" fill="#fbf4dd" opacity=".45"/><circle cx="206" cy="214" r="32" fill="#fbf2d8"/>
    <path d="M0 298C60 262 120 270 170 286S260 262 300 274V450H0Z" fill="#c8d8be"/>
    <path d="M0 334C70 300 150 316 210 328S280 312 300 318V450H0Z" fill="#aec5a3"/>
    ${trees}
    <path d="M0 392C80 360 140 384 200 388S270 370 300 374V450H0Z" fill="${p.gr}"/>
    <path d="M118 450C130 410 186 396 178 366C172 346 152 338 156 322H161C160 338 184 346 192 366C204 400 160 418 184 450Z" fill="#f5efdf" opacity=".92"/>
    <path d="M98 172q9-8 18 0q9-8 18 0" stroke="${p.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M132 188q7-6 14 0q7-6 14 0" stroke="${p.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  },
  lamp(p,id){
    return `<defs><radialGradient id="${id}r"><stop offset="0" stop-color="#fff5dc" stop-opacity=".95"/><stop offset="1" stop-color="#fff5dc" stop-opacity="0"/></radialGradient></defs>
    <circle cx="150" cy="226" r="132" fill="url(#${id}r)"/>
    <path d="M150 112V164" stroke="#9a5d43" stroke-width="2"/><circle cx="150" cy="166" r="5" fill="none" stroke="#9a5d43" stroke-width="2"/>
    <path d="M128 183L150 170L172 183Z" fill="#a8674a"/><rect x="124" y="182" width="52" height="7" rx="2" fill="#8c533b"/>
    <rect x="128" y="189" width="44" height="64" rx="5" fill="#fff6e4"/><rect x="150" y="190" width="21" height="62" fill="#f8dcbd" opacity=".7"/>
    <path d="M150 204C161 219 159 236 150 241C141 236 139 219 150 204Z" fill="#f2a65a"/><path d="M150 218C155 226 154 234 150 237C146 234 145 226 150 218Z" fill="#ffd98a"/>
    <rect x="128" y="189" width="44" height="64" rx="5" fill="none" stroke="#a8674a" stroke-width="2"/>
    <path d="M139 190V252M161 190V252" stroke="#a8674a" stroke-width="1.2" opacity=".6"/>
    <rect x="122" y="253" width="56" height="8" rx="3" fill="#8c533b"/>
    <rect y="384" width="300" height="66" fill="${p.gr}"/>
    <g transform="translate(150 362) rotate(-6)"><ellipse cx="4" cy="36" rx="64" ry="6" fill="${p.ink}" opacity=".2"/>
    <rect x="-60" y="-34" width="120" height="68" rx="2" fill="#fffaf3"/><path d="M0 4L60-34V34H0Z" fill="#f6e6d6"/>
    <path d="M-60-34L0 6L60-34" stroke="#d8b499" stroke-width="1.4" fill="none"/><circle cx="0" cy="6" r="9" fill="#c25d6a"/><circle cx="-2" cy="4" r="3" fill="#d98490"/></g>`;
  },
  boats(p,id){
    let s=7,stars='';
    for(let i=0;i<16;i++){s=s*16807%2147483647;const x=24+s%252;s=s*16807%2147483647;const y=120+s%150;stars+=`<circle cx="${x}" cy="${y}" r="${(1+i%3*.5)}" fill="#fff" opacity=".7"/>`}
    const refl=[0,1,2,3,4,5].map(i=>`<rect x="${210-(30-i*4)/2}" y="${298+i*14}" width="${30-i*4}" height="2.5" rx="1.2" fill="#f2f8fc" opacity="${(.8-i*.11).toFixed(2)}"/>`).join('');
    return `<defs><mask id="${id}m"><rect width="300" height="450" fill="#fff"/><circle cx="223" cy="150" r="26" fill="#000"/></mask>
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c6da"/><stop offset="1" stop-color="${p.gr}"/></linearGradient></defs>
    ${stars}<circle cx="210" cy="160" r="30" fill="#fbfdff" mask="url(#${id}m)"/>
    <rect y="286" width="300" height="164" fill="url(#${id}w)"/><path d="M0 286H300" stroke="#eef5fa" stroke-width="1.5"/>
    ${refl}${boat(88,342,1.15)}${boat(226,380,.75)}
    <path d="M60 364q14 4 28 0q14 4 28 0M206 396q10 3 20 0q10 3 20 0" stroke="#e6f0f7" fill="none" opacity=".7"/>`;
  }
};
const cover=n=>{
  if(n.img)return `<img src="${n.img}" alt="Cover of ${n.tr}" width="600" height="800">`;
  const id='cv'+(++uid),p=n.p;
  return `<svg viewBox="0 25 300 400" role="img" aria-label="Cover of ${n.tr}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient></defs>
  <rect width="300" height="450" fill="url(#${id}g)"/>${ART[n.motif](p,id)}
  <rect x="12" y="37" width="276" height="376" rx="2" fill="none" stroke="${p.lt}" stroke-opacity=".8"/>
  <text x="150" y="88" text-anchor="middle" direction="rtl" font-family="'Noto Nastaliq Urdu',serif" font-size="29" fill="${p.ink}">${n.ur}</text>
  <path d="M118 118H140M160 118H182" stroke="${p.ink}" stroke-opacity=".4"/><circle cx="150" cy="118" r="2.5" fill="${p.ink}" opacity=".5"/>
  <text x="150" y="405" text-anchor="middle" direction="rtl" font-family="'Noto Nastaliq Urdu',serif" font-size="15" fill="${p.lt}">نورالعین</text></svg>`;
};
const bookCard=n=>`<a class="book" href="novel.html#${n.slug}"><span class="cover">${cover(n)}</span><span class="t-ur ur" lang="ur" dir="rtl">${n.ur}</span>${n.tag?`<span class="t-tag">${n.tag}</span>`:''}</a>`;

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
  if(i<0){
    document.title='Novelettes · Noor-ul-Ain';
    view.innerHTML=`<section class="band"><div class="wrap">
      <h1 style="font-size:clamp(42px,6vw,72px);margin-bottom:8px">Novelettes / Afsana</h1>
      <p class="muted" style="max-width:52ch;margin-bottom:clamp(30px,4vw,56px)">Urdu novelettes and afsanay by Noor-ul-Ain. Choose a cover to read more.</p>
      <div class="list">${NOVELS.map(n=>`<a class="row" href="#${n.slug}"><span class="cover">${cover(n)}</span>
        <div><p class="ur title" lang="ur" dir="rtl">${n.ur}</p><p class="tr">${n.tr}</p>
        ${n.line?`<p class="ur" lang="ur" dir="rtl" style="font-size:19px;text-align:left;color:var(--accent);margin-bottom:8px">${n.line}</p>`:''}
        ${n.about?(n.about.length?`<p class="ur d-about" lang="ur" dir="rtl">${n.about[0]}</p>`:''):`<p style="max-width:60ch">${n.syn}</p>`}<span class="more-link">Read more</span></div></a>`).join('')}</div>
      <p class="note" style="margin-top:28px">English synopses are placeholders.</p></div></section>`;
    return;
  }
  const L=NOVELS.length,n=NOVELS[i],prev=NOVELS[(i+L-1)%L],next=NOVELS[(i+1)%L];
  document.title=n.tr+' · Noor-ul-Ain';
  view.innerHTML=`<section class="band detail-band" style="--tint:${n.p.b}"><div class="wrap">
    <div class="detail"><span class="cover">${cover(n)}</span>
    <div><h1 class="ur d-ur" lang="ur" dir="rtl">${n.ur}</h1>
      <p class="d-tr" style="margin-bottom:22px">${n.tr}</p>
      ${n.line?`<p class="ur d-line" lang="ur" dir="rtl">${n.line}</p>`:''}
      ${n.about?n.about.map(t=>`<p class="ur d-about" lang="ur" dir="rtl">${t}</p>`).join(''):`<p style="max-width:58ch">${n.syn}</p>`}
      <ul class="meta"><li>Urdu</li><li>${n.form||'Novelette'}</li>${n.status?`<li>${n.status}</li>`:''}${n.genre?`<li>${n.genre}</li>`:''}${n.tag?`<li>${n.tag}</li>`:''}</ul>
      <div class="actions">${n.read?`<a class="btn" href="${n.read}">Read on Novel Studio</a><a class="btn ghost" href="${IG}">Ask on Instagram</a>`:`<a class="btn" href="${IG}">Ask on Instagram</a>`}</div>
      ${n.about&&n.img?'':`<p class="note" style="margin-top:18px">${n.img?'Synopsis is a placeholder.':'Cover and synopsis are placeholders.'}</p>`}</div></div>
    <div class="pager"><a href="#${prev.slug}">← <span class="ur" lang="ur" dir="rtl">${prev.ur}</span></a><a href="#${next.slug}"><span class="ur" lang="ur" dir="rtl">${next.ur}</span> →</a></div></div></section>
    <section class="band"><div class="wrap"><h2>More by Noor-ul-Ain</h2>
    <div class="others">${NOVELS.filter(o=>o!==n).map(bookCard).join('')}</div></div></section>`;
};
if(view){renderNovel();addEventListener('hashchange',()=>{renderNovel();scrollTo(0,0)})}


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
