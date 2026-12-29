/* ---------- helpers ---------- */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const ils = n => '₪' + n.toLocaleString('en-US');
const byId = id => P.find(p => p.id === id);
// Pages built from data.js exist as static files (product-<id>.html, category-<key>.html).
// Products and categories added later in the admin dashboard use the generic pages with a query string.
// KW store imports (data.js blocks <kw-suspension-accessories> and <kw-suspension-families>) are added to a saved catalogue that predates them.
const IMPORTED = JSON.parse(JSON.stringify(P.filter(p => (p.universal || p.kw) && /^kw-/.test(p.id))));
const BASE_P = new Set(P.map(p => p.id)), BASE_C = new Set(Object.keys(CATS));
const pUrl = id => BASE_P.has(id) ? `product-${id}.html` : `product.html?id=${encodeURIComponent(id)}`;
const cUrl = k => BASE_C.has(k) ? `category-${k}.html` : `category.html?cat=${encodeURIComponent(k)}`;
const qs = k => { try { return new URLSearchParams(location.search).get(k); } catch(e){ return null; } };
// Replace the catalogue in place (P and CATS are consts that the whole file reads).
function applyCatalog(c){
  if (!c || !Array.isArray(c.products) || !Array.isArray(c.cats)) return false;
  // the invented demo coilovers were replaced by the real KW catalogue; drop them from older saved catalogues
  P.splice(0, P.length, ...c.products.filter(p => p.id !== 'kw-v3' && p.id !== 'st-xta'));
  IMPORTED.forEach(x => { if (!P.some(p => p.id === x.id)) P.push(JSON.parse(JSON.stringify(x))); });
  Object.keys(CATS).forEach(k => delete CATS[k]);
  c.cats.forEach(([k, v]) => { CATS[k] = v; });
  return true;
}
const catalogNow = () => ({products: JSON.parse(JSON.stringify(P)), cats: Object.entries(CATS).map(([k,v]) => [k, {...v}])});
const SEED = catalogNow();   // data.js as shipped
applyCatalog(Store.cachedCatalog());
const bd = s => String(s).replace(/[A-Za-z0-9](?:[A-Za-z0-9 .+\-]|&amp;|&(?!\w+;))*[A-Za-z0-9+]/g, m=>`<bdi>${m}</bdi>`);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- product illustrations (inline SVG) ---------- */
function tube(d, w){
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="#202027" stroke-width="${w-5}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round" transform="translate(0,-${(w/4).toFixed(1)})"/>`;
}
const pol = (cx, cy, r, a) => [cx + r*Math.cos(a), cy + r*Math.sin(a)];
const ART = {
  exhaust(){
    let tips = '';
    for (const y of [132,168]) tips += `<rect x="326" y="${y-17}" width="44" height="34" rx="5" fill="url(#gChrome)" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="370" cy="${y}" rx="9" ry="17" fill="#09090a" stroke="currentColor" stroke-width="2.5"/>
      <ellipse cx="370" cy="${y}" rx="6" ry="12.5" fill="url(#gGlow)"/>`;
    return `${tube('M18 176 H92 C116 176 120 150 142 150',20)}
    <rect x="140" y="106" width="152" height="88" rx="42" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>
    <path d="M170 109 V191 M262 109 V191" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
    <path d="M160 120 H272" stroke="#fff" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
    <rect x="189" y="138" width="54" height="24" rx="2" fill="var(--red)"/>
    <text x="216" y="155" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" font-weight="600" fill="#fff">REMUS</text>
    ${tube('M290 132 H330',16)}${tube('M290 168 H330',16)}${tips}
    <circle cx="372" cy="150" r="60" fill="url(#gHalo)" opacity=".5"/>`;
  },
  ecu(){
    let ribs = '', pins = '';
    for (let i=0;i<8;i++) ribs += `<path d="M116 ${92+i*14} H196" stroke="currentColor" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>`;
    for (let i=0;i<7;i++){ const x=222+i*9; pins += `<path d="M${x} 92 V84 M${x} 168 V176" stroke="currentColor" stroke-width="2"/>`; }
    for (let i=0;i<7;i++){ const y=101+i*9; pins += `<path d="M213 ${y} H205 M287 ${y} H295" stroke="currentColor" stroke-width="2"/>`; }
    let dots = ''; for (let i=0;i<10;i++) dots += `<circle cx="${152+i*10}" cy="236" r="2.4" fill="currentColor" fill-opacity=".7"/>`;
    return `<circle cx="300" cy="200" r="70" fill="url(#gHalo)" opacity=".5"/>
    <rect x="95" y="70" width="215" height="150" rx="10" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>
    ${ribs}
    <rect x="213" y="92" width="74" height="76" rx="4" fill="#0b0b0d" stroke="currentColor" stroke-width="2"/>${pins}
    <text x="250" y="137" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="17" font-weight="600" fill="var(--red)">APR</text>
    <text x="250" y="154" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="8" fill="currentColor" fill-opacity=".7">STAGE 1</text>
    <rect x="140" y="220" width="125" height="30" rx="4" fill="#0f0f12" stroke="currentColor" stroke-width="2"/>${dots}
    <circle cx="286" cy="200" r="5" fill="var(--red)"/>
    ${tube('M202 252 C202 284 300 276 372 286',10)}`;
  },
  intake(){
    let pleats = '';
    for (let x=50;x<=132;x+=9){ const t=(x-40)*.2; pleats += `<path d="M${x} ${110-t} V${190+t}" stroke="currentColor" stroke-opacity=".45" stroke-width="1.6"/>`; }
    return `<circle cx="90" cy="150" r="80" fill="url(#gHalo)" opacity=".35"/>
    ${tube('M158 150 H222 C272 150 282 108 330 108 H376',36)}
    <polygon points="40,110 140,90 140,210 40,190" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>${pleats}
    <ellipse cx="40" cy="150" rx="11" ry="40" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
    <text x="40" y="154" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="8" font-weight="600" fill="#fff" transform="rotate(-90 40 150)">APR</text>
    <rect x="138" y="96" width="22" height="108" rx="4" fill="url(#gChrome)" stroke="currentColor" stroke-width="2"/>
    <rect x="170" y="130" width="12" height="40" rx="2" fill="var(--red)"/>
    <rect x="228" y="112" width="30" height="20" rx="3" fill="#0b0b0d" stroke="currentColor" stroke-width="2"/>
    <path d="M300 92 L318 92" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>`;
  },
  intercooler(){
    let fins = ''; for (let x=106;x<=294;x+=6) fins += `<path d="M${x} 86 V214" stroke="currentColor" stroke-opacity=".38" stroke-width="1.4"/>`;
    let bars = ''; for (let y=110;y<=190;y+=26) bars += `<path d="M100 ${y} H300" stroke="#000" stroke-opacity=".45" stroke-width="3"/>`;
    return `${tube('M72 118 H24',24)}${tube('M328 182 H376',24)}
    <rect x="100" y="80" width="200" height="140" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>${fins}${bars}
    <path d="M100 68 L68 98 V202 L100 232 Z" fill="url(#gChrome)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M300 68 L332 98 V202 L300 232 Z" fill="url(#gChrome)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="178" y="136" width="44" height="26" fill="var(--red)"/>
    <text x="200" y="154" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" fill="#fff">APR</text>
    <circle cx="376" cy="182" r="40" fill="url(#gHalo)" opacity=".5"/>`;
  },
  coilover(accent='var(--red)', label='KW'){
    let z = 'M152 78'; for (let i=0;i<7;i++){ z += ` L248 ${86+i*16} L152 ${94+i*16}`; }
    let threads=''; for (let y=206;y<=238;y+=4) threads += `<path d="M174 ${y} H226" stroke="currentColor" stroke-opacity=".4" stroke-width="1.2"/>`;
    return `<circle cx="200" cy="170" r="110" fill="url(#gHalo)" opacity=".3"/>
    <rect x="190" y="50" width="20" height="150" fill="url(#gChrome)" stroke="currentColor" stroke-width="1.5"/>
    ${tube(z,13)}
    <ellipse cx="200" cy="48" rx="46" ry="10" fill="${accent}" stroke="currentColor" stroke-width="2"/>
    <rect x="176" y="30" width="48" height="16" rx="3" fill="url(#gMetal)" stroke="currentColor" stroke-width="2"/>
    <rect x="150" y="192" width="100" height="12" rx="3" fill="${accent}" stroke="currentColor" stroke-width="2"/>
    <rect x="172" y="204" width="56" height="62" rx="5" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>${threads}
    <text x="200" y="258" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" font-weight="600" fill="currentColor">${label}</text>
    <circle cx="200" cy="280" r="12" fill="#0b0b0d" stroke="currentColor" stroke-width="2.5"/><circle cx="200" cy="280" r="4" fill="currentColor"/>`;
  },
  'coilover-st'(){ return ART.coilover('#f2c230','ST'); },
  brakes(){
    const cx=178, cy=150; let slots='', lugs='';
    for (let i=0;i<14;i++){ const a=i/14*Math.PI*2; const [x1,y1]=pol(cx,cy,62,a), [x2,y2]=pol(cx,cy,96,a+.22); slots += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#000" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`; }
    for (let i=0;i<5;i++){ const [x,y]=pol(cx,cy,32,i/5*Math.PI*2-Math.PI/2); lugs += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#0b0b0d" stroke="currentColor" stroke-width="1.5"/>`; }
    const a0=-0.85, a1=0.85, ri=94, ro=128;
    const p = (r,a)=>pol(cx,cy,r,a).map(v=>v.toFixed(1)).join(' ');
    const cal = `M${p(ro,a0)} A${ro} ${ro} 0 0 1 ${p(ro,a1)} L${p(ri,a1)} A${ri} ${ri} 0 0 0 ${p(ri,a0)} Z`;
    return `<circle cx="${cx}" cy="${cy}" r="125" fill="url(#gHalo)" opacity=".35"/>
    <circle cx="${cx}" cy="${cy}" r="112" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="${cx}" cy="${cy}" r="98" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="1.5"/>${slots}
    <circle cx="${cx}" cy="${cy}" r="54" fill="url(#gChrome)" stroke="currentColor" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="46" fill="#18181d" stroke="currentColor" stroke-opacity=".5"/>${lugs}
    <circle cx="${cx}" cy="${cy}" r="14" fill="#0b0b0d" stroke="currentColor" stroke-width="2"/>
    <path d="${cal}" fill="var(--red)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
    <text x="${cx+111}" y="${cy+4}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="13" font-weight="600" fill="#fff" transform="rotate(90 ${cx+111} ${cy})">APR</text>`;
  },
  coils(){
    let s = '<rect x="40" y="250" width="320" height="10" rx="5" fill="url(#gHalo)" opacity=".6"/>';
    for (let i=0;i<4;i++){ const x=95+i*70;
      s += `<rect x="${x-11}" y="102" width="22" height="112" fill="url(#gMetal)" stroke="currentColor" stroke-width="2"/>
      <rect x="${x-11}" y="112" width="22" height="8" fill="var(--red)"/>
      <rect x="${x-8}" y="214" width="16" height="38" rx="4" fill="#0b0b0d" stroke="currentColor" stroke-width="2"/>
      <rect x="${x-24}" y="60" width="48" height="44" rx="6" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
      <rect x="${x-10}" y="48" width="20" height="14" rx="2" fill="#0b0b0d" stroke="currentColor" stroke-width="2"/>
      <text x="${x}" y="88" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" font-weight="600" fill="#fff">APR</text>`; }
    return s;
  },
  shifter(){
    return `<circle cx="215" cy="90" r="80" fill="url(#gHalo)" opacity=".35"/>
    <path d="M150 128 Q215 58 282 128" fill="none" stroke="var(--red)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 6"/>
    <path d="M88 232 L312 232 L334 262 L66 262 Z" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="104" cy="248" r="5" fill="#0b0b0d" stroke="currentColor"/><circle cx="296" cy="248" r="5" fill="#0b0b0d" stroke="currentColor"/>
    <ellipse cx="200" cy="228" rx="52" ry="12" fill="url(#gChrome)" stroke="currentColor" stroke-width="2"/>
    ${tube('M200 226 L215 108',14)}
    <circle cx="201" cy="206" r="9" fill="var(--red)" stroke="currentColor" stroke-width="2"/>
    <circle cx="217" cy="80" r="32" fill="#0d0d10" stroke="currentColor" stroke-width="2.5"/>
    <path d="M204 68 V92 M217 68 V92 M230 68 V92 M204 80 H230" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>`;
  },
  turbo(){
    let blades=''; for (let i=0;i<10;i++){ const a=i/10*Math.PI*2; const [x1,y1]=pol(160,150,10,a), [x2,y2]=pol(160,150,40,a+.55); blades += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${pol(160,150,30,a+.1).map(v=>v.toFixed(1)).join(' ')} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2"/>`; }
    return `<circle cx="312" cy="160" r="90" fill="url(#gHalo)" opacity=".7"/>
    ${tube('M160 74 H262',34)}
    <circle cx="312" cy="162" r="56" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="312" cy="162" r="40" fill="url(#gGlow)" opacity=".55"/>
    <circle cx="312" cy="162" r="24" fill="#0b0b0d" stroke="currentColor" stroke-width="2"/>
    <rect x="236" y="138" width="34" height="46" rx="4" fill="url(#gChrome)" stroke="currentColor" stroke-width="2"/>
    <path d="M160 70 A82 82 0 1 1 78 152" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="160" cy="150" r="78" fill="url(#gMetal)" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="160" cy="150" r="48" fill="#0b0b0d" stroke="currentColor" stroke-width="3"/>${blades}
    <circle cx="160" cy="150" r="8" fill="url(#gChrome)" stroke="currentColor"/>
    <rect x="110" y="214" width="52" height="20" rx="2" fill="var(--red)"/>
    <text x="136" y="228" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" font-weight="600" fill="#fff">PCP</text>`;
  }
};
const nProd = n => n===1 ? 'מוצר אחד' : `${n} מוצרים`;
const art = (key, variant='') => `<div class="tile ${variant}"><svg viewBox="0 0 400 300" aria-hidden="true">${ART[key]()}</svg></div>`;
// Products imported from the KW store carry real photos (p.img) instead of an ART drawing.
const photo = (src, alt='') => `<div class="tile photo"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
const shot = (p, variant='') => p.img && p.img.length ? photo(p.img[0], p.name) : art(p.art, variant);
const priceTag = p => (p.fromPrice?'<small class="from">החל מ-</small>':'') + `<span class="price">${ils(p.price)}</span>`;
const variantOf = (p, sku) => (p.variants||[]).find(v=>v.sku===sku);
const cartVar = i => i.v || variantOf(byId(i.id), i.variant);   // KW families keep the chosen part number (sku, label, price) on the cart line

const ICON = {
  chip:'<rect x="12" y="12" width="20" height="20" rx="2"/><path d="M17 12V6M22 12V6M27 12V6M17 38v-6M22 38v-6M27 38v-6M12 17H6M12 22H6M12 27H6M38 17h-6M38 22h-6M38 27h-6"/>',
  turbo:'<circle cx="20" cy="24" r="12"/><circle cx="20" cy="24" r="5"/><path d="M20 12h16v8M32 30a6 6 0 1 0 0-.1"/>',
  pipe:'<path d="M4 26h10c4 0 4-6 8-6h4"/><rect x="24" y="14" width="10" height="14" rx="5"/><path d="M34 18h6M34 24h6"/>',
  spring:'<path d="M22 4v6M22 34v6M12 10l20 4-20 4 20 4-20 4 20 4"/>',
  disc:'<circle cx="20" cy="22" r="14"/><circle cx="20" cy="22" r="5"/><path d="M32 12a16 16 0 0 1 0 20"/>',
  gear:'<circle cx="22" cy="10" r="4"/><path d="M22 14v20M12 34h20M12 34v-8M32 34v-8M12 26h20"/>',
  bolt:'<path d="M24 4L12 24h10l-2 16 12-20H22z"/>'
};
const icon = k => `<svg class="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- dyno chart ---------- */
function curve(pts){
  const out=[]; for (let r=1500;r<=6500;r+=100){
    let i=0; while (i<pts.length-2 && r>pts[i+1][0]) i++;
    const [r0,t0]=pts[i],[r1,t1]=pts[i+1]; const t=t0+(t1-t0)*Math.min(1,Math.max(0,(r-r0)/(r1-r0)));
    out.push([r,t,t*r/7022]);
  } return out;
}
function dynoChart(key){
  const W=640,H=340,L=46,R=16,T=16,B=40, ymax=600;
  const X=r=>L+(r-1500)/5000*(W-L-R), Y=v=>T+(1-v/ymax)*(H-T-B);
  const st=curve(DYNO.stock), tu=curve(DYNO[key]);
  const line=(c,idx)=>c.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[idx]).toFixed(1)).join(' ');
  let g=''; for (let v=0;v<=ymax;v+=100) g+=`<path d="M${L} ${Y(v)} H${W-R}" stroke="#2a2a31" stroke-width="1"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#77737c" font-family="IBM Plex Mono,monospace">${v}</text>`;
  for (let r=2000;r<=6500;r+=1000) g+=`<text x="${X(r)}" y="${H-B+20}" text-anchor="middle" font-size="11" fill="#77737c" font-family="IBM Plex Mono,monospace">${r}</text>`;
  g+=`<text x="${W-R}" y="${H-4}" text-anchor="end" font-size="11" fill="#77737c" font-family="IBM Plex Mono,monospace">RPM</text>`;
  const pk=c=>c.reduce((a,b)=>b[2]>a[2]?b:a);
  const tp=pk(tu), sp=pk(st);
  const area = line(tu,2)+` L${X(6500)} ${Y(0)} L${X(1500)} ${Y(0)} Z`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="גרף דיינו: כוח ומומנט, מקור מול משודרג">
    <defs><linearGradient id="gArea${key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#df1f26" stop-opacity=".28"/><stop offset="1" stop-color="#df1f26" stop-opacity="0"/></linearGradient></defs>
    ${g}
    <path d="${area}" fill="url(#gArea${key})"/>
    <path d="${line(st,1)}" fill="none" stroke="#8d8994" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="${line(st,2)}" fill="none" stroke="#8d8994" stroke-width="2.2"/>
    <path d="${line(tu,1)}" fill="none" stroke="#ff6a2a" stroke-width="2.2" stroke-dasharray="6 5"/>
    <path d="${line(tu,2)}" fill="none" stroke="#df1f26" stroke-width="3"/>
    <circle cx="${X(tp[0])}" cy="${Y(tp[2])}" r="5" fill="#df1f26" stroke="#fff" stroke-width="1.5"/>
    <text x="${X(tp[0])-8}" y="${Y(tp[2])-12}" text-anchor="end" font-size="13" font-weight="600" fill="#f3f1ee" font-family="IBM Plex Mono,monospace">${Math.round(tp[2])} HP</text>
    <circle cx="${X(sp[0])}" cy="${Y(sp[2])}" r="4" fill="#8d8994"/>
    <text x="${X(sp[0])+8}" y="${Y(sp[2])+18}" font-size="12" fill="#a19da7" font-family="IBM Plex Mono,monospace">${Math.round(sp[2])} HP</text>
  </svg>
  <div class="legend"><span><i style="background:#df1f26"></i>כוח, משודרג</span><span><i style="background:#8d8994"></i>כוח, מקור</span><span><i style="background:repeating-linear-gradient(90deg,#ff6a2a 0 5px,transparent 5px 9px)"></i>מומנט (Nm), משודרג</span><span><i style="background:repeating-linear-gradient(90deg,#8d8994 0 5px,transparent 5px 9px)"></i>מומנט, מקור</span></div>
  <small>נתוני הדגמה. ציר אנכי: כ״ס / Nm. תוצאות בפועל משתנות לפי רכב, דלק ותנאי מדידה.</small>`;
}

/* ---------- state ---------- */
const state = {cat:'all', brand:'all', car:'all', veh:null, sort:'rec', homeTab:'best'};
// state.veh = the visitor's vehicle from the search; state.car = its CARS fit key ('none' when no product fits yet)
let cart = [];
try { cart = JSON.parse(localStorage.getItem('pitstop-cart')||'[]').filter(i=>byId(i.id)); const v=JSON.parse(localStorage.getItem('pitstop-veh')||'null'); if (v && v.id && v.make) { state.veh=v; state.car=CARS[v.fit]?v.fit:'none'; } } catch(e){}
const save = () => { try { localStorage.setItem('pitstop-cart', JSON.stringify(cart)); localStorage.setItem('pitstop-veh', JSON.stringify(state.veh)); } catch(e){} };
const setVeh = v => { state.veh=v; state.car = v ? (CARS[v.fit]?v.fit:'none') : 'all'; save(); updateCarPill(); };

/* ---------- views ---------- */
function card(p){
  const b = p.badge ? `<span class="badge ${p.badge==='מבצע'?'sale':p.badge==='חדש'?'new':''}">${p.badge}</span>` : '';
  const m = k => `<bdi>${carShort(k)}</bdi>`; const fits = p.fit.length>2 ? `${m(p.fit[0])}, ${m(p.fit[1])} ועוד ${p.fit.length-2}` : p.fit.map(m).join(', ');
  return `<a class="card" href="${pUrl(p.id)}">
    <div class="shot">${b}${shot(p)}</div>
    <div class="body">
      <span class="brand">${p.brand}</span>
      <h3>${bd(p.name)}</h3>
      <span class="fitline">${p.universal?'אביזר אוניברסלי למתלים':p.kw?'לפי רכב, מק״ט מדויק':fits}</span>
      <div class="foot"><span>${priceTag(p)}${p.was?`<span class="was">${ils(p.was)}</span>`:''}</span>${p.hp?`<span class="gain ltr">+${p.hp} HP</span>`:''}</div>
      <span class="card-cta">לפרטים ולהזמנה</span>
    </div></a>`;
}

/* ---------- vehicle search (make -> model -> engine) ----------
   The full list (KW vehicle selector: ~190 makes, ~3,500 models, ~32,000 engines) lives in
   assets/vehicles.json and is fetched only when someone opens the search. Format:
   {makes:[[make,[[model,[[id,engine,fitKey?],...]],...]],...]}. fitKey links an engine to a
   CARS key in data.js, which is how products know they fit. No fitKey = import on demand. */
const POPULAR = ['VW','AUDI','SEAT','CUPRA','SKODA','BMW','MERCEDES-BENZ','PORSCHE','MINI','TOYOTA','HYUNDAI','KIA'];
let VEH = null, vehLoading = null;
function loadVehicles(){
  if (VEH) return Promise.resolve(VEH);
  if (!vehLoading) vehLoading = fetch('assets/vehicles.json').then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(d=>{ VEH=d.makes; return VEH; }).catch(e=>{ vehLoading=null; throw e; });
  return vehLoading;
}
const findMake = n => VEH && VEH.find(m=>m[0]===n);
const findModel = (mk, n) => { const m=findMake(mk); return m && m[1].find(x=>x[0]===n); };
const fitName = k => CARS[k] ? `${CARS[k].make} ${CARS[k].model} ${CARS[k].gen}` : '';
const vehShort = v => v ? v.model.replace(/\s*\d{2}\/\d{4}.*$/,'').replace(/\s*\(.*?\)\s*/g,' ').trim() : '';
const vehName = v => v ? `${v.make} ${v.model}, ${engLabel(v.engine)}` : '';
const vehTag = v => v ? `${v.make} ${vehShort(v)}` : '';
// A KW engine string: "2.0 TSI R 4motion (CD1) - 235kW - 1984ccm - 4 cyl. - All-Wheel Drive"
function engLabel(e){
  const kw = +((e.match(/(\d+)kW/)||[])[1]||0);
  const head = e.split(' - ')[0];
  return kw ? `${head} · ${Math.round(kw*1.36)} PS` : head;
}
// \u2066…\u2069 isolates Latin labels so RTL selects don't reorder "07/2019-" or "2.0 …"
const opt = (v, label, sel) => `<option value="${esc(v)}" ${sel?'selected':''}>\u2066${esc(label)}\u2069</option>`;
function makeOptions(sel){
  if (!VEH) return '<option value="">יצרן…</option>' + (sel?opt(sel,sel,true):'');
  const all = VEH.map(m=>m[0]), pop = POPULAR.filter(n=>all.includes(n));
  return '<option value="">יצרן…</option>' + `<optgroup label="נפוצים">${pop.map(n=>opt(n,n,n===sel)).join('')}</optgroup>`
    + `<optgroup label="כל היצרנים (${all.length})">${all.map(n=>opt(n,n,n===sel&&!pop.includes(n))).join('')}</optgroup>`;
}
function modelOptions(make, sel){
  const m = make && findMake(make);
  if (!m) return '<option value="">דגם…</option>' + (sel?opt(sel,sel,true):'');
  return '<option value="">דגם…</option>' + m[1].map(x=>opt(x[0],x[0],x[0]===sel)).join('');
}
function engineOptions(make, model, sel){
  const md = model && findModel(make, model);
  if (!md) return '<option value="">מנוע…</option>' + (sel&&state.veh?opt(sel,engLabel(state.veh.engine),true):'');
  if (md[1].length===1) sel = md[1][0][0]; // only one engine: pick it
  return '<option value="">מנוע…</option>' + md[1].map(c=>opt(c[0], engLabel(c[1]) + (c[2]?' ✓':''), c[0]===sel)).join('');
}
function finder(){
  const v = state.veh, mk = v?v.make:'', md = v?v.model:'';
  return `<form class="finder" id="finder" aria-label="חיפוש חלקים לפי רכב">
    <div class="label"><b>מה אתם נוהגים?</b><span>בחרו רכב ונציג רק חלקים שמתאימים לו</span></div>
    <div class="pick">
      <span class="cap" id="fCap">בחירת רכב <small class="f-count">מתוך רשימת הרכבים של KW</small></span>
      <div class="selects" role="group" aria-labelledby="fCap">
        <select id="fMake" aria-label="יצרן">${makeOptions(mk)}</select>
        <select id="fModel" aria-label="דגם" ${mk?'':'disabled'}>${modelOptions(mk, md)}</select>
        <select id="fEngine" aria-label="מנוע" ${md?'':'disabled'}>${engineOptions(mk, md, v?v.id:'')}</select>
        <button class="f-btn" type="submit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 4v16M12 4v16M19 4v16"/><circle cx="5" cy="9" r="2" fill="currentColor"/><circle cx="12" cy="15" r="2" fill="currentColor"/><circle cx="19" cy="8" r="2" fill="currentColor"/></svg>סינון</button>
      </div>
      <div class="acts">
        ${v?'<button class="f-clear" type="button" data-clearcar>ניקוי רכב</button>':''}
        <span class="f-err" id="fErr" role="alert" aria-live="polite"></span>
      </div>
    </div>
  </form>`;
}
// Fill the selects once the list arrives (keeps what the visitor already picked).
function hydrateFinder(){
  const mk=$('#fMake'); if (!mk || mk.dataset.ready) return Promise.resolve();
  $('#fErr').textContent = VEH ? '' : 'טוען את רשימת הרכבים…';
  return loadVehicles().then(()=>{
    const v=state.veh, a=$('#fMake'); if (!a) return;
    const m=a.value||'', md=$('#fModel').value||'', en=$('#fEngine').value||'';
    a.innerHTML=makeOptions(m); $('#fModel').innerHTML=modelOptions(m, md); $('#fEngine').innerHTML=engineOptions(m, md, en || (v?v.id:''));
    a.dataset.ready='1'; $('#fErr').textContent='';
  }).catch(()=>{ $('#fErr').textContent='לא הצלחנו לטעון את רשימת הרכבים. נסו לרענן את הדף.'; });
}
function pickVehicle(make, model, id){
  const md=findModel(make, model), c=md && md[1].find(x=>x[0]===id); if (!c) return null;
  return {id:c[0], make, model, engine:c[1], fit:c[2]||''};
}

function Home(){
  const tabs = {best:'רבי מכר', engine:'מנוע ותוכנה', chassis:'שלדה ובלמים'};
  return `
  <section class="hero hero-video on-dark" aria-label="פתיח">
    <!-- PLACEHOLDER VIDEO: hero-loop.mp4 + hero-poster.jpg are a temporary light-streak loop, not real footage.
         Replace both with real car footage from the shop (MP4 H.264, 1920x1080, 8-15 s loop, under ~6 MB, no audio)
         and keep the same file names, or update src/poster here. -->
    <video class="hv-media" src="assets/hero-loop.mp4" poster="assets/hero-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>
    <canvas id="smoke" aria-hidden="true"></canvas>
    <div class="hv-shade" aria-hidden="true"></div>
    <div class="hv-stripe" aria-hidden="true"></div>
    <div class="wrap hv-content">
      <span class="eyebrow hv-in" style="--d:.1s">ביצועים · שדרוגים · מאז 2002</span>
      <h1 class="display h1 hv-in" style="margin-top:20px;--d:.25s">הרכב שלך.<br><span class="red">רק חזק יותר.</span></h1>
      <p class="lead hv-in" style="--d:.4s">חלקי ביצועים מקוריים מהמותגים המובילים בעולם, עם התאמה מדויקת לרכב שלך ומשלוח עד הבית לכל הארץ.</p>
      <div class="hero-ctas hv-in" style="--d:.55s"><a class="btn btn-red" href="products.html">לקטלוג המוצרים <span class="arrow">←</span></a><a class="btn btn-ghost" href="#finder" data-go-finder>חיפוש לפי רכב</a></div>
      <a class="hv-promo hv-in" style="--d:.7s" href="category-suspension.html"><i class="dot" aria-hidden="true"></i><span>חדש: כל קטלוג המתלים של KW ו-ST, עם התאמה מדויקת לרכב שלכם</span></a>
    </div>
    <div class="hv-bar"><div class="wrap hv-bar-in">
      <div class="hero-meta">
        <div><b>2002</b><span>שנת הקמה</span></div>
        <div><b>7</b><span>מותגים בייצוג רשמי</span></div>
        <div><b>1–3</b><span>ימי עסקים למשלוח</span></div>
      </div>
      <a class="hv-scroll" href="#finder">גללו למטה<span class="hv-cue" aria-hidden="true"><i></i></span></a>
      <button class="hv-toggle" type="button" data-hero-toggle aria-label="השהיית הווידאו" aria-pressed="false">
        <svg class="i-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>
        <svg class="i-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>
      </button>
    </div></div>
  </section>
  <div class="finder-band"><div class="wrap">${finder()}</div></div>

  <section class="block wrap">
    <div class="promos">
      <a class="promo" href="product-apr-stage1.html"><span class="tag">חדש</span><div class="art"><svg viewBox="0 0 400 300">${ART.ecu()}</svg></div><h3>APR Stage 1<br>ל-Golf R Mk8</h3><p>עד 386 כ״ס לפי נתוני APR, בלי חלקי חומרה נוספים.</p></a>
      <a class="promo" href="category-suspension.html"><span class="tag">חדש</span><div class="art"><svg viewBox="0 0 400 300">${ART['coilover-st']()}</svg></div><h3>כל המתלים<br>של KW ו-ST</h3><p>בוחרים רכב ומקבלים מק״ט ומחיר מדויקים, לפי נתוני היצרן.</p></a>
      <a class="promo" href="contact.html"><span class="tag">ייבוא</span><div class="art"><svg viewBox="0 0 400 300">${ART.turbo()}</svg></div><h3>לא מצאתם<br>את החלק?</h3><p>מייבאים ישירות מהיצרן לפי דרישה, עד הבית.</p></a>
    </div>
  </section>

  <section class="wrap" style="padding-bottom:clamp(64px,8vw,112px)">
    <div class="sec-head"><div><span class="eyebrow">קנו לפי קטגוריה</span><h2 class="display h2">לפי מערכת ברכב</h2></div><a class="btn btn-ghost btn-sm" href="products.html">לכל המוצרים <span class="arrow">←</span></a></div>
    <div class="cats">${Object.entries(CATS).map(([k,c],i)=>`<a class="cat" href="${cUrl(k)}"><span class="cat-num" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${icon(c.icon)}<b>${c.name}</b><small><span>${nProd(P.filter(p=>p.cat===k).length)}</span><span class="go" aria-hidden="true">←</span></small></a>`).join('')}<a class="cat cat-all" href="products.html"><span class="cat-num" aria-hidden="true">${String(Object.keys(CATS).length+1).padStart(2,'0')}</span><b>כל הקטלוג</b><small><span>${P.length} מוצרים</span><span class="go" aria-hidden="true">←</span></small></a></div>
  </section>

  <section class="block story">
    <div class="wrap">
      <span class="eyebrow">ONE STOP SHOP לספורט מוטורי</span>
      <h2 class="display h2">נולדנו במסלול. בנויים לכביש.</h2>
      <p>מאז 2002 אנחנו מלווים נהגי מירוץ, חובבי מסלול ובעלי רכבי ספורט ויוקרה. אנחנו מייבאים ישירות מהיצרנים, מתאימים כל חלק לרכב ולתקציב, ושולחים עד הבית.</p>
    </div>
  </section>

  <div class="marquee" aria-label="המותגים שלנו"><div class="marquee-track">${Array(2).fill(['KW','ST SUSPENSIONS','REMUS','APR','PCP','OMP','HOOSIER'].map(b=>`<span>${b}<i> ·</i></span>`).join('')).join('')}</div></div>

  <section class="block wrap">
    <div class="sec-head"><div><span class="eyebrow">למה משדרגים</span><h2 class="display h2">סאונד, כוח ורוח מוטורספורט</h2></div></div>
    <div class="panels">
      <div class="panel p-sound on-dark"><div class="bgart"><svg viewBox="0 0 300 200" width="80%" aria-hidden="true">${Array.from({length:40},(_,i)=>{const h=10+Math.abs(Math.sin(i*.55)*Math.cos(i*.21))*150;return `<rect x="${i*7.5}" y="${100-h/2}" width="3.5" height="${h}" fill="${i%9===4?'#df1f26':'#f3f1ee'}" fill-opacity="${i%9===4?1:.55}"/>`}).join('')}</svg></div><span class="num">01</span><h3>סאונד</h3><p>מערכות פליטה עם שסתום אלקטרוני: שקטות בעיר, מלאות במסלול.</p></div>
      <div class="panel p-power on-dark"><div class="bgart"><span class="bignum">+66</span></div><span class="num">02</span><h3>ביצועים</h3><p>תוכנה, יניקה וטורבו שמוסיפים כוח מדיד, עם נתוני ביצועים של היצרן.</p></div>
      <div class="panel p-spirit on-dark"><div class="bgart"><img src="assets/helmet.png" alt="" width="108" height="108" style="width:52%;height:auto;filter:drop-shadow(0 0 60px rgba(223,31,38,.7))"></div><span class="num">03</span><h3>רוח מוטורספורט</h3><p>ציוד מירוצים, מתלים וצמיגי מסלול לנהגים שמתחרים באמת.</p></div>
    </div>
  </section>

  <section class="wrap" style="padding-bottom:clamp(64px,8vw,112px)">
    <div class="sec-head"><div><span class="eyebrow">הבחירות של הלקוחות</span><h2 class="display h2">מוצרים נבחרים</h2></div>
      <div class="tabs" role="tablist">${Object.entries(tabs).map(([k,v])=>`<button class="tab" role="tab" type="button" data-hometab="${k}" aria-selected="${state.homeTab===k}">${v}</button>`).join('')}</div></div>
    <div class="grid" id="homeGrid">${homeGrid()}</div>
    <div style="margin-top:28px;text-align:center"><a class="btn btn-ghost" href="products.html">לכל ${P.length} המוצרים</a></div>
  </section>

  <section class="block band on-dark">
    <div class="wrap dyno-wrap">
      <div>
        <span class="eyebrow">נתוני יצרן · APR</span>
        <h2 class="display h2" style="margin:12px 0 18px">הכוח בגרף, לפני שקונים.</h2>
        <p class="lead">לכל שדרוג מוצגים נתוני הכוח והמומנט של היצרן, כדי שתדעו מה מקבלים עוד לפני ההזמנה. הגרף מראה Golf R Mk8 לפני ואחרי APR Stage 1, לפי נתוני APR.</p>
        <div class="figures"><div><b>+66</b><span>כ״ס בשיא</span></div><div><b>+110</b><span>Nm מומנט</span></div><div><b>386</b><span>כ״ס אחרי שדרוג</span></div><div><b>530</b><span>Nm אחרי שדרוג</span></div></div>
        <div style="margin-top:28px"><a class="btn btn-red" href="product-apr-stage1.html">ל-APR Stage 1 <span class="arrow">←</span></a></div>
      </div>
      <div class="chart">${dynoChart('apr1')}</div>
    </div>
  </section>

  <section class="block wrap">
    <div class="sec-head"><div><span class="eyebrow">איך זה עובד</span><h2 class="display h2">מהייעוץ ועד הדלת</h2></div></div>
    <div class="steps">
      <div class="step"><span class="n">01</span><h3>ייעוץ</h3><p>מתאימים את החלק לרכב, לתקציב ולאופן השימוש: כביש, מסלול או שניהם.</p></div>
      <div class="step"><span class="n">02</span><h3>הזמנה</h3><p>מהמלאי שלנו, או בייבוא ישיר מהיצרן לפי דרישה.</p></div>
      <div class="step"><span class="n">03</span><h3>משלוח</h3><p>עד הבית לכל הארץ תוך 1–3 ימי עסקים, חינם בהזמנה מעל ₪500.</p></div>
      <div class="step"><span class="n">04</span><h3>התקנה</h3><p>במוסך שלכם, עם הוראות היצרן וליווי טכני שלנו בטלפון ובוואטסאפ.</p></div>
    </div>
  </section>
  ${newsHome()}`;
}
function homeGrid(){
  const sets = {best:P.filter(p=>p.badge), engine:P.filter(p=>['software','engine','exhaust','ignition'].includes(p.cat)), chassis:P.filter(p=>['suspension','brakes','drivetrain'].includes(p.cat))};
  return sets[state.homeTab].slice(0,4).map(card).join('');
}

/* ---------- KW suspension catalogue + results page (layout after the KW store) ----------
   Product families (KW V3, ST XA...) are normal P entries with a `kw` block: {pg, use, att, n}.
   Exact part numbers per car live in assets/kw/fit/<make>.json (built by scripts/kw/suspension_build.py),
   fetched only when a visitor has a vehicle of that make:
   {t:[strings], f:[family ids], s:[[sku, familyIdx, price, {att:stringIdx}]...], c:{carId:[index into s...]}} */
const KW_ATT = {line:'סדרה', low:'הנמכה ק׳/א׳ (מ״מ)', up:'הגבהה', lvl:'שינוי גובה ק׳/א׳', pos:'מיקום', damp:'כיוון שיכוך', mat:'חומר', appr:'תקינה', ver:'גרסה',
  edc:'רכב עם בולמים אלקטרוניים', dia:'קוטר בולם קדמי (מ״מ)', rear:'סוג סרן אחורי', ax:'עומס סרנים ק׳/א׳ (ק״ג)', yr:'שנות ייצור', set:'אופי', adj:'כיוון גובה ק׳/א׳', del:'תכולת הערכה', note:'הערה', cnote:'הערת התאמה', ref:'חשוב לדעת'};
const KW_CARD = ['line','low','up','lvl','pos','damp','mat'], KW_FILTERS = ['damp','line','mat','up','pos','appr','ver'];
const KW_KINDS = {
  coil:{name:'מתלי כיוונון', desc:'מתלי כיוונון (קויל-אובר) הם השדרוג המבוקש ביותר לשלדה: גובה הרכב מתכוונן לפי הטעם שלכם, ובחלק מהסדרות גם השיכוך, בריבאונד ובקומפרשן. יש כאן הכול, מסט נוח ליומיום ועד סט קלאבספורט עם תושבות עליונות לימי מסלול.'},
  spring:{name:'קפיצים ומתלים ספורטיביים', desc:'קפיצי הנמכה הם הכניסה הנכונה לעולם המתלים: הם עובדים עם הבולמים המקוריים, מנמיכים את הרכב ומחדדים את ההיגוי. קפיצים מתכווננים מוסיפים שליטה בגובה, ומתלה ספורטיבי מלא מגיע עם בולמים וקפיצים שכוילו יחד.'},
  hls:{name:'מערכות הרמה הידראוליות', desc:'מערכת HLS מרימה את הרכב בלחיצת כפתור תוך שניות. כך נהנים מהנמכה מלאה, ועדיין עוברים פסי האטה, רמפות וכניסות לחניון בלי לשפשף.'},
  shock:{name:'בולמי זעזועים', desc:'הבולם קובע איך הרכב מרגיש: הוא מרסן את תנועת הקפיץ, מצמיד את הגלגל לכביש ומשפר יציבות, היגוי ובלימה. מתאים להחלפת בולמים עייפים או לשדרוג לצד קפיצי הנמכה.'},
  spacer:{name:'ערכות הגבהה לקפיצים', desc:'ערכות הגבהה מפצות על עומס קבוע או גרירה ומחזירות לרכב מרווח גחון. הן יושבות על הקפיצים המקוריים, והנסיעה נשארת בטוחה ונוחה.'}};
const KW_TREE = [['low','הנמכה',[['coil',[160]],['spring',[162]],['hls',[293]],['shock',[163,391]]]], ['oe','תחליפי מקור',[['coil',[160]],['shock',[163,391]],['hls',[293]]]],
  ['lift','הגבהה',[['coil',[160,383]],['spacer',[161]]]], ['race','מירוצים',[['coil',[160]]]]];
const KW_INTRO = 'מחפשים מתלי כיוונון, קפיצי הנמכה, מתלה ספורטיבי, בולמי זעזועים או ערכת הגבהה? כאן נמצא כל היצע המתלים של KW ו-ST שמתאים בדיוק לרכב שלכם, לפי נתוני היצרן, עם מק״ט מדויק ומשלוח עד הבית.';
const KW_FIT = {};                       // make -> data | 'loading' | 'error'
const ks = {open:null, f:{}, more:null}; // open tree group, active filters {att:[values]}, open filter group
const makeSlug = m => m.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const isKw = p => !!(p && p.kw);
function loadKwFit(make){
  if (KW_FIT[make]) return;
  KW_FIT[make]='loading';
  fetch(`assets/kw/fit/${makeSlug(make)}.json`).then(r=>{ if (r.status===404) return {t:[],f:[],s:[],c:{}}; if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d=>{ KW_FIT[make]=d; }).catch(()=>{ KW_FIT[make]='error'; }).then(kwRedraw);
}
function kwRedraw(){
  if (PAGE==='products'||PAGE==='category') rerenderProducts();
  else if (PAGE==='product' && $('#buy') && isKw(byId($('#buy').dataset.id))) render();
}
// Exact part numbers for the visitor's vehicle: Map(family id -> [{sku, price, a:{att:text}}]); null while loading.
function kwForVeh(){
  if (!state.veh) return null;
  const d=KW_FIT[state.veh.make]; if (!d){ loadKwFit(state.veh.make); return null; } if (typeof d==='string') return null;
  const m=new Map();
  (d.c[state.veh.id]||[]).forEach(i=>{ const [sku,f,price,a]=d.s[i], id=d.f[f]; if (!byId(id)) return;
    const o={}; for (const k in a) o[k]=d.t[a[k]]; if (!m.has(id)) m.set(id,[]); m.get(id).push({sku,price,a:o}); });
  m.forEach(l=>l.sort((x,y)=>x.price-y.price));
  return m;
}
const kwUniq = l => [...new Set(l.filter(Boolean))];
// What tells part numbers of one family apart, as a readable label
function kwLabels(list){
  const keys=['edc','dia','rear','low','up','lvl','pos','ax','yr','damp','ver','set','appr','mat','cnote','note','del'].filter(k=>kwUniq(list.map(v=>v.a[k]||'—')).length>1);
  if (keys.length>1&&keys.includes('del')) keys.splice(keys.indexOf('del'),1);
  return list.map(v=>{ const l=keys.filter(k=>v.a[k]).map(k=>['cnote','note','del'].includes(k)?v.a[k]:`${KW_ATT[k]}: ${v.a[k]}`); return l.slice(0,3).join(' · ')||v.sku; });
}
const kwItem = (p, list) => { if (!isKw(p)) return {p, price:p.price, from:p.fromPrice, use:[], a:{}};
  if (!list) return {p, price:p.price, from:true, use:p.kw.use, a:p.kw.att};
  const a={}; Object.keys(KW_ATT).forEach(k=>{ const u=kwUniq(list.map(v=>v.a[k])); if (u.length) a[k]=u; });
  return {p, list, price:list[0].price, from:list[0].price!==list[list.length-1].price, use:kwUniq(list.flatMap(v=>(v.a.use||'').split('|'))), a}; };
const inGroup = (it, use, pgs) => isKw(it.p) && pgs.includes(it.p.kw.pg) && (!use || it.use.includes(use));
const curGroup = () => { const g=qs('g'); if (!g) return null; if (g==='all') return {all:true, name:'כל המתלים'}; if (g==='acc') return {acc:true, name:'אביזרים וחלפים למתלים'}; const [u,k]=g.split('.'), t=KW_TREE.find(x=>x[0]===u); if (!t) return null;
  if (!k) return {use:u, pgs:[160,161,162,163,293,294,361,383,384,391], name:t[1]}; const c=t[2].find(x=>x[0]===k); return c ? {use:u, pgs:c[1], key:k, name:KW_KINDS[k].name, parent:t[1]} : null; };
const vals = (it, k) => k==='brand' ? [it.p.brand] : (it.a[k]||[]);

function kwTree(items, g){
  const plus = open => `<span class="kt-pm" aria-hidden="true">${open?'−':'+'}</span>`, chev='<span class="kt-ch" aria-hidden="true"></span>';
  const count = (u,pgs)=>items.filter(it=>inGroup(it,u,pgs)).length;
  const first = (KW_TREE.find(([u,,subs])=>subs.some(s=>count(u,s[1])))||[])[0];
  const open = ks.open===null ? (g&&g.use)||first : ks.open;
  return `<div class="kt">${KW_TREE.map(([u,n,subs])=>{ const rows=subs.map(([k,pgs])=>[k,count(u,pgs)]).sort((a,b)=>!a[1]-!b[1]), any=rows.some(r=>r[1]); if (!any) return `<div class="kt-g off"><span class="kt-h">${n}</span></div>`;
    return `<div class="kt-g"><button class="kt-h" type="button" data-ktopen="${u}" aria-expanded="${open===u}">${n}${plus(open===u)}</button>
      ${open===u?`<ul>${rows.filter(r=>r[1]).map(([k,c])=>`<li><a href="?g=${u}.${k}" data-kg="${u}.${k}" ${g&&g.use===u&&g.key===k?'aria-current="true"':''}><span>${KW_KINDS[k].name} <small>${c}</small></span>${chev}</a></li>`).join('')}
        <li><a href="?g=${u}" data-kg="${u}" ${g&&g.use===u&&!g.key?'aria-current="true"':''}><span>הצגת הכול</span>${chev}</a></li>
        ${rows.filter(r=>!r[1]).map(([k])=>`<li class="off"><span>${KW_KINDS[k].name}</span></li>`).join('')}</ul>`:''}</div>`; }).join('')}
    <div class="kt-g"><a class="kt-h" href="?g=all" data-kg="all" ${g&&g.all?'aria-current="true"':''}>כל המתלים${chev}</a></div>
    <div class="kt-g"><a class="kt-h kt-acc" href="?g=acc" data-kg="acc" ${g&&g.acc?'aria-current="true"':''}>אביזרים וחלפים למתלים${chev}</a></div></div>`;
}
function kcard(it){
  const p=it.p, rows=KW_CARD.filter(k=>it.a[k]&&it.a[k].length).slice(0,4);
  const b = p.badge ? `<span class="badge ${p.badge==='מבצע'?'sale':p.badge==='חדש'?'new':''}">${p.badge}</span>` : '';
  return `<a class="kcard" href="${pUrl(p.id)}">
    <div class="shot">${b}${shot(p)}</div>
    <small class="sim">${isKw(p)?'(תמונה להמחשה)':''}</small>
    <h3>${bd(p.name)}</h3>
    ${rows.length?`<dl>${rows.map(k=>{ const v=it.a[k].length>2?`${it.a[k].length} אפשרויות`:it.a[k].join(' / '); return `<div><dt>${KW_ATT[k]}:</dt><dd title="${esc(v)}">${bd(esc(v))}</dd></div>`; }).join('')}</dl>`:`<p class="kshort">${bd(p.short||'')}</p>`}
    <div class="kprice">${it.from?'<small class="from">החל מ-</small>':''}<span class="price">${ils(it.price)}</span><small>כולל מע״מ</small></div>
    <span class="card-cta">למוצר</span></a>`;
}

function Products(){
  const veh=state.veh, fit=kwForVeh(), st=veh?KW_FIT[veh.make]:null, loading=veh&&st==='loading', failed=veh&&st==='error';
  const inCat = p => state.cat==='all'||p.cat===state.cat;
  let g = (state.cat==='all'||state.cat==='suspension') ? curGroup() : null;
  // everything that fits: exact KW part numbers first, then our other parts by fit key, then universal accessories
  const kwAll = veh ? (fit ? [...fit].map(([id,l])=>kwItem(byId(id),l)) : []) : P.filter(isKw).map(p=>kwItem(p));
  const other = P.filter(p=>!isKw(p)&&inCat(p));
  let rest = (state.car==='all' ? other : [...other.filter(p=>p.fit.includes(state.car)), ...other.filter(p=>p.universal)]).map(p=>kwItem(p));
  const susp = state.cat==='all'||state.cat==='suspension';
  let base = g&&g.acc ? rest.filter(it=>it.p.universal) : g ? kwAll.filter(it=>g.all||inGroup(it,g.use,g.pgs)) : [...(susp?kwAll:[]), ...rest];
  const fallback = veh && !loading && !failed && !g && !(susp&&kwAll.length) && !other.some(p=>p.fit.includes(state.car));
  if (fallback) base = other.map(p=>kwItem(p));
  const facets = ['brand',...KW_FILTERS].map(k=>[k, kwUniq(base.flatMap(it=>vals(it,k))).sort((a,b)=>a.localeCompare(b,'he',{numeric:true}))]).filter(([k,v])=>v.length>1||(ks.f[k]||[]).length);
  let list = base.filter(it=>Object.entries(ks.f).every(([k,v])=>!v.length||vals(it,k).some(x=>v.includes(x))));
  if (state.sort==='low') list=[...list].sort((a,b)=>a.price-b.price);
  if (state.sort==='high') list=[...list].sort((a,b)=>b.price-a.price);
  if (state.sort==='hp') list=[...list].sort((a,b)=>(b.p.hp||0)-(a.p.hp||0));
  const catName = state.cat==='all' ? 'כל המוצרים' : CATS[state.cat].name, title = g ? g.name : catName;
  const overview = veh && susp && !g;                 // the "suspension technology" panel
  const nf = Object.values(ks.f).reduce((s,v)=>s+v.length,0);
  const home = state.cat==='all'?'products.html':cUrl(state.cat);
  return `
  <div class="finder-band catalog-finder"><div class="wrap">${finder()}</div></div>
  <div class="wrap kres">
    <div class="kbar"><nav class="crumbs" aria-label="פירורי לחם"><a href="index.html">ראשי</a>${veh?`<span>/</span><bdi>${esc(vehTag(veh))}</bdi>`:''}<span>/</span>${g?`<a href="${home}" data-kg="">${veh?'סקירת מוצרים':catName}</a>${g.parent?`<span>/</span><a href="?g=${g.use}" data-kg="${g.use}">${g.parent}</a>`:''}<span>/</span><span>${title}</span>`:`<span>${veh?'סקירת מוצרים':title}</span>`}</nav>
      <button class="kfilter ${overview?'':'mob'}" type="button" data-kfilter aria-expanded="${!!ks.side}"><span aria-hidden="true">${ks.side?'−':'+'}</span>סינון${nf?` (${nf})`:''}</button></div>
    ${veh?`<div class="kveh"><span>הרכב שלכם: <b><bdi>${esc(vehName(veh))}</bdi></b></span></div>`:''}
    ${overview?`<section class="kover" aria-label="מתלים">
      <img src="assets/kw/suspension.png" alt="" width="348" height="348">
      <div class="kover-t"><h1>מתלים</h1><p>${bd(KW_INTRO)}</p></div>
      ${loading?'<p class="kload" role="status">בודקים התאמה לרכב שלכם…</p>':failed?'<p class="kload">לא הצלחנו לטעון את נתוני ההתאמה. נסו לרענן את הדף.</p>':kwAll.length?kwTree(kwAll,g):`<p class="kload">ב-KW אין כרגע מתלים לרכב הזה. שלחו לנו פנייה ונבדוק ייבוא לפי דרישה: <span class="mono ltr">03-6884836</span></p>`}
    </section>`:''}
    <div class="kgrid">
      <aside class="kside ${ks.side?'open':''}" aria-label="קטגוריות וסינון">
        ${susp&&!overview?`<h2>מתלים</h2>${loading?'<p class="kload">טוען…</p>':kwTree(kwAll,g)}`:''}
        ${facets.length?`<h4>מסננים נוספים</h4><div class="kt">${facets.map(([k,v])=>{ const on=ks.f[k]||[], open=ks.more===k||(on.length&&ks.more===null);
          return `<div class="kt-g"><button class="kt-h" type="button" data-kfopen="${k}" aria-expanded="${!!open}">${k==='brand'?'מותג':KW_ATT[k]}<span class="kt-pm" aria-hidden="true">${open?'−':'+'}</span></button>
          ${open?`<div class="kopts">${v.map(x=>`<label><input type="checkbox" data-kf="${k}" value="${esc(x)}" ${on.includes(x)?'checked':''}><span>${bd(esc(x))}</span><small>${base.filter(it=>vals(it,k).includes(x)).length}</small></label>`).join('')}</div>`:''}</div>`; }).join('')}</div>
          ${nf?'<button class="link-arrow kclear" type="button" data-kfclear>ניקוי מסננים</button>':''}`:''}
        <h4>קטגוריות</h4><div class="kt kcats"><div class="kt-g"><a class="kt-h" href="products.html" ${state.cat==='all'&&!g?'aria-current="true"':''}>כל המוצרים</a></div>${Object.entries(CATS).map(([k,c])=>`<div class="kt-g"><a class="kt-h" href="${cUrl(k)}" ${state.cat===k&&!g?'aria-current="true"':''}>${c.name}</a></div>`).join('')}</div>
      </aside>
      <div class="kmain" id="kmain">
        <${overview?'h2':'h1'} class="kh">${overview?`כל המוצרים ל-<bdi>${esc(vehTag(veh))}</bdi>`:title}</${overview?'h2':'h1'}>
        ${g&&g.key?`<p class="kdesc">${KW_KINDS[g.key].desc}</p>`:overview?'':`<p class="kdesc">${g&&g.acc?'מפתחות כיוון, צלחות קפיץ, גומיות ותושבות: חלקי מקור למתלי KW, ST ו-AP.':g?bd(KW_INTRO):'חלקי ביצועים מקוריים עם התאמה מדויקת לרכב ומשלוח עד הבית. בחרו רכב למעלה, ונציג רק את מה שמתאים לו.'}</p>`}
        <div class="ktool"><span class="muted">${loading?'טוען…':list.length===1?'<b class="count">מוצר אחד</b>':`<b class="count">${list.length}</b> מוצרים`}</span>
          <label>מיון לפי <select class="sel" id="kSort">${[['rec','מומלץ'],['low','מחיר: מהנמוך לגבוה'],['high','מחיר: מהגבוה לנמוך'],...(susp?[]:[['hp','תוספת כוח']])].map(([k,v])=>`<option value="${k}" ${state.sort===k?'selected':''}>${v}</option>`).join('')}</select></label></div>
        ${fallback&&list.length ? `<div class="ondemand-note"><b class="ondemand-h">ייבוא לפי דרישה</b>עדיין אין באתר חלקים שהותאמו במיוחד ל-<bdi>${esc(vehName(veh))}</bdi>. אנחנו מייבאים ישירות מ-KW, ST, REMUS, APR ועוד, ורוב החלקים כאן זמינים גם לרכב שלכם. שלחו פנייה או התקשרו: <span class="mono ltr">03-6884836</span></div>` : ''}
        ${list.length ? `<div class="kcards">${list.map(kcard).join('')}</div>` : loading ? '' : `<div class="empty">אין מוצרים שתואמים לסינון הזה. <button class="btn btn-ghost" type="button" data-kfclear style="margin-top:16px">ניקוי מסננים</button></div>`}
      </div>
    </div>
  </div>`;
}
function kwGo(gv){ ks.f={}; ks.more=null; ks.open=null; ks.side=false; const u=new URL(location.href); gv?u.searchParams.set('g',gv):u.searchParams.delete('g'); history.pushState(null,'',u); app.innerHTML=Products(); window.scrollTo({top:Math.max(0,$('.kres').offsetTop-90)}); }
window.addEventListener('popstate', ()=>{ if (PAGE==='products'||PAGE==='category'){ ks.f={}; ks.open=null; rerenderProducts(); } });

// Buy-box part of a KW family page: pick the exact part number for the visitor's car
function kwPick(p){
  const veh=state.veh, fit=kwForVeh(), st=veh&&KW_FIT[veh.make];
  if (!veh) return `<div class="kneed"><b>בחרו רכב כדי לקבל מק״ט ומחיר מדויקים</b><span>${p.kw.n===1?'מק״ט אחד':`${p.kw.n.toLocaleString('en-US')} מק״טים`} בסדרה הזו, כל אחד לרכב מסוים.</span></div>`;
  if (st==='loading') return '<div class="kneed" role="status">בודקים התאמה לרכב שלכם…</div>';
  if (st==='error') return '<div class="kneed">לא הצלחנו לטעון את נתוני ההתאמה. נסו לרענן את הדף.</div>';
  const l=fit&&fit.get(p.id); if (!l) return `<div class="kneed"><b>הסדרה הזו לא זמינה ל-<bdi>${esc(vehTag(veh))}</bdi></b><a class="link-arrow" href="products.html">מה כן מתאים לרכב שלכם</a></div>`;
  const lab=kwLabels(l);
  return `<div class="field"><label for="kwSel">${l.length>1?'בחרו גרסה':'מק״ט'} ל-<bdi>${esc(vehName(veh))}</bdi></label>
    <select class="sel" id="kwSel">${l.length>1?`<option value="">בחרו גרסה (${l.length})</option>`:''}${l.map((v,i)=>`<option value="${esc(v.sku)}">${l.length>1?esc(lab[i])+' · ':''}\u2066${esc(v.sku)}\u2069 · ${ils(v.price)}</option>`).join('')}</select>
    <div class="err" id="varErr" role="alert"></div><div id="kwSpec">${l.length===1?kwSpec(l[0]):''}</div></div>`;
}
const kwSpec = v => `<table class="spec kspec"><tbody><tr><th>מק״ט</th><td class="mono"><bdi>${esc(v.sku)}</bdi></td></tr>${Object.keys(KW_ATT).filter(k=>v.a[k]&&k!=='line'&&k!=='ver').map(k=>`<tr><th>${KW_ATT[k]}</th><td>${esc(v.a[k]).split('\n').map(t=>/[א-ת]/.test(t)?bd(t):`<bdi>${t}</bdi>`).join('<br>')}</td></tr>`).join('')}</tbody></table>`;
const kwSelected = () => { const s=$('#kwSel'), l=s&&(kwForVeh()||new Map()).get($('#buy').dataset.id); return l&&l.find(v=>v.sku===s.value); };

function ProductPage(p){
  const fitNow = isKw(p) && kwForVeh();
  const related = P.filter(x=>x.id!==p.id && (isKw(p) ? isKw(x)&&(fitNow?fitNow.has(x.id):x.kw.pg===p.kw.pg) : x.cat===p.cat || x.fit.some(f=>p.fit.includes(f)))).slice(0,4);
  const preset = p.fit.includes(state.car) ? state.car : '';
  return `
  <div class="wrap">
    <nav class="crumbs" aria-label="פירורי לחם" style="padding-top:28px"><a href="index.html">ראשי</a><span>/</span><a href="products.html">מוצרים</a><span>/</span><a href="${cUrl(p.cat)}">${CATS[p.cat]?CATS[p.cat].name:''}</a><span>/</span><span>${bd(p.name)}</span></nav>
    <div class="pp">
      <div class="gallery">
        <div class="main" id="mainShot">${shot(p)}</div>${isKw(p)?'<small class="muted">התמונות להמחשה. המראה המדויק משתנה לפי הרכב.</small>':''}
        ${p.img ? (p.img.length>1 ? `<div class="thumbs">${p.img.map((src,i)=>`<button type="button" data-img="${i}" aria-pressed="${i===0}" aria-label="תמונה ${i+1}">${photo(src)}</button>`).join('')}</div>` : '') : `<div class="thumbs">
          <button type="button" data-shot="" aria-pressed="true" aria-label="תמונה ראשית">${art(p.art)}</button>
          <button type="button" data-shot="v-glow" aria-pressed="false" aria-label="תאורה חמה">${art(p.art,'v-glow')}</button>
          <button type="button" data-shot="v-detail" aria-pressed="false" aria-label="תקריב">${art(p.art,'v-detail')}</button>
        </div>`}
      </div>
      <div class="info">
        <div class="brandrow"><span class="b">${p.brand}</span>${p.sku?`<span class="sku ltr">${p.sku}</span>`:''}${p.badge?`<span class="badge ${p.badge==='מבצע'?'sale':p.badge==='חדש'?'new':''}">${p.badge}</span>`:''}</div>
        <h1>${bd(p.name)}</h1>
        <p class="model">${p.model}</p>
        ${p.hp?`<div class="gains"><div><b>+${p.hp}</b><span>כ״ס</span></div><div><b>+${p.nm}</b><span>Nm מומנט</span></div></div>`:''}
        <p style="margin:0 0 22px;color:var(--ink-2)">${p.short}</p>
        ${isKw(p)&&!state.veh?`<div class="kfind">${finder()}</div>`:''}
        <form class="buybox" id="buy" data-id="${p.id}">
          <div><span id="ppPrice">${priceTag(p)}</span>${p.was?`<span class="was">${ils(p.was)}</span>`:''} <span class="vat">כולל מע״מ</span></div>
          <span class="stock ${p.stock?'':'order'}">${p.stock?'במלאי, נשלח תוך 1–3 ימי עסקים':isKw(p)?'בהזמנה מיוחדת מ-KW, זמן האספקה יאושר לפי המק״ט':'בהזמנה מיוחדת, אספקה תוך 10–14 ימי עסקים'}</span>
          ${isKw(p) ? kwPick(p) : p.universal ? (p.variants ? `<div class="field"><label for="varSel">גרסה</label>
            <select class="sel" id="varSel"><option value="">בחרו גרסה (${p.variants.length})</option>${p.variants.map(v=>`<option value="${v.sku}">${esc(v.label)} · ${ils(v.price)}</option>`).join('')}</select>
            <div class="err" id="varErr" role="alert"></div></div>` : '') : `<div class="field"><label for="fitSel">התאמה לרכב</label>
            <select class="sel" id="fitSel"><option value="">בחרו את הרכב שלכם</option>${p.fit.map(k=>`<option value="${k}" ${preset===k?'selected':''}>${carName(k)}</option>`).join('')}</select>
            <div class="err" id="fitErr" role="alert"></div></div>`}
          <div class="buy-row">
            <div class="field"><label for="qtyIn">כמות</label><div class="qty"><button type="button" data-q="-1" aria-label="הפחתה">−</button><input id="qtyIn" value="1" inputmode="numeric" aria-label="כמות"><button type="button" data-q="1" aria-label="הוספה">+</button></div></div>
            <div class="buy-btns">
              <button class="btn btn-red" type="submit">הוספה לסל</button>
              <button class="btn btn-ghost" type="button" data-lead>לפרטים והזמנה</button>
            </div>
          </div>
        </form>
        <ul class="facts"><li>אחריות: ${p.warranty}</li><li>זמן התקנה משוער במוסך: ${p.install}</li><li>משלוח עד הבית לכל הארץ, חינם בהזמנה מעל ₪500</li></ul>
      </div>
    </div>

    <div class="ptabs" role="tablist">
      <button type="button" role="tab" data-ptab="d" aria-selected="true">תיאור</button>
      <button type="button" role="tab" data-ptab="s" aria-selected="false">מפרט טכני</button>
      <button type="button" role="tab" data-ptab="f" aria-selected="false">התאמה לרכבים</button>
    </div>
    <div class="ppanel" data-panel="d">
      <div>${p.desc.map(t=>`<p>${t}</p>`).join('')}${p.dyno?`<div class="chart" style="margin-top:24px">${dynoChart(p.dyno)}</div>`:''}</div>
      <div><h3 class="display h3" style="margin-bottom:14px">מה מקבלים</h3><ul class="facts" style="margin:0">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul></div>
    </div>
    <div class="ppanel" data-panel="s" hidden>
      <table class="spec"><tbody><tr><th>מק״ט</th><td class="${p.kw?"":"mono ltr"}">${p.kw?`${p.kw.n} מק״טים, לפי רכב`:p.variants?`${p.variants.length} מק״טים, לפי גרסה`:p.sku}</td></tr><tr><th>מותג</th><td>${p.brand}</td></tr>${p.specs.map(([k,v])=>`<tr><th>${k}</th><td>${bd(v)}</td></tr>`).join('')}</tbody></table>${p.variants?`<table class="spec vars"><thead><tr><th>מק״ט</th><th>גרסה</th><th>מחיר</th></tr></thead><tbody>${p.variants.map(v=>`<tr><td class="mono ltr">${v.sku}</td><td>${bd(v.label)}</td><td class="mono">${ils(v.price)}</td></tr>`).join('')}</tbody></table>`:'<div></div>'}
    </div>
    <div class="ppanel" data-panel="f" hidden>
      ${p.kw?`<p>הסדרה מתאימה ל-${p.kw.cars.toLocaleString('en-US')} גרסאות רכב ברשימה של KW. בחרו רכב, והעמוד יציג את המק״ט, המחיר ונתוני ההנמכה המדויקים שלו.</p>${p.kw.makes?`<p class="ltr" style="text-align:start">${p.kw.makes.join(' · ')}</p>`:''}`:p.universal?`<p>אביזר אוניברסלי: הוא לא נבחר לפי דגם הרכב אלא לפי סוג המתלים שמותקנים אצלכם. שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונוודא שהגרסה מתאימה לפני ההזמנה.</p>`:`<ul class="fitlist">${p.fit.map(k=>`<li>${carName(k)}<span>✓ מתאים</span></li>`).join('')}</ul>`}
      <p class="muted">לא מוצאים את הרכב שלכם? חלקים רבים זמינים בייבוא לפי דרישה. התקשרו אלינו: <span class="mono ltr">03-6884836</span></p>
    </div>

    <section style="padding-block:48px 24px;border-top:1px solid var(--line);margin-top:24px">
      <div class="sec-head"><h2 class="display h3">מוצרים שמשתלבים</h2><a class="link-arrow" href="products.html">לכל המוצרים</a></div>
      <div class="grid">${related.map(card).join('')}</div>
    </section>
  </div>`;
}

function About(){
  const brands = [['KW','מתלים ספורטיביים ומתלי כיוונון'],['ST SUSPENSIONS','מתלים ספורטיביים'],['REMUS','מערכות פליטה'],['APR','ניהול מנוע משודרג ומוצרי ביצועים'],['PCP','Power Code Performance: ניהול מנוע, קיטים וחלקים'],['OMP','ציוד מירוצים ובטיחות'],['HOOSIER','צמיגי מירוץ']];
  return `
  <div class="page-head"><div class="wrap">
    <nav class="crumbs"><a href="index.html">ראשי</a><span>/</span><span>אודות</span></nav>
    <span class="eyebrow">ONE STOP SHOP לספורט מוטורי</span>
    <h1 class="display h1" style="margin-top:14px">פיטסטופ.<br><span class="red">מאז 2002.</span></h1>
  </div></div>
  <section class="block wrap">
    <div class="two">
      <div><h2 class="display h2">יבואן, חנות ושותף לדרך</h2></div>
      <div class="prose">
        <p>פיטסטופ מוכרת חלקי ביצועים וספורט מוטורי מאז 2002, והיום כחנות אונליין עם משלוח לכל הארץ. אנחנו משרתים נהגי מירוצים, חובבי ספורט מוטורי ובעלי רכבי ספורט ויוקרה, ומלווים כל לקוח מהבחירה בחלק ועד שהוא מותקן ברכב.</p>
        <p>אנחנו נציגים רשמיים בישראל של מותגים מובילים בעולם, ומייבאים חלקי ספורט מוטורי גם לפי דרישה. מעבר למכירה, אנחנו מייעצים בבחירת החלקים ומלווים את ההתקנה במוסך שלכם בהדרכה טכנית.</p>
        <p>כל מוצר באתר מגיע עם התאמה לרכב, נתוני ביצועים של היצרן והערכת זמן התקנה, כדי שתדעו בדיוק מה אתם מזמינים.</p>
      </div>
    </div>
    <div class="stats">
      <div><b>2002</b><span>שנת הקמה</span></div>
      <div><b>7</b><span>מותגים בייצוג רשמי</span></div>
      <div><b>1–3</b><span>ימי עסקים למשלוח</span></div>
      <div><b>כל הארץ</b><span>משלוח עד הבית</span></div>
    </div>
  </section>
  <section class="wrap" style="padding-bottom:clamp(64px,8vw,112px)">
    <div class="sec-head"><div><span class="eyebrow">ייצוג רשמי בישראל</span><h2 class="display h2">המותגים שלנו</h2></div></div>
    <div class="brandlist">${brands.map(([b,d])=>`<div><b>${b}</b><span>${d}</span></div>`).join('')}</div>
  </section>
  <section class="block sunk">
    <div class="wrap two">
      <div><span class="eyebrow">השירותים</span><h2 class="display h2" style="margin-top:12px">מה אנחנו עושים</h2></div>
      <ul class="svc">
        <li><b>01</b><span>מכירת מוצרים לשדרוג ביצועים: יניקה, אינטרקולרים, סלילי הצתה, מתלים ופליטה</span></li>
        <li><b>02</b><span>ציוד בטיחות וחלקים תקניים למירוצים</span></li>
        <li><b>03</b><span>ייבוא חלקי ספורט מוטורי לפי דרישה</span></li>
        <li><b>04</b><span>ייעוץ בבחירת חלקים והדרכה טכנית להתקנה, לתחזוקה ולשימוש נכון</span></li>
        <li><b>05</b><span>משלוח עד הבית לכל הארץ</span></li>
        <li><b>06</b><span>ליווי לנהגי מקצוע ולחובבי רכב, כולל סטייל, סאונד ועיצוב</span></li>
      </ul>
    </div>
  </section>
  <section class="block wrap">
    <div class="sec-head"><div><span class="eyebrow">הערכים שלנו</span><h2 class="display h2">איך אנחנו עובדים</h2></div></div>
    <div class="values">
      <div class="value"><h3>איכות</h3><p>השקעה במחקר ופיתוח לצד שירות הוגן. אנחנו עובדים רק עם מותגים שעומדים מאחורי המוצר שלהם.</p></div>
      <div class="value"><h3>מצוינות</h3><p>התאמת הציוד לתקציב ולצרכים של כל לקוח, עם ליווי עד שהחלק מותקן ועובד.</p></div>
      <div class="value"><h3>חדשנות</h3><p>חנות אונליין עם חיפוש חלקים לפי רכב, נתוני יצרן לכל מוצר וייעוץ בוואטסאפ.</p></div>
    </div>
  </section>
  <section class="wrap" style="padding-bottom:clamp(64px,8vw,112px)">
    <div class="sec-head"><div><span class="eyebrow">מודל העסק</span><h2 class="display h2">ארבעה מנועי הכנסה, לקוח אחד</h2></div></div>
    <div class="steps">
      <div class="step"><span class="n">01</span><h3>ייבוא ומכירה</h3><p>ייבוא ישיר מהיצרנים ומכירה באתר, עם חיפוש חלקים לפי רכב.</p></div>
      <div class="step"><span class="n">02</span><h3>משלוח לכל הארץ</h3><p>מהמלאי עד הבית תוך 1–3 ימי עסקים, בלי צורך להגיע אלינו.</p></div>
      <div class="step"><span class="n">03</span><h3>ייעוץ טכני</h3><p>ליווי בבחירה ובהתקנה, בטלפון ובוואטסאפ, שמביא לקוחות חוזרים.</p></div>
      <div class="step"><span class="n">04</span><h3>מועדון לקוחות</h3><p>עדכונים על מלאי חדש ומבצעים, וייבוא לפי דרישה לחלקים שאינם במלאי.</p></div>
    </div>
  </section>`;
}


function Contact(){
  return `
  <div class="page-head"><div class="wrap">
    <nav class="crumbs"><a href="index.html">ראשי</a><span>/</span><span>צור קשר</span></nav>
    <h1 class="display h1">דברו איתנו</h1>
    <p class="lead" style="margin-top:12px">שאלה על התאמה לרכב, הצעת מחיר או ייבוא לפי דרישה. השאירו פרטים ונחזור אליכם.</p>
  </div></div>
  <section class="block wrap two">
    <form class="form" id="contactForm" novalidate>
      <div><label class="muted" for="cName">שם מלא</label><input id="cName" required autocomplete="name"></div>
      <div><label class="muted" for="cPhone">טלפון</label><input id="cPhone" required inputmode="tel" autocomplete="tel"></div>
      <div><label class="muted" for="cCar">רכב</label><select id="cCar"><option value="">לא נבחר</option>${state.veh?`<option selected>${esc(vehName(state.veh))}</option>`:''}${Object.keys(CARS).map(k=>`<option>${carName(k)}</option>`).join('')}<option>רכב אחר</option></select></div>
      <div><label class="muted" for="cTopic">נושא</label><select id="cTopic"><option>הצעת מחיר למוצר</option><option>ייעוץ להתקנה</option><option>מעקב משלוח</option><option>ייבוא לפי דרישה</option><option>אחר</option></select></div>
      <div class="full"><label class="muted" for="cMsg">הודעה</label><textarea id="cMsg" rows="5"></textarea></div>
      <div class="full"><div class="err" id="cErr" role="alert"></div><button class="btn btn-red" type="submit">שליחת פנייה</button></div>
      <div class="full" id="cDone" role="status"></div>
    </form>
    <div class="contact-card">
      <div><b>טלפון</b><a href="tel:036884836" class="mono ltr">03-6884836</a></div>
      <div><b>פייסבוק</b><a href="https://www.facebook.com/PitStopMotorsport" class="ltr">PitStopMotorsport</a></div>
      <div><b>אתר</b><span class="ltr">pitstop.co.il</span></div>
    </div>
  </section>`;
}

/* ---------- smoke canvas ---------- */
let smokeRAF = 0;
function startSmoke(){
  cancelAnimationFrame(smokeRAF);
  const c = $('#smoke'); if (!c) return;
  const ctx = c.getContext && c.getContext('2d'); if (!ctx) return; const dpr = Math.min(2, window.devicePixelRatio||1);
  const size = () => { c.width = c.offsetWidth*dpr; c.height = c.offsetHeight*dpr; };
  size();
  const N=26, parts=[];
  const spawn = (init) => ({x: c.width*(0.15+Math.random()*0.55), y: init ? Math.random()*c.height : c.height*(0.7+Math.random()*0.4), r:(80+Math.random()*180)*dpr, vx:(Math.random()-.6)*.25*dpr, vy:-(.15+Math.random()*.35)*dpr, a:.03+Math.random()*.05, red:Math.random()<.45});
  for (let i=0;i<N;i++) parts.push(spawn(true));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = () => {
    if (!document.body.contains(c)) return;
    if (c.width !== c.offsetWidth*dpr) size();
    ctx.clearRect(0,0,c.width,c.height);
    for (const p of parts){
      const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
      const col = p.red ? '223,31,38' : '200,196,206';
      g.addColorStop(0,`rgba(${col},${p.a})`); g.addColorStop(1,`rgba(${col},0)`);
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      if (!still){ p.x+=p.vx; p.y+=p.vy; p.r+=.12*dpr; if (p.y+p.r<0) Object.assign(p, spawn(false)); }
    }
    if (!still) smokeRAF = requestAnimationFrame(draw);
  };
  draw();
}

/* ---------- hero video ---------- */
function startHeroVideo(){
  const hero = $('.hero-video'); if (!hero) return;
  if (/jsdom/i.test(navigator.userAgent)) return; // build-time pre-render: no media playback
  const v = $('.hv-media', hero), btn = $('[data-hero-toggle]', hero); if (!v) return;
  const setPaused = p => { hero.classList.toggle('is-paused', p); if (btn){ btn.setAttribute('aria-pressed', String(p)); btn.setAttribute('aria-label', p ? 'הפעלת הווידאו' : 'השהיית הווידאו'); } };
  const play = () => { try { const pr = v.play(); if (pr && pr.catch) pr.catch(()=>setPaused(true)); } catch(e){} };
  const halt = () => { try { v.pause(); } catch(e){} };
  v.muted = true; v.defaultMuted = true; v.playsInline = true; // iOS autoplay needs muted set as a property
  let userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (userPaused){ halt(); setPaused(true); } else play();
  if (btn) btn.addEventListener('click', ()=>{ userPaused = !userPaused; setPaused(userPaused); userPaused ? halt() : play(); });
  // save battery: stop the loop while the hero is scrolled out of view
  if ('IntersectionObserver' in window) new IntersectionObserver(([e])=>{ if (!userPaused) e.isIntersecting ? play() : halt(); }, {threshold:.1}).observe(hero);
}

/* ---------- checkout (fake payment, test mode) ----------
   No real charge: the card is checked locally (Luhn + expiry) and a test card decides the result.
   The order is saved through Store.placeOrder with status 'pending' for the admin to approve. */
const TEST_CARDS = {ok:'4242 4242 4242 4242', declined:'4000 0000 0000 0002'};
const SHIP_FEE = 49;
const co = {delivery:'ship', done:null};
const cartLines = () => cart.map(i=>{ const p=byId(i.id); const v=cartVar(i), base=v?v.price:p.price; const unit=base+(i.install?p.installPrice:0);
  return {id:p.id, name:p.name, brand:p.brand, sku:(v?v.sku:p.sku)||'', variant:v?v.label:'', car:i.car, carLabel:CARS[i.car]?carName(i.car):(v?v.label:''), qty:i.qty, price:base, install:!!i.install, installPrice:i.install?p.installPrice:0, line:unit*i.qty}; });
const cartTotals = () => { const subtotal=cartLines().reduce((s,l)=>s+l.line,0); const shipping = co.delivery==='ship' && subtotal<500 ? SHIP_FEE : 0; return {subtotal, shipping, total:subtotal+shipping}; };
const digits = s => String(s||'').replace(/\D/g,'');
const luhn = n => { let s=0; [...n].reverse().forEach((d,i)=>{ let v=+d; if(i%2){ v*=2; if(v>9) v-=9; } s+=v; }); return n.length>=12 && s%10===0; };
const cardBrand = n => /^4/.test(n)?'Visa':/^(5[1-5]|2[2-7])/.test(n)?'Mastercard':/^3[47]/.test(n)?'American Express':/^36|^30/.test(n)?'Diners':'כרטיס אשראי';
const fmtDate = ms => new Date(ms).toLocaleString('he-IL', {day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit'});

function checkoutSummary(){
  const t=cartTotals();
  return `<h2 class="display h3" style="margin:0 0 14px">סיכום הזמנה</h2>
    <ul class="co-lines">${cartLines().map(l=>`<li><div><b>${bd(l.name)}</b><small>${l.qty} × ${ils(l.price)}${l.install?` + התקנה ${ils(l.installPrice)}`:''}</small>${l.carLabel?`<small>${l.carLabel}</small>`:''}</div><span class="mono">${ils(l.line)}</span></li>`).join('')}</ul>
    <div class="co-tot"><span>סכום ביניים</span><span class="mono">${ils(t.subtotal)}</span></div>
    <div class="co-tot"><span>משלוח</span><span class="mono">${t.shipping?ils(t.shipping):'חינם'}</span></div>
    <div class="co-tot big"><span>סה״כ לתשלום</span><span class="price">${ils(t.total)}</span></div>`;
}
function Checkout(){
  if (co.done){ const o=co.done; return `
  <div class="wrap co-done"><div class="admin-card" style="max-width:640px;margin:56px auto">
    <span class="eyebrow">התשלום אושר (מצב בדיקה)</span>
    <h1 class="display h2" style="margin:12px 0 8px">תודה, ההזמנה התקבלה</h1>
    <p class="lead" style="margin:0 0 20px">מספר הזמנה <b class="mono ltr">${esc(o.number)}</b>. נחזור אליכם לתיאום המשלוח.</p>
    <table class="spec"><tbody>
      <tr><th>סטטוס</th><td><span class="pill pending">ממתינה לאישור</span></td></tr>
      <tr><th>סכום ששולם</th><td>${ils(o.total)}</td></tr>
      <tr><th>אמצעי תשלום</th><td>${esc(o.payment.brand)} <span class="mono ltr">•••• ${esc(o.payment.last4)}</span></td></tr>
      <tr><th>אסמכתה</th><td class="mono ltr">${esc(o.payment.txn)}</td></tr>
    </tbody></table>
    <p class="note" style="margin-top:20px">זהו תשלום בדיקה. לא בוצע חיוב אמיתי.</p>
    <a class="btn btn-red" href="products.html" style="margin-top:20px">להמשך קנייה</a>
  </div></div>`; }
  if (!cart.length) return `<div class="wrap" style="padding-block:80px"><div class="empty"><b class="ondemand-h">הסל ריק</b>הוסיפו מוצרים לסל כדי להמשיך לתשלום. <a class="link-arrow" href="products.html" style="display:inline-block;margin-top:12px">למוצרים</a></div></div>`;
  return `
  <div class="page-head"><div class="wrap">
    <nav class="crumbs" aria-label="פירורי לחם"><a href="index.html">ראשי</a><span>/</span><span>תשלום</span></nav>
    <span class="eyebrow">קופה</span>
    <h1 class="display h1" style="margin-top:12px">פרטים ותשלום</h1>
  </div></div>
  <div class="wrap co-grid">
    <form id="coForm" novalidate>
      <div class="test-banner" role="note"><b>מצב בדיקה: אין חיוב אמיתי.</b> כרטיס שמאושר: <span class="mono ltr">${TEST_CARDS.ok}</span>, כרטיס שנדחה: <span class="mono ltr">${TEST_CARDS.declined}</span>. כל תוקף עתידי וכל CVV.</div>
      <fieldset class="admin-card"><legend>פרטי לקוח</legend>
        <div class="fgrid">
          <div class="field"><label for="coName">שם מלא *</label><input class="inp" id="coName" autocomplete="name" required></div>
          <div class="field"><label for="coPhone">טלפון *</label><input class="inp ltr" id="coPhone" type="tel" autocomplete="tel" inputmode="tel" required></div>
          <div class="field span2"><label for="coEmail">אימייל</label><input class="inp ltr" id="coEmail" type="email" autocomplete="email"></div>
        </div>
      </fieldset>
      <fieldset class="admin-card"><legend>משלוח</legend>
        <label class="check"><input type="radio" name="coDel" value="ship" ${co.delivery==='ship'?'checked':''}><span>משלוח עד הבית (חינם מעל ₪500, אחרת ${ils(SHIP_FEE)})</span></label>
        <div class="fgrid" id="coShip" ${co.delivery==='ship'?'':'hidden'} style="margin-top:14px">
          <div class="field"><label for="coCity">עיר *</label><input class="inp" id="coCity" autocomplete="address-level2"></div>
          <div class="field"><label for="coAddr">רחוב ומספר *</label><input class="inp" id="coAddr" autocomplete="street-address"></div>
        </div>
        <div class="field" style="margin-top:14px"><label for="coNotes">הערות להזמנה</label><textarea class="inp" id="coNotes" rows="2"></textarea></div>
      </fieldset>
      <fieldset class="admin-card"><legend>תשלום בכרטיס אשראי</legend>
        <div class="fgrid">
          <div class="field span2"><label for="ccNum">מספר כרטיס *</label><input class="inp ltr mono" id="ccNum" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" maxlength="23"></div>
          <div class="field"><label for="ccExp">תוקף (MM/YY) *</label><input class="inp ltr mono" id="ccExp" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"></div>
          <div class="field"><label for="ccCvv">CVV *</label><input class="inp ltr mono" id="ccCvv" inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4"></div>
          <div class="field span2"><label for="ccName">שם בעל הכרטיס</label><input class="inp" id="ccName" autocomplete="cc-name"></div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-fillcard="ok" style="margin-top:12px">מילוי כרטיס בדיקה</button>
      </fieldset>
      <div class="err" id="coErr" role="alert"></div>
      <button class="btn btn-red" type="submit" id="coPay" style="width:100%;justify-content:center">תשלום ${ils(cartTotals().total)}</button>
    </form>
    <aside class="admin-card co-sum" id="coSum">${checkoutSummary()}</aside>
  </div>`;
}
function syncCheckout(){ const s=$('#coSum'); if (s) s.innerHTML=checkoutSummary(); const b=$('#coPay'); if (b && !b.disabled) b.textContent=`תשלום ${ils(cartTotals().total)}`; const sh=$('#coShip'); if (sh) sh.hidden = co.delivery!=='ship'; }
// Remember the customer's details in this browser and refill the form next time. Card data is never stored:
// only a flag that the approved test card was used, which refills that test card. Order notes aren't kept.
const CO_KEY='pitstop-checkout', CO_FIELDS=['coName','coPhone','coEmail','coCity','coAddr','ccName'];
function saveCheckout(){
  if (!$('#coForm')) return;
  const d={testCard:digits($('#ccNum').value)===digits(TEST_CARDS.ok)};
  CO_FIELDS.forEach(id=>{ d[id]=$('#'+id).value; });
  try { localStorage.setItem(CO_KEY, JSON.stringify(d)); } catch(e){}
}
function fillTestCard(k){
  $('#ccNum').value=TEST_CARDS[k]; $('#ccExp').value=`12/${String(new Date().getFullYear()+2).slice(2)}`; $('#ccCvv').value='123';
}
function fillCheckout(){
  if (!$('#coForm')) return;
  let d; try { d=JSON.parse(localStorage.getItem(CO_KEY)); } catch(e){}
  if (!d) return;
  CO_FIELDS.forEach(id=>{ if (typeof d[id]==='string') $('#'+id).value=d[id]; });
  if (d.testCard) fillTestCard('ok');
}
async function submitCheckout(){
  const err=$('#coErr'), val=id=>$('#'+id).value.trim(), fail=(m,id)=>{ err.textContent=m; if (id) $('#'+id).focus(); };
  err.textContent='';
  if (!val('coName')) return fail('נא למלא שם מלא.','coName');
  if (digits(val('coPhone')).length<9) return fail('נא למלא מספר טלפון תקין.','coPhone');
  if (co.delivery==='ship' && (!val('coCity')||!val('coAddr'))) return fail('נא למלא כתובת למשלוח.', !val('coCity')?'coCity':'coAddr');
  const num=digits(val('ccNum')), exp=val('ccExp').match(/^(\d{2})\s*\/\s*(\d{2})$/), cvv=digits(val('ccCvv'));
  if (!luhn(num)) return fail('מספר הכרטיס לא תקין.','ccNum');
  if (!exp || +exp[1]<1 || +exp[1]>12 || new Date(2000+ +exp[2], +exp[1], 1) <= new Date()) return fail('תוקף הכרטיס לא תקין או שפג.','ccExp');
  if (cvv.length<3) return fail('נא למלא CVV.','ccCvv');
  const btn=$('#coPay'); btn.disabled=true; btn.innerHTML='<span class="spin" aria-hidden="true"></span> מעבד תשלום…';
  await new Promise(r=>setTimeout(r,1400));   // feels like a gateway round-trip
  if (num===digits(TEST_CARDS.declined)){ btn.disabled=false; syncCheckout(); return fail('העסקה נדחתה על ידי חברת האשראי (כרטיס בדיקה לדחייה). נסו כרטיס אחר.','ccNum'); }
  const t=cartTotals();
  const order={ customer:{name:val('coName'), phone:val('coPhone'), email:val('coEmail'), city:co.delivery==='ship'?val('coCity'):'', address:co.delivery==='ship'?val('coAddr'):'', notes:val('coNotes')},
    delivery:co.delivery, items:cartLines(), subtotal:t.subtotal, shipping:t.shipping, total:t.total,
    payment:{method:'test-card', brand:cardBrand(num), last4:num.slice(-4), txn:'TEST-'+Date.now().toString(36).toUpperCase(), paidMs:Date.now()} };
  try { co.done = await Store.placeOrder(order); }
  catch(e){ btn.disabled=false; syncCheckout(); return fail('לא הצלחנו לשמור את ההזמנה. בדקו את החיבור ונסו שוב.'); }
  cart=[]; save(); renderCart(); render(); window.scrollTo(0,0);
}
document.addEventListener('click', e=>{ const b=e.target.closest('[data-fillcard]'); if (!b) return;
  fillTestCard(b.dataset.fillcard); if (!$('#ccName').value) $('#ccName').value=$('#coName').value; saveCheckout(); });
document.addEventListener('change', e=>{ if (e.target.name==='coDel'){ co.delivery=e.target.value; syncCheckout(); } });
document.addEventListener('input', e=>{
  const t=e.target;
  if (t.id==='ccNum'){ t.value=digits(t.value).slice(0,19).replace(/(\d{4})(?=\d)/g,'$1 '); }
  if (t.id==='ccExp'){ const d=digits(t.value).slice(0,4); t.value = d.length>2 ? d.slice(0,2)+'/'+d.slice(2) : d; }
  if (t.closest && t.closest('#coForm')) saveCheckout();
});

/* ---------- news ("חדשות") ----------
   Posts live in Store (Firestore `news`, published only for the public). Home shows a "חדשות" section, news.html lists
   them and news.html?id=<id> shows one post. Both lists start with NEWS_STEP cards; "קראו עוד" adds NEWS_STEP more. */
const NEWS_STEP = 3;
const news = {list:null, shown:NEWS_STEP};
const fmtDay = ms => new Date(ms||Date.now()).toLocaleDateString('he-IL', {day:'numeric', month:'long', year:'numeric'});
const newsUrl = id => `news.html?id=${encodeURIComponent(id)}`;
// escape, then isolate Latin/number runs (like bd, but keeps 600,000 in one run)
const bdx = s => esc(s).split(/(&[a-z]+;)/).map((x, i) => i%2 ? x : x.replace(/[A-Za-z0-9](?:[A-Za-z0-9 .+\-]|,(?=\d))*[A-Za-z0-9+]/g, m=>`<bdi>${m}</bdi>`)).join('');
function newsCard(n){
  return `<a class="card ncard" href="${newsUrl(n.id)}">
    <div class="ncard-img">${n.image?`<img src="${esc(n.image)}" alt="" loading="lazy">`:''}</div>
    <div class="ncard-body"><span class="ncard-meta"><b class="ltr">${esc(n.brand||'')}</b> · ${fmtDay(n.dateMs)}</span>
      <h3>${bdx(n.title)}</h3>${n.excerpt?`<p>${bdx(n.excerpt)}</p>`:''}<span class="link-arrow">לכתבה המלאה</span></div>
  </a>`;
}
function newsGrid(){
  const l = news.list||[];
  return `<div class="ngrid">${l.slice(0, news.shown).map(newsCard).join('')}</div>
    ${l.length>news.shown?`<div class="nmore"><button class="btn btn-ghost" type="button" data-newsmore>קראו עוד</button></div>`:''}`;
}
function newsHome(){
  return `<section class="block wrap" id="newsSec" hidden>
    <div class="sec-head"><div><span class="eyebrow">עדכונים מהיצרנים</span><h2 class="display h2">חדשות</h2></div><a class="btn btn-ghost btn-sm" href="news.html">לכל החדשות</a></div>
    <div id="newsBox"></div>
  </section>`;
}
function NewsPage(){
  if (qs('id')) return `<div class="wrap" id="newsPage" style="padding-block:56px"><div class="empty">טוען…</div></div>`;
  return `<div class="page-head"><div class="wrap">
    <nav class="crumbs"><a href="index.html">ראשי</a><span>/</span><span>חדשות</span></nav>
    <span class="eyebrow">עדכונים מהיצרנים</span>
    <h1 class="display h1" style="margin-top:14px">חדשות</h1>
    <p class="lead">מוצרים חדשים, פיתוחים ואירועים מ-<bdi>APR</bdi>, <bdi>KW</bdi> ו-<bdi>REMUS</bdi>.</p>
  </div></div>
  <section class="block wrap" id="newsPage"><div id="newsBox"><div class="empty">טוען…</div></div></section>`;
}
function newsArticle(n){
  return `<article class="narticle">
    <nav class="crumbs"><a href="index.html">ראשי</a><span>/</span><a href="news.html">חדשות</a></nav>
    <span class="eyebrow"><bdi>${esc(n.brand||'')}</bdi> · ${fmtDay(n.dateMs)}</span>
    <h1 class="display h2">${bdx(n.title)}</h1>
    ${n.image?`<img class="narticle-img" src="${esc(n.image)}" alt="">`:''}
    ${n.excerpt?`<p class="lead">${bdx(n.excerpt)}</p>`:''}
    ${(n.body||[]).map(p=>`<p>${bdx(p)}</p>`).join('')}
    <a class="link-arrow" href="news.html">לכל החדשות</a>
  </article>`;
}
function drawNews(){
  if (!news.list) return;
  const id = PAGE==='news' && qs('id');
  if (id){
    const n = news.list.find(x=>x.id===id), box=$('#newsPage'); if (!box) return;
    box.innerHTML = n ? newsArticle(n) : `<div class="empty"><b class="ondemand-h">הכתבה לא נמצאה</b><a class="link-arrow" href="news.html" style="display:inline-block;margin-top:12px">לכל החדשות</a></div>`;
    if (n) document.title = `${n.title} | חדשות | פיטסטופ`;
    return;
  }
  const box=$('#newsBox'), sec=$('#newsSec'); if (!box) return;
  if (sec) sec.hidden = !news.list.length;
  box.innerHTML = news.list.length ? newsGrid() : `<div class="empty">עוד אין חדשות. בקרוב.</div>`;
}
async function loadNews(){
  try { news.list = await Store.listNews(false); } catch(e){ news.list = []; }
  drawNews();
}
document.addEventListener('click', e=>{ if (!e.target.closest('[data-newsmore]')) return; news.shown += NEWS_STEP; drawNews(); });

/* ---------- admin dashboard ---------- */
const adm = {who:null, tab:'orders', orders:[], sup:null, supErr:'', ofilter:'all', leads:[], lfilter:'pending', news:[], nfilter:'draft', nedit:null, focus:null, open:{}, q:'', pcat:'all', edit:null, editCat:null, busy:false, msg:''};
const STATUS = {pending:'ממתינה להזמנה מהיצרן', ordered:'הוזמנה מהיצרן', complete:'הושלמה'};
const LSTATUS = {pending:'ממתין', complete:'הושלם'};
const BADGES = ['', 'רב מכר', 'מבצע', 'חדש'];
const slug = s => String(s||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,48);

function Admin(){ return `<div class="wrap admin" id="adminRoot"><div class="admin-card" style="margin:56px auto;max-width:420px;text-align:center">טוען…</div></div>`; }
// Deep link from the WhatsApp/email notification: admin.html#lead=<id> opens that inquiry's card.
function adminHash(){
  const m = location.hash.match(/^#lead=([\w-]{1,64})$/); if (!m) return false;
  adm.tab='leads'; adm.focus=m[1]; adm.lfilter='all'; adm.edit=null; adm.editCat=null; return true;
}
async function adminBoot(){
  adminHash();
  adm.who = await Store.currentAdmin().catch(()=>null);
  if (adm.who) { await adminLoad(); return adminDraw(); }
  adminDraw();
  if (Store.demoLogin) setTimeout(()=>{ const f=$('#loginForm'); if (f && !adm.who) f.requestSubmit(); }, 500);   // demo: log in automatically
}
async function adminLoad(){
  // First admin visit on a fresh backend: copy the data.js catalogue in, so every existing product and category is kept.
  if (Store.mode==='firebase'){ try { if (!(await Store.loadCatalog())) await Store.saveCatalog(catalogNow()); } catch(e){ adm.msg='לא הצלחנו לסנכרן את הקטלוג: '+(e.message||e); return; } }
  const [o, l, , nw] = await Promise.allSettled([Store.listOrders(), Store.listLeads(), supLoad(), newsAdminLoad()]);
  const fails=[];
  if (o.status==='fulfilled') adm.orders=o.value; else fails.push('הזמנות: '+(o.reason?.message||o.reason));
  if (l.status==='fulfilled') adm.leads=l.value; else fails.push('פניות: '+(l.reason?.message||l.reason));
  if (nw.status==='rejected') fails.push('חדשות: '+(nw.reason?.message||nw.reason));
  adm.msg = fails.length ? 'לא הצלחנו לטעון '+fails.join(' · ') : '';
}
/* ----- news tab: Firestore posts + weekly drafts from assets/news/inbox.json that were never saved ----- */
async function newsAdminLoad(){
  const [saved, inbox] = await Promise.all([Store.listNews(true),
    fetch('assets/news/inbox.json', {cache:'no-store'}).then(r=>r.ok?r.json():[]).catch(()=>[])]);
  const ids = new Set(saved.map(n=>n.id));
  const fresh = (Array.isArray(inbox)?inbox:[]).filter(n=>n && n.id && !ids.has(n.id)).map(n=>({...n, status:'draft', inbox:true}));
  adm.news = [...saved.filter(n=>n.status!=='deleted'), ...fresh].sort((a, b)=>(b.dateMs||0)-(a.dateMs||0));
}
function adminNews(){
  const all=adm.news, drafts=all.filter(n=>n.status!=='published').length;
  const list=all.filter(n=>adm.nfilter==='all'||(adm.nfilter==='published')===(n.status==='published'));
  return `
  <div class="toolbar">
    <div class="seg" role="group" aria-label="סינון">${[['draft',`טיוטות (${drafts})`],['published',`פורסמו (${all.length-drafts})`],['all','הכל']].map(([k,v])=>`<button type="button" data-nfilter="${k}" aria-pressed="${adm.nfilter===k}">${v}</button>`).join('')}</div>
    <div class="atools"><button class="btn btn-ghost btn-sm" type="button" data-adm="reload">רענון</button><button class="btn btn-red btn-sm" type="button" data-nedit="">+ כתבה חדשה</button></div>
  </div>
  <p class="muted small" style="margin:14px 0">בכל יום ראשון נכנסות לכאן כטיוטה הכתבות החדשות של <bdi>APR</bdi>, <bdi>KW</bdi> ו-<bdi>REMUS</bdi>, מתורגמות לעברית. שום כתבה לא עולה לאתר לפני שלוחצים "פרסום".</p>
  ${list.length?`<div class="lgrid">${list.map(newsAdminCard).join('')}</div>`:`<div class="empty">${all.length?'אין כתבות בסינון הזה.':'עוד אין כתבות.'}</div>`}`;
}
function newsAdminCard(n){
  const pub=n.status==='published', id=esc(n.id);
  return `<article class="lcard ${pub?'complete':'pending'}">
    ${n.image?`<img class="nthumb" src="${esc(n.image)}" alt="" loading="lazy">`:''}
    <header><span class="pill ${pub?'complete':'pending'}">${pub?'פורסם':'טיוטה'}</span><span class="muted small"><bdi>${esc(n.brand||'')}</bdi> · ${fmtDay(n.dateMs)}</span></header>
    <h3>${bdx(n.title)}</h3>
    ${n.excerpt?`<p class="muted small" style="margin:0">${bdx(n.excerpt)}</p>`:''}
    <footer>
      ${pub?`<a class="btn btn-ghost btn-sm" href="${newsUrl(n.id)}" target="_blank" rel="noopener">צפייה</a><button class="btn btn-ghost btn-sm" type="button" data-npub="draft" data-nid="${id}">החזרה לטיוטה</button>`
        :`<button class="btn btn-red btn-sm" type="button" data-npub="published" data-nid="${id}">פרסום</button>`}
      <button class="btn btn-ghost btn-sm" type="button" data-nedit="${id}">עריכה</button>
      <button class="btn-link small" type="button" data-ndel="${id}">מחיקה</button>
    </footer>
  </article>`;
}
function newsForm(){
  const isNew=adm.nedit==='new', n=isNew?{brand:'APR', dateMs:Date.now(), body:[]}:(adm.news.find(x=>x.id===adm.nedit)||{});
  const day=new Date(n.dateMs||Date.now()).toISOString().slice(0,10);
  return `<form class="admin-card pform" id="nForm" novalidate>
    <div class="toolbar" style="margin-bottom:8px"><h2 class="display h3" style="margin:0">${isNew?'כתבה חדשה':'עריכת כתבה'}</h2><button class="btn btn-ghost btn-sm" type="button" data-adm="ncancel">ביטול</button></div>
    <div class="fgrid">
      <div class="field"><label for="nf_title">כותרת *</label><input class="inp" id="nf_title" value="${esc(n.title||'')}"></div>
      <div class="field"><label for="nf_brand">מותג</label><input class="inp ltr" id="nf_brand" list="nf_brands" value="${esc(n.brand||'')}"><datalist id="nf_brands"><option value="APR"><option value="KW"><option value="REMUS"></datalist></div>
      <div class="field"><label for="nf_date">תאריך</label><input class="inp ltr" id="nf_date" type="date" value="${day}"></div>
      <div class="field"><label for="nf_image">תמונה (נתיב או כתובת)</label><input class="inp ltr" id="nf_image" value="${esc(n.image||'')}" placeholder="assets/news/..."></div>
    </div>
    ${n.image?`<img class="nthumb" src="${esc(n.image)}" alt="" style="max-width:360px;margin-top:14px">`:''}
    <div class="field" style="margin-top:14px"><label for="nf_excerpt">תקציר (מופיע בכרטיס)</label><textarea class="inp" id="nf_excerpt" rows="2">${esc(n.excerpt||'')}</textarea></div>
    <div class="field" style="margin-top:14px"><label for="nf_body">גוף הכתבה (שורה ריקה בין פסקאות)</label><textarea class="inp" id="nf_body" rows="12">${esc((n.body||[]).join('\n\n'))}</textarea></div>
    <div class="err" id="nfErr" role="alert" style="margin-top:10px"></div>
    <div class="atools" style="margin-top:10px"><button class="btn btn-ghost" type="submit" value="draft">שמירה כטיוטה</button><button class="btn btn-red" type="submit" value="published">שמירה ופרסום</button></div>
  </form>`;
}
async function newsSave(n, status, okMsg){
  const {inbox, ...doc} = {...n, status};
  try { const saved = await Store.saveNews(doc); const i=adm.news.findIndex(x=>x.id===saved.id);
    if (status==='deleted') adm.news.splice(i,1); else if (i>=0) adm.news[i]=saved; else adm.news.unshift(saved);
    adm.news.sort((a, b)=>(b.dateMs||0)-(a.dateMs||0)); adm.msg=okMsg||''; }
  catch(err){ adm.msg='השמירה נכשלה: '+(err.message||err); }
  adminDraw();
}

function adminDraw(){
  const r=$('#adminRoot'); if (!r) return;
  r.innerHTML = adm.who ? adminDash() : adminLogin();
  if (adm.who && adm.tab==='leads' && adm.focus){   // scroll to the card the notification linked to
    const c=document.getElementById('lead-'+adm.focus);
    if (c){ c.classList.add('focus'); setTimeout(()=>c.scrollIntoView({block:'center', behavior:'smooth'}), 60); }
    adm.focus=null;
  }
}
window.addEventListener('hashchange', async ()=>{ if (PAGE==='admin' && adminHash() && adm.who){ await adminLoad(); adminDraw(); } });
function adminLogin(){
  const d=Store.demoLogin;
  return `<form class="admin-card login" id="loginForm" autocomplete="on">
    <img class="logo-for-dark" src="assets/logo-light.png" alt="PIT-STOP" width="200"><img class="logo-for-light" src="assets/logo-dark.png" alt="PIT-STOP" width="200">
    <h1 class="display h3" style="margin:18px 0 4px">כניסת מנהל</h1>
    <p class="muted" style="margin:0 0 18px">${d?'מצב דמו: מתחברים אוטומטית.':'הכניסה נשמרת בדפדפן הזה.'}</p>
    <div class="field"><label for="lgUser">${d?'שם משתמש':'אימייל'}</label><input class="inp ltr" id="lgUser" name="username" type="${d?'text':'email'}" autocomplete="username" value="${d?esc(d.user):''}" required></div>
    <div class="field" style="margin-top:12px"><label for="lgPass">סיסמה</label><input class="inp ltr" id="lgPass" name="password" type="password" autocomplete="current-password" value="${d?esc(d.pass):''}" required></div>
    <div class="err" id="lgErr" role="alert" style="margin-top:10px"></div>
    <button class="btn btn-red" type="submit" style="width:100%;justify-content:center;margin-top:6px">כניסה</button>
  </form>`;
}
function adminDash(){
  const pend=adm.orders.filter(o=>o.status==='pending').length, lpend=adm.leads.filter(l=>l.status==='pending').length;
  const tabs=[['orders',`הזמנות${pend?` <span class="count-dot">${pend}</span>`:''}`],['leads',`פניות${lpend?` <span class="count-dot">${lpend}</span>`:''}`],['products',`מוצרים <small>${P.length}</small>`],['cats',`קטגוריות <small>${Object.keys(CATS).length}</small>`],['suppliers','ספקים'],['news',`חדשות${adm.news.filter(n=>n.status!=='published').length?` <span class="count-dot">${adm.news.filter(n=>n.status!=='published').length}</span>`:''}`]];
  return `
  <div class="admin-top">
    <div><span class="eyebrow">לוח ניהול</span><h1 class="display h2" style="margin:8px 0 0">פיטסטופ</h1></div>
    <div class="admin-who"><span class="pill ${Store.mode==='firebase'?'complete':'pending'}">${Store.mode==='firebase'?'מחובר ל-Firebase':'מצב דמו: נשמר בדפדפן הזה'}</span><span class="muted ltr">${esc(adm.who.user)}</span><button class="btn btn-ghost btn-sm" type="button" data-adm="logout">יציאה</button></div>
  </div>
  <div class="seg admin-tabs" role="tablist">${tabs.map(([k,v])=>`<button type="button" role="tab" data-atab="${k}" aria-pressed="${adm.tab===k}">${v}</button>`).join('')}</div>
  ${adm.msg?`<div class="note" style="margin-top:16px">${esc(adm.msg)}</div>`:''}
  <div class="admin-body">${adm.tab==='orders'?adminOrders():adm.tab==='leads'?adminLeads():adm.tab==='products'?(adm.edit?productForm():adminProducts()):adm.tab==='suppliers'?adminSuppliers():adm.tab==='news'?(adm.nedit?newsForm():adminNews()):adminCats()}</div>`;
}

function adminOrders(){
  const all=adm.orders, list=all.filter(o=>adm.ofilter==='all'||o.status===adm.ofilter);
  const cnt=st=>all.filter(o=>o.status===st).length;
  const stat=(n,l)=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`;
  return `
  <div class="stats">${stat(cnt('pending'),'ממתינות להזמנה מהיצרן')}${stat(cnt('ordered'),'הוזמנו מהיצרן')}${stat(cnt('complete'),'הושלמו')}${stat(ils(all.reduce((s,o)=>s+(o.total||0),0)),'סה״כ מכירות')}</div>
  <div class="toolbar" style="margin-top:20px">
    <div class="seg" role="group" aria-label="סינון סטטוס">${[['all','הכל'],['pending','להזמנה'],['ordered','הוזמנו'],['complete','הושלמו']].map(([k,v])=>`<button type="button" data-ofilter="${k}" aria-pressed="${adm.ofilter===k}">${v}</button>`).join('')}</div>
    <button class="btn btn-ghost btn-sm" type="button" data-adm="reload">רענון</button>
  </div>
  ${list.length?`<div class="olist">${list.map(orderRow).join('')}</div>`:`<div class="empty">${all.length?'אין הזמנות בסינון הזה.':'עדיין אין הזמנות. הזמנה חדשה תופיע כאן אחרי תשלום בקופה.'}</div>`}`;
}
function orderRow(o){
  const c=o.customer||{}, open=adm.open[o.id], n=(o.items||[]).reduce((s,i)=>s+i.qty,0);
  return `<div class="orow ${open?'open':''}">
    <div class="orow-h">
      <button type="button" class="orow-t" data-oopen="${esc(o.id)}" aria-expanded="${!!open}">
        <b class="mono ltr">${esc(o.number)}</b><span class="muted">${fmtDate(o.createdMs)}</span>
        <span>${esc(c.name)}</span><span class="muted">${n} פריטים</span><span class="mono">${ils(o.total||0)}</span>
      </button>
      <span class="pill ${o.status}">${STATUS[o.status]||esc(o.status)}</span>
      ${o.status==='pending'?`<button class="btn btn-red btn-sm" type="button" data-supgo="${esc(o.id)}">הזמן מהיצרן</button>`
        :o.status==='ordered'?`<button class="btn btn-ghost btn-sm" type="button" data-approve="${esc(o.id)}">סימון כהושלמה</button>`
        :`<span class="muted small">${o.completedMs?`הושלמה ${fmtDate(o.completedMs)}`:''}</span>`}
    </div>
    ${open?`<div class="orow-d" id="od-${esc(o.id)}">
      ${o.status!=='complete'?supPanel(o):''}
      <div><h4>פריטים</h4><ul class="co-lines">${(o.items||[]).map(i=>`<li><div><b>${esc(i.name)}</b><small>${esc(i.brand)} · <span class="mono ltr">${esc(i.sku)}</span></small>${i.carLabel?`<small>${esc(i.carLabel)}</small>`:''}<small>${i.qty} × ${ils(i.price)}${i.install?` + התקנה ${ils(i.installPrice)}`:''}</small></div><span class="mono">${ils(i.line)}</span></li>`).join('')}</ul>
        <div class="co-tot"><span>משלוח</span><span class="mono">${o.shipping?ils(o.shipping):'חינם'}</span></div><div class="co-tot big"><span>סה״כ</span><span class="price">${ils(o.total||0)}</span></div></div>
      <div><h4>לקוח</h4><table class="spec"><tbody>
        <tr><th>שם</th><td>${esc(c.name)}</td></tr><tr><th>טלפון</th><td class="mono ltr">${esc(c.phone)}</td></tr>${c.email?`<tr><th>אימייל</th><td class="ltr">${esc(c.email)}</td></tr>`:''}
        <tr><th>אספקה</th><td>${o.delivery==='ship'?`משלוח: ${esc(c.address)}, ${esc(c.city)}`:'איסוף עצמי'}</td></tr>${c.notes?`<tr><th>הערות</th><td>${esc(c.notes)}</td></tr>`:''}
        <tr><th>תשלום</th><td>${esc(o.payment?.brand||'')} <span class="mono ltr">•••• ${esc(o.payment?.last4||'')}</span> <span class="muted">(בדיקה)</span></td></tr>
        <tr><th>אסמכתה</th><td class="mono ltr">${esc(o.payment?.txn||'')}</td></tr></tbody></table>
        <button class="btn btn-ghost btn-sm" type="button" data-odel="${esc(o.id)}" style="margin-top:14px">מחיקת הזמנה</button></div>
    </div>`:''}
  </div>`;
}

/* ---------- ordering from the manufacturer ("הזמן מהיצרן") ----------
   Pit-Stop keeps no stock: every paid order is ordered from the brand's supplier. Each order groups its items by brand;
   per brand the admin opens a ready email / copies the order text / opens the supplier's site, then marks it ordered.
   Progress lives on the order as supplierOrders:{BRAND:{ms,ref}}; once every brand is ordered the status becomes 'ordered'.
   Supplier contacts are edited in the "ספקים" tab and saved via Store.saveSuppliers. Nothing is sent automatically. */
const SUP_DEFAULTS = {
  'APR':            {name:'APR', url:'https://www.goapr.com/'},
  'KW':             {name:'KW automotive', url:'https://store.kwautomotive.de/uk/'},
  'REMUS':          {name:'REMUS', url:'https://www.remus.eu/'},
  'ST SUSPENSIONS': {name:'ST suspensions', url:'https://www.st-suspensions.de/'}
};
const supKey = b => String(b||'').trim().toUpperCase() || 'OTHER';
const supCfg = () => adm.sup || {shop:{}, list:{}};
const supOf = k => ({name:k, email:'', url:'', account:'', dropship:true, ...(SUP_DEFAULTS[k]||{}), ...(supCfg().list[k]||{})});
const supBrands = () => [...new Set([...P.map(p=>supKey(p.brand)), ...Object.keys(supCfg().list)])].sort();
const orderGroups = o => { const g={}; (o.items||[]).forEach(i=>{ (g[supKey(i.brand)] ||= []).push(i); }); return g; };
const hasHebrew = s => /[֐-׿]/.test(s||'');
async function supLoad(){
  if (adm.sup) return;
  try { adm.sup = await Store.loadSuppliers() || {shop:{}, list:{}}; adm.supErr=''; }
  catch(e){ adm.sup = {shop:{}, list:{}}; adm.supErr = 'לא הצלחנו לטעון את פרטי הספקים: '+(e.message||e); }
  adm.sup.shop ||= {}; adm.sup.list ||= {};
}
// The purchase order text for one supplier (English: the manufacturers are abroad).
function supText(o, k){
  const s=supOf(k), shop=supCfg().shop||{}, c=o.customer||{}, items=orderGroups(o)[k]||[];
  const shipTo = s.dropship && o.delivery==='ship'
    ? [c.name, c.address, c.city, 'Israel', 'Tel: '+(c.phone||'')]
    : [shop.name||'Pit-Stop', shop.address||'', 'Israel', shop.phone?'Tel: '+shop.phone:''];
  return {
    subject:`Purchase order ${o.number}${shop.name?' - '+shop.name:''}`,
    body:[`Hello ${s.name},`, '', 'Please process the following order:', '',
      ...items.map(i=>`- ${i.qty} x ${i.sku||i.id}${i.carLabel&&!hasHebrew(i.carLabel)?` (vehicle: ${i.carLabel})`:''}`), '',
      s.dropship && o.delivery==='ship' ? 'Please ship directly to our customer:' : 'Ship to:', ...shipTo.filter(Boolean), '',
      `Our reference: ${o.number}`, ...(s.account?[`Our account number: ${s.account}`]:[]), '',
      'Please confirm the order, total price and expected delivery date.', '',
      'Thank you,', shop.name||'Pit-Stop', ...[shop.email, shop.phone].filter(Boolean)].join('\n'),
    hebrewAddr: hasHebrew(shipTo.join(' '))
  };
}
const supUrl = (s, items) => s.url ? s.url.replace('{sku}', encodeURIComponent((items[0]||{}).sku||'')) : '';
function supPanel(o){
  const groups=orderGroups(o), done=o.supplierOrders||{};
  return `<div class="span-all supbox"><h4>הזמנה מהיצרן</h4>
    <p class="muted small" style="margin:0 0 10px">לכל ספק: שולחים את ההזמנה במייל או באתר שלו, ואז מסמנים "הוזמן". כשכל הספקים סומנו, ההזמנה עוברת ל"הוזמנה מהיצרן".</p>
    <div class="supgrid">${Object.entries(groups).map(([k,items])=>{ const s=supOf(k), d=done[k], t=supText(o,k), url=supUrl(s,items);
      const mail = s.email ? `mailto:${encodeURIComponent(s.email)}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}` : '';
      return `<div class="supcard ${d?'done':''}">
        <header><b class="ltr">${esc(s.name)}</b>${d?`<span class="pill ordered">הוזמן ${fmtDate(d.ms)}</span>`:`<span class="pill pending">ממתין להזמנה</span>`}</header>
        <ul>${items.map(i=>`<li><span class="mono ltr">${esc(i.sku||i.id)}</span> × ${i.qty}<small class="muted">${esc(i.name)}</small></li>`).join('')}</ul>
        ${d?`${d.ref?`<div class="small">מס׳ הזמנה אצל הספק: <span class="mono ltr">${esc(d.ref)}</span></div>`:''}<button class="btn-link small" type="button" data-supundo="${esc(k)}" data-oid="${esc(o.id)}">ביטול הסימון</button>`
        :`<div class="atools">
          ${mail?`<a class="btn btn-red btn-sm" href="${esc(mail)}">שליחת מייל לספק</a>`:''}
          <button class="btn btn-ghost btn-sm" type="button" data-supcopy="${esc(k)}" data-oid="${esc(o.id)}">העתקת ההזמנה</button>
          ${url?`<a class="btn btn-ghost btn-sm" href="${esc(url)}" target="_blank" rel="noopener">לאתר הספק</a>`:''}
        </div>
        ${!s.email&&!url?`<div class="small muted">אין לספק מייל או אתר. <button class="btn-link small" type="button" data-atab="suppliers">הוספה בלשונית ספקים</button></div>`:''}
        ${t.hebrewAddr?`<div class="small muted">הכתובת כתובה בעברית. לספק בחו״ל כדאי לכתוב אותה באנגלית לפני השליחה.</div>`:''}
        <div class="supdone"><input class="inp" dir="auto" id="supref-${esc(o.id)}-${esc(slug(k))}" placeholder="מס׳ הזמנה אצל הספק (רשות)" aria-label="מספר הזמנה אצל הספק"><button class="btn btn-ghost btn-sm" type="button" data-supmark="${esc(k)}" data-oid="${esc(o.id)}">סימון כהוזמן</button></div>`}
      </div>`; }).join('')}</div></div>`;
}
async function supSetDone(oid, k, info){
  const o=adm.orders.find(x=>x.id===oid); if (!o) return;
  const so={...(o.supplierOrders||{})}; if (info) so[k]=info; else delete so[k];
  const all=Object.keys(orderGroups(o)).every(b=>so[b]);
  const patch={supplierOrders:so};
  if (o.status!=='complete'){ patch.status = all ? 'ordered' : 'pending'; patch.orderedMs = all ? Date.now() : null; }
  try { await Store.updateOrder(oid, patch); Object.assign(o, patch); adm.msg=''; }
  catch(err){ adm.msg='העדכון נכשל: '+(err.message||err); }
  adminDraw();
}
function adminSuppliers(){
  const shop=supCfg().shop||{}, f=(id,label,val,cls='inp',ph='')=>`<div class="field"><label for="${id}">${label}</label><input class="${cls}" id="${id}" value="${esc(val||'')}" placeholder="${esc(ph)}"></div>`;
  return `<form class="admin-card" id="supForm">
    <p class="muted" style="margin:0 0 16px">פרטי הספק לכל מותג. משמשים את כפתור "הזמן מהיצרן" בהזמנות: מייל מוכן לשליחה, קישור לאתר הספק ומספר הלקוח שלך אצלו. בכתובת האתר אפשר לכתוב <bdi class="mono">{sku}</bdi> כדי לפתוח ישר את המוצר.</p>
    ${adm.supErr?`<div class="note" style="margin-bottom:14px">${esc(adm.supErr)}</div>`:''}
    <fieldset><legend>פרטי העסק (מופיעים בהזמנה, באנגלית)</legend><div class="fgrid">
      ${f('sh_name','שם העסק',shop.name,'inp ltr','Pit-Stop Performance')}${f('sh_email','אימייל לתשובות',shop.email,'inp ltr')}
      ${f('sh_phone','טלפון',shop.phone,'inp ltr mono','+972 ...')}${f('sh_address','כתובת למשלוח אליך (כשהספק לא שולח ישר ללקוח)',shop.address,'inp ltr','Street, City')}
    </div></fieldset>
    ${supBrands().map(k=>{ const s=supOf(k), id=slug(k)||'x', n=P.filter(p=>supKey(p.brand)===k).length;
      return `<fieldset class="supset" data-supkey="${esc(k)}"><legend><span class="ltr">${esc(k)}</span> <small class="muted">${n} מוצרים</small></legend><div class="fgrid">
        ${f('sp_name_'+id,'שם הספק',s.name,'inp ltr')}${f('sp_email_'+id,'אימייל להזמנות',s.email,'inp ltr','orders@...')}
        ${f('sp_url_'+id,'אתר / פורטל סוחרים',s.url,'inp ltr','https://...')}${f('sp_account_'+id,'מספר לקוח אצל הספק',s.account,'inp ltr mono')}
      </div><label class="check" style="margin-top:12px"><input type="checkbox" id="sp_drop_${id}" ${s.dropship?'checked':''}><span>הספק שולח ישר ללקוח (אחרת: לכתובת העסק)</span></label></fieldset>`; }).join('')}
    <div class="atools"><button class="btn btn-red" type="submit">שמירת פרטי הספקים</button></div>
  </form>`;
}
function readSuppliers(){
  const g=id=>{ const el=$('#'+id); return el?el.value.trim():''; };
  const cfg={shop:{name:g('sh_name'), email:g('sh_email'), phone:g('sh_phone'), address:g('sh_address')}, list:{}};
  $$('#supForm .supset').forEach(fs=>{ const k=fs.dataset.supkey, id=slug(k)||'x';
    cfg.list[k]={name:g('sp_name_'+id)||k, email:g('sp_email_'+id), url:g('sp_url_'+id), account:g('sp_account_'+id), dropship:$('#sp_drop_'+id).checked}; });
  return cfg;
}

function adminLeads(){
  const all=adm.leads, list=all.filter(l=>adm.lfilter==='all'||l.status===adm.lfilter);
  const done=all.filter(l=>l.status==='complete').length;
  const stat=(n,l)=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`;
  return `
  <div class="stats">${stat(all.length,'פניות')}${stat(all.length-done,'ממתינות לטיפול')}${stat(done,'טופלו')}${stat(all.filter(l=>Date.now()-l.createdMs<7*864e5).length,'ב-7 הימים האחרונים')}</div>
  <div class="toolbar" style="margin-top:20px">
    <div class="seg" role="group" aria-label="סינון סטטוס">${[['pending','ממתינות'],['complete','טופלו'],['all','הכל']].map(([k,v])=>`<button type="button" data-lfilter="${k}" aria-pressed="${adm.lfilter===k}">${v}</button>`).join('')}</div>
    <button class="btn btn-ghost btn-sm" type="button" data-adm="reload">רענון</button>
  </div>
  ${list.length?`<div class="lgrid">${list.map(leadCard).join('')}</div>`:`<div class="empty">${all.length?'אין פניות בסינון הזה.':'עדיין אין פניות. כל טופס "לפרטים והזמנה" שנשלח מעמוד מוצר יופיע כאן.'}</div>`}`;
}
function leadCard(l){
  const p=byId(l.productId), tel=String(l.phone||'').replace(/\D/g,''), wa=tel.replace(/^0/,'972');
  const row=(k,v)=>v?`<tr><th>${k}</th><td>${v}</td></tr>`:'';
  return `<article class="lcard ${l.status}" id="lead-${esc(l.id)}">
    <header><span class="pill ${l.status}">${LSTATUS[l.status]||esc(l.status)}</span><span class="muted small">${fmtDate(l.createdMs)}</span></header>
    <h3>${esc(l.name)}</h3>
    <table class="spec"><tbody>
      ${row('נייד', `<a class="mono ltr" href="tel:${esc(tel)}">${esc(l.phone)}</a> · <a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">וואטסאפ</a>`)}
      ${row('אימייל', l.email?`<a class="ltr" href="mailto:${esc(l.email)}">${esc(l.email)}</a>`:'')}
      ${row('רכב', `<span dir="auto">${esc(l.car)}</span>`)}
      ${row('מוצר', p?`<a href="${pUrl(p.id)}" target="_blank" rel="noopener" dir="auto">${esc(l.product)}</a>`:`<span dir="auto">${esc(l.product)}</span>`)}
      ${row('הערות', l.note?`<span dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(l.note)}</span>`:'')}
      ${row('נשלח מ', l.page?`<a class="ltr small" href="${esc(l.page)}" target="_blank" rel="noopener">${esc(l.page.replace(/^https?:\/\/[^/]+/,'').replace(/^.*\//,'')||l.page)}</a>`:'')}
    </tbody></table>
    <footer>
      ${l.status==='pending'?`<button class="btn btn-red btn-sm" type="button" data-lstatus="complete" data-lid="${esc(l.id)}">סימון כהושלם</button>`
        :`<span class="muted small">${l.completedMs?`הושלם ${fmtDate(l.completedMs)}`:''}</span><button class="btn btn-ghost btn-sm" type="button" data-lstatus="pending" data-lid="${esc(l.id)}">החזרה לממתין</button>`}
      <button class="btn-link small" type="button" data-ldel="${esc(l.id)}">מחיקה</button>
    </footer>
  </article>`;
}

function adminProducts(){
  const q=adm.q.trim().toLowerCase();
  const list=P.filter(p=>(adm.pcat==='all'||p.cat===adm.pcat)&&(!q||[p.name,p.brand,p.sku,p.id].join(' ').toLowerCase().includes(q)));
  return `
  <div class="toolbar">
    <div class="atools"><input class="inp" id="admQ" type="search" placeholder="חיפוש לפי שם, מותג או מק״ט" value="${esc(adm.q)}" aria-label="חיפוש מוצר">
      <select class="sel" id="admCat" aria-label="קטגוריה"><option value="all">כל הקטגוריות</option>${Object.entries(CATS).map(([k,c])=>`<option value="${k}" ${adm.pcat===k?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
    <div class="atools"><button class="btn btn-ghost btn-sm" type="button" data-adm="reset">שחזור הקטלוג המקורי</button><button class="btn btn-red btn-sm" type="button" data-pedit="">+ מוצר חדש</button></div>
  </div>
  ${list.length?`<div class="ptable" role="table">${list.map(p=>`<div class="prow" role="row">
    <div class="pthumb">${ART[p.art]?art(p.art):''}</div>
    <div class="pmain"><b>${bd(p.name)}</b><small><span class="ltr">${esc(p.brand)}</span> · ${CATS[p.cat]?esc(CATS[p.cat].name):'<span class="err">ללא קטגוריה</span>'} · <span class="mono ltr">${esc(p.sku||p.id)}</span></small></div>
    <div class="pprice"><span class="mono">${ils(p.price)}</span>${p.was?`<small class="was">${ils(p.was)}</small>`:''}<small class="${p.stock?'':'muted'}">${p.stock?'במלאי':'בהזמנה'}</small></div>
    <div class="pact"><a class="btn btn-ghost btn-sm" href="${pUrl(p.id)}" target="_blank" rel="noopener">צפייה</a><button class="btn btn-ghost btn-sm" type="button" data-pedit="${esc(p.id)}">עריכה</button><button class="btn btn-ghost btn-sm danger" type="button" data-pdel="${esc(p.id)}">מחיקה</button></div>
  </div>`).join('')}</div>`:`<div class="empty">אין מוצרים שתואמים לחיפוש.</div>`}`;
}
function productForm(){
  const isNew=adm.edit==='new', p=isNew?{cat:Object.keys(CATS)[0], art:'ecu', stock:true, fit:[], desc:[], features:[], specs:[], installPrice:0}:byId(adm.edit);
  const v=k=>p[k]===undefined||p[k]===null?'':esc(p[k]);
  const inp=(id,label,val,extra='')=>`<div class="field"><label for="pf_${id}">${label}</label><input class="inp" id="pf_${id}" value="${val}" ${extra}></div>`;
  return `<form class="admin-card pform" id="pForm" novalidate>
    <div class="toolbar" style="margin-bottom:8px"><h2 class="display h3" style="margin:0">${isNew?'מוצר חדש':'עריכת מוצר'}</h2><button class="btn btn-ghost btn-sm" type="button" data-adm="cancel">ביטול</button></div>
    <fieldset><legend>בסיס</legend><div class="fgrid">
      ${inp('name','שם המוצר *',v('name'),'required')}${inp('brand','מותג *',v('brand'),'class="inp ltr" required')}
      <div class="field"><label for="pf_cat">קטגוריה *</label><select class="sel" id="pf_cat">${Object.entries(CATS).map(([k,c])=>`<option value="${k}" ${p.cat===k?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
      ${inp('model','תת-כותרת (דגם / ערכה)',v('model'))}
      ${inp('sku','מק״ט',v('sku'),'class="inp ltr mono"')}
      ${isNew?inp('id','מזהה לכתובת (באנגלית, אופציונלי)','','class="inp ltr mono" placeholder="נוצר אוטומטית"'):`<div class="field"><label>מזהה</label><div class="inp ltr mono ro">${esc(p.id)}</div></div>`}
      <div class="field"><label for="pf_badge">תגית</label><select class="sel" id="pf_badge">${BADGES.map(b=>`<option value="${b}" ${(p.badge||'')===b?'selected':''}>${b||'ללא'}</option>`).join('')}</select></div>
      <div class="field"><label for="pf_art">איור</label><select class="sel" id="pf_art">${Object.keys(ART).map(k=>`<option value="${k}" ${p.art===k?'selected':''}>${k}</option>`).join('')}</select></div>
    </div></fieldset>
    <fieldset><legend>מחיר ומלאי</legend><div class="fgrid g4">
      ${inp('price','מחיר ₪ *',v('price'),'class="inp ltr mono" inputmode="numeric" required')}${inp('was','מחיר לפני מבצע ₪',v('was'),'class="inp ltr mono" inputmode="numeric"')}
      ${inp('installPrice','מחיר התקנה ₪',v('installPrice'),'class="inp ltr mono" inputmode="numeric"')}${inp('install','זמן התקנה',v('install'),'placeholder="כ-2 שעות"')}
      ${inp('warranty','אחריות',v('warranty'),'placeholder="שנתיים"')}${inp('hp','תוספת כ״ס',v('hp'),'class="inp ltr mono" inputmode="numeric"')}${inp('nm','תוספת Nm',v('nm'),'class="inp ltr mono" inputmode="numeric"')}
      <div class="field"><label for="pf_dyno">גרף דיינו</label><select class="sel" id="pf_dyno"><option value="">ללא</option>${Object.keys(DYNO).filter(k=>k!=='stock').map(k=>`<option value="${k}" ${p.dyno===k?'selected':''}>${k}</option>`).join('')}</select></div>
    </div>
    <label class="check" style="margin-top:12px"><input type="checkbox" id="pf_stock" ${p.stock?'checked':''}><span>במלאי (אחרת: הזמנה מיוחדת)</span></label></fieldset>
    <fieldset><legend>התאמה לרכבים *</legend><div class="fitgrid">${Object.keys(CARS).map(k=>`<label class="check"><input type="checkbox" name="pf_fit" value="${k}" ${(p.fit||[]).includes(k)?'checked':''}><span>${carName(k)}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend>תוכן</legend>
      <div class="field"><label for="pf_short">תיאור קצר</label><input class="inp" id="pf_short" value="${v('short')}"></div>
      <div class="field"><label for="pf_desc">תיאור מלא (שורה ריקה בין פסקאות)</label><textarea class="inp" id="pf_desc" rows="6">${esc((p.desc||[]).join('\n\n'))}</textarea></div>
      <div class="fgrid">
        <div class="field"><label for="pf_features">מה מקבלים (שורה לכל פריט)</label><textarea class="inp" id="pf_features" rows="6">${esc((p.features||[]).join('\n'))}</textarea></div>
        <div class="field"><label for="pf_specs">מפרט טכני (שורה לכל ערך: שם: ערך)</label><textarea class="inp" id="pf_specs" rows="6">${esc((p.specs||[]).map(([a,b])=>`${a}: ${b}`).join('\n'))}</textarea></div>
      </div></fieldset>
    <div class="err" id="pfErr" role="alert"></div>
    <div class="atools"><button class="btn btn-red" type="submit">${isNew?'הוספת המוצר':'שמירת שינויים'}</button><button class="btn btn-ghost" type="button" data-adm="cancel">ביטול</button></div>
  </form>`;
}
function readProductForm(){
  const g=id=>$('#pf_'+id).value.trim(), num=id=>{ const d=digits(g(id)); return d?parseInt(d,10):0; };
  const isNew=adm.edit==='new', base=isNew?{}:{...byId(adm.edit)};
  const p={...base, name:g('name'), brand:g('brand'), cat:g('cat'), model:g('model'), sku:g('sku'), art:g('art'),
    price:num('price'), installPrice:num('installPrice'), install:g('install')||'בתיאום', warranty:g('warranty')||'שנה', stock:$('#pf_stock').checked,
    fit:$$('input[name="pf_fit"]:checked').map(i=>i.value), short:g('short'),
    desc:g('desc').split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean), features:g('features').split('\n').map(s=>s.trim()).filter(Boolean),
    specs:g('specs').split('\n').map(s=>s.trim()).filter(Boolean).map(l=>{ const i=l.indexOf(':'); return i>0?[l.slice(0,i).trim(), l.slice(i+1).trim()]:[l,'']; })};
  const opt={badge:g('badge'), was:num('was'), hp:num('hp'), dyno:g('dyno')};
  Object.entries(opt).forEach(([k,val])=>{ if (val) p[k]=val; else delete p[k]; });
  if (p.hp) p.nm=num('nm'); else delete p.nm;
  if (!p.model) p.model=''; if (!p.sku) p.sku='';
  if (isNew){ let id=slug(g('id'))||slug(`${p.brand}-${p.sku||p.name}`)||'item'; const b=id; let n=2; while (byId(id)) id=`${b}-${n++}`; p.id=id; }
  if (!p.name) return ['נא למלא שם מוצר.','pf_name'];
  if (!p.brand) return ['נא למלא מותג.','pf_brand'];
  if (!p.price) return ['נא למלא מחיר.','pf_price'];
  if (p.was && p.was<=p.price) return ['מחיר לפני מבצע צריך להיות גבוה מהמחיר.','pf_was'];
  if (!p.fit.length) return ['נא לסמן לפחות רכב אחד מתאים.', null];
  return p;
}

function adminCats(){
  const ents=Object.entries(CATS);
  return `<div class="ctable">${ents.map(([k,c],i)=>{ const n=P.filter(p=>p.cat===k).length; const ed=adm.editCat===k;
    return `<div class="crow">
      <span class="cicon">${ICON[c.icon]?icon(c.icon):''}</span>
      ${ed?`<form class="cedit" data-catform="${k}"><input class="inp" name="name" value="${esc(c.name)}" aria-label="שם הקטגוריה" required>${iconSelect(c.icon)}<button class="btn btn-red btn-sm" type="submit">שמירה</button><button class="btn btn-ghost btn-sm" type="button" data-adm="cancelcat">ביטול</button></form>`
          :`<div class="pmain"><b>${esc(c.name)}</b><small><span class="mono ltr">${esc(k)}</span> · ${n} מוצרים</small></div>
      <div class="pact"><button class="btn btn-ghost btn-sm" type="button" data-cmove="${k}" data-dir="-1" ${i===0?'disabled':''} aria-label="למעלה">↑</button><button class="btn btn-ghost btn-sm" type="button" data-cmove="${k}" data-dir="1" ${i===ents.length-1?'disabled':''} aria-label="למטה">↓</button>
        <button class="btn btn-ghost btn-sm" type="button" data-cedit="${k}">עריכה</button><button class="btn btn-ghost btn-sm danger" type="button" data-cdel="${k}">מחיקה</button></div>`}
    </div>`; }).join('')}</div>
  <form class="admin-card cnew" data-catform="" style="margin-top:20px">
    <h3 class="display" style="margin:0 0 12px;font-size:20px">קטגוריה חדשה</h3>
    <div class="cedit"><input class="inp" name="name" placeholder="שם הקטגוריה (למשל: חישוקים וצמיגים)" aria-label="שם הקטגוריה" required><input class="inp ltr mono" name="key" placeholder="מזהה באנגלית: wheels" aria-label="מזהה באנגלית">${iconSelect('chip')}<button class="btn btn-red btn-sm" type="submit">הוספה</button></div>
    <div class="err" id="cErr2" role="alert"></div>
  </form>`;
}
const iconSelect = sel => `<select class="sel" name="icon" aria-label="אייקון">${Object.keys(ICON).map(k=>`<option value="${k}" ${sel===k?'selected':''}>${k}</option>`).join('')}</select>`;

async function adminSave(okMsg){
  adm.busy=true;
  try { await Store.saveCatalog(catalogNow()); adm.msg=okMsg||''; renderFootCats(); }
  catch(e){ adm.msg='השמירה נכשלה: '+(e.message||e); }
  adm.busy=false; adminDraw();
}
document.addEventListener('click', async e=>{
  if (PAGE!=='admin') return;
  const t=e.target.closest('button, a'); if (!t) return;
  const d=t.dataset;
  if (d.atab){ adm.tab=d.atab; adm.edit=null; adm.editCat=null; adm.nedit=null; adm.msg=''; if (d.atab==='orders'||d.atab==='leads'||d.atab==='news') await adminLoad(); adminDraw(); }
  if (d.nfilter){ adm.nfilter=d.nfilter; adminDraw(); }
  if (d.nedit!==undefined){ adm.nedit=d.nedit||'new'; adm.msg=''; adminDraw(); window.scrollTo(0, $('#adminRoot').offsetTop-80); }
  if (d.adm==='ncancel'){ adm.nedit=null; adminDraw(); }
  if (d.npub){ const n=adm.news.find(x=>x.id===d.nid); if (n){ t.disabled=true; await newsSave(n, d.npub, d.npub==='published'?'הכתבה פורסמה באתר.':'הכתבה הוחזרה לטיוטה והוסרה מהאתר.'); } }
  if (d.ndel){ const n=adm.news.find(x=>x.id===d.ndel); if (n && confirm(`למחוק את "${n.title}"?`)) await newsSave(n, 'deleted', 'הכתבה נמחקה.'); }
  if (d.adm==='logout'){ await Store.logout(); adm.who=null; adminDraw(); }
  if (d.adm==='reload'){ await adminLoad(); adminDraw(); }
  if (d.adm==='cancel'){ adm.edit=null; adminDraw(); }
  if (d.adm==='cancelcat'){ adm.editCat=null; adminDraw(); }
  if (d.adm==='reset' && confirm('לשחזר את הקטלוג המקורי? כל המוצרים והקטגוריות שנוספו או נערכו יוחלפו בקטלוג המקורי.')){ applyCatalog(JSON.parse(JSON.stringify(SEED))); await adminSave('הקטלוג המקורי שוחזר.'); }
  if (d.ofilter){ adm.ofilter=d.ofilter; adminDraw(); }
  if (d.lfilter){ adm.lfilter=d.lfilter; adminDraw(); }
  if (d.lstatus){ t.disabled=true; try { const patch=await Store.setLeadStatus(d.lid, d.lstatus); const l=adm.leads.find(x=>x.id===d.lid); if (l) Object.assign(l, patch); adm.msg=''; } catch(err){ adm.msg='העדכון נכשל: '+(err.message||err); } adminDraw(); }
  if (d.ldel && confirm('למחוק את הפנייה לצמיתות?')){ try { await Store.deleteLead(d.ldel); adm.leads=adm.leads.filter(l=>l.id!==d.ldel); } catch(err){ adm.msg='המחיקה נכשלה: '+(err.message||err); } adminDraw(); }
  if (d.supgo){ adm.open[d.supgo]=true; adminDraw(); const el=document.getElementById('od-'+d.supgo); if (el) el.scrollIntoView({block:'start', behavior:'smooth'}); }
  if (d.supmark){ const el=document.getElementById(`supref-${d.oid}-${slug(d.supmark)}`); await supSetDone(d.oid, d.supmark, {ms:Date.now(), ref:el?el.value.trim():''}); }
  if (d.supundo && confirm('לבטל את הסימון "הוזמן" לספק הזה?')) await supSetDone(d.oid, d.supundo, null);
  if (d.supcopy){ const o=adm.orders.find(x=>x.id===d.oid), tx=o&&supText(o, d.supcopy);
    if (tx){ const txt=`${tx.subject}\n\n${tx.body}`; try { await navigator.clipboard.writeText(txt); t.textContent='הועתק ✓'; } catch(err){ prompt('העתיקו את ההזמנה:', txt); } } }
  if (d.oopen){ adm.open[d.oopen]=!adm.open[d.oopen]; adminDraw(); }
  if (d.approve && confirm('לסמן שההזמנה הגיעה ללקוח והושלמה?')){ t.disabled=true; try { await Store.setOrderStatus(d.approve,'complete'); const o=adm.orders.find(x=>x.id===d.approve); if (o){ o.status='complete'; o.completedMs=Date.now(); } adm.msg=''; } catch(err){ adm.msg='העדכון נכשל: '+(err.message||err); } adminDraw(); }
  if (d.odel && confirm('למחוק את ההזמנה לצמיתות?')){ try { await Store.deleteOrder(d.odel); adm.orders=adm.orders.filter(o=>o.id!==d.odel); } catch(err){ adm.msg='המחיקה נכשלה: '+(err.message||err); } adminDraw(); }
  if (d.pedit!==undefined){ adm.edit=d.pedit||'new'; adm.msg=''; adminDraw(); window.scrollTo(0, $('#adminRoot').offsetTop-80); }
  if (d.pdel){ const p=byId(d.pdel); if (p && confirm(`למחוק את "${p.name}"?`)){ P.splice(P.indexOf(p),1); await adminSave('המוצר נמחק.'); } }
  if (d.cedit){ adm.editCat=d.cedit; adminDraw(); }
  if (d.cmove){ const ents=Object.entries(CATS), i=ents.findIndex(([k])=>k===d.cmove), j=i+ +d.dir; if (j>=0&&j<ents.length){ [ents[i],ents[j]]=[ents[j],ents[i]]; applyCatalog({products:P.slice(), cats:ents}); await adminSave(); } }
  if (d.cdel){ const n=P.filter(p=>p.cat===d.cdel).length;
    if (n){ adm.msg=`אי אפשר למחוק את "${CATS[d.cdel].name}": יש בה ${n} מוצרים. העבירו או מחקו אותם קודם.`; adminDraw(); }
    else if (confirm(`למחוק את הקטגוריה "${CATS[d.cdel].name}"?`)){ delete CATS[d.cdel]; await adminSave('הקטגוריה נמחקה.'); } }
});
document.addEventListener('input', e=>{ if (e.target.id==='admQ'){ adm.q=e.target.value; const pos=e.target.selectionStart; adminDraw(); const q=$('#admQ'); q.focus(); q.setSelectionRange(pos,pos); } });
document.addEventListener('change', e=>{ if (e.target.id==='admCat'){ adm.pcat=e.target.value; adminDraw(); } });
document.addEventListener('submit', async e=>{
  const f=e.target;
  if (f.id==='coForm'){ e.preventDefault(); submitCheckout(); }
  if (f.id==='loginForm'){ e.preventDefault();
    try { adm.who = await Store.login($('#lgUser').value, $('#lgPass').value); await adminLoad(); adminDraw(); }
    catch(err){ $('#lgErr').textContent = err.message; } }
  if (f.id==='supForm'){ e.preventDefault(); const cfg=readSuppliers();
    try { await Store.saveSuppliers(cfg); adm.sup=cfg; adm.supErr=''; adm.msg='פרטי הספקים נשמרו.'; }
    catch(err){ adm.msg='השמירה נכשלה: '+(err.message||err); }
    adminDraw(); window.scrollTo(0, $('#adminRoot').offsetTop-80); }
  if (f.id==='nForm'){ e.preventDefault();
    const g=id=>$('#nf_'+id).value.trim(), title=g('title'); if (!title){ $('#nfErr').textContent='חסרה כותרת.'; $('#nf_title').focus(); return; }
    const isNew=adm.nedit==='new', base=isNew?{id:'n-'+Date.now().toString(36)}:adm.news.find(x=>x.id===adm.nedit);
    const dms=Date.parse(g('date')); const status=(e.submitter&&e.submitter.value)||'draft';
    const n={...base, title, brand:g('brand'), image:g('image'), excerpt:g('excerpt'), dateMs:isNaN(dms)?(base.dateMs||Date.now()):dms,
      body:g('body').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean)};
    adm.nedit=null; await newsSave(n, status, status==='published'?'הכתבה נשמרה ופורסמה.':'הכתבה נשמרה כטיוטה.'); window.scrollTo(0, $('#adminRoot').offsetTop-80); }
  if (f.id==='pForm'){ e.preventDefault();
    const r=readProductForm(); if (Array.isArray(r)){ $('#pfErr').textContent=r[0]; if (r[1]) $('#'+r[1]).focus(); return; }
    const i=P.findIndex(p=>p.id===r.id); if (i>=0) P[i]=r; else P.push(r);
    adm.edit=null; await adminSave(i>=0?'המוצר עודכן.':'המוצר נוסף.'); }
  if (f.dataset.catform!==undefined){ e.preventDefault();
    const name=f.name.value.trim(), ic=f.icon.value, k=f.dataset.catform;
    if (!name) return;
    if (k){ CATS[k]={...CATS[k], name, icon:ic}; adm.editCat=null; return adminSave('הקטגוריה עודכנה.'); }
    let key=slug(f.key.value)||slug(name)||'cat'; const b=key; let n=2; while (CATS[key]) key=`${b}-${n++}`;
    CATS[key]={name, icon:ic}; await adminSave('הקטגוריה נוספה.'); }
});

/* ---------- page render (multi-page site) ---------- */
const app = $('#app');
const PAGE = document.body.dataset.page || 'home';
function render(){
  let view, navKey='';
  if (PAGE==='home'){ view=Home(); }
  else if (PAGE==='products'){ state.cat='all'; view=Products(); navKey='products'; }
  else if (PAGE==='category'){ const k=document.body.dataset.cat||qs('cat'); if (CATS[k]){ state.cat=k; view=Products(); } else view=NotFound('הקטגוריה'); navKey='products'; }
  else if (PAGE==='product'){ const p=byId(document.body.dataset.id||qs('id')); view = p ? ProductPage(p) : NotFound('המוצר'); navKey='products'; if (p && !document.body.dataset.id) document.title=`${p.name} | ${p.brand} | פיטסטופ`; }
  else if (PAGE==='checkout'){ view=Checkout(); }
  else if (PAGE==='admin'){ view=Admin(); }
  else if (PAGE==='about'){ view=About(); navKey='about'; }
  else if (PAGE==='contact'){ view=Contact(); navKey='contact'; }
  else if (PAGE==='news'){ view=NewsPage(); navKey='news'; }
  else { view=Home(); }
  app.innerHTML = view;
  if (PAGE==='checkout') fillCheckout();
  $$('[data-nav]').forEach(a=>a.classList.toggle('active', a.dataset.nav===navKey));
  if (PAGE==='home'||PAGE==='news') drawNews();
  if (PAGE==='home'){ startSmoke(); startHeroVideo(); if (location.hash==='#finder') setTimeout(()=>{ const f=$('#finder'); f.scrollIntoView({block:'center'}); $('#fMake').focus({preventScroll:true}); },80); }
}
function NotFound(what){
  return `<div class="wrap" style="padding-block:80px"><div class="empty"><b class="ondemand-h">${what} לא נמצא</b>ייתכן שהוסר מהקטלוג. <a class="link-arrow" href="products.html" style="display:inline-block;margin-top:12px">לכל המוצרים</a></div></div>`;
}
function rerenderProducts(){ const y=window.scrollY; app.innerHTML=Products(); window.scrollTo(0,y); }
function updateCarPill(){ $('#carPillText').textContent = state.veh ? vehTag(state.veh) : 'חיפוש לפי רכב'; }

/* ---------- cart ---------- */
function renderCart(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  $('#cartCount').textContent = count;
  const items = $('#cartItems'), foot = $('#cartFoot');
  if (!cart.length){ items.innerHTML = `<div class="empty" style="margin-top:12px">הסל ריק כרגע.<br><a class="link-arrow" href="products.html" data-close style="display:inline-block;margin-top:12px">למוצרים</a></div>`; foot.innerHTML=''; return; }
  let total=0;
  items.innerHTML = cart.map((i,idx)=>{ const p=byId(i.id); const v=cartVar(i), unit=v?v.price:p.price; const line=unit*i.qty; total+=line;
    return `<div class="ci"><div class="shot">${shot(p)}</div><div>
      <h4>${bd(p.name)}</h4><small>${v?bd(esc(v.label))+' · <span class="mono ltr">'+v.sku+'</span>':CARS[i.car]?carName(i.car):'<span class="mono ltr">'+p.sku+'</span>'}</small>
      <div class="row"><span class="mono">${i.qty} × ${ils(unit)}</span><button class="rm" type="button" data-rm="${idx}">הסרה</button></div></div></div>`; }).join('');
  foot.innerHTML = `<div class="tot"><span>סה״כ כולל מע״מ</span><span class="price">${ils(total)}</span></div>
    <span class="muted" style="font-size:13px">${total>=500?'ההזמנה זכאית למשלוח חינם.':'משלוח חינם מעל ₪500'}</span>
    <a class="btn btn-red" href="checkout.html" style="justify-content:center">מעבר לתשלום</a>`;
}
function openCart(){ $('#drawer').classList.add('open'); $('#scrim').classList.add('open'); $('#drawer').setAttribute('aria-hidden','false'); setTimeout(()=>$('#closeCart').focus(),50); }
function closeCart(){ $('#drawer').classList.remove('open'); $('#scrim').classList.remove('open'); $('#drawer').setAttribute('aria-hidden','true'); }

/* ---------- leads ("לפרטים והזמנה") ---------- */
// Web-app URL of the Google Apps Script in scripts/lead-notify.gs (see docs/leads-setup.md).
// It emails + WhatsApps the admin and logs the lead to a Google Sheet. Empty = form works, nothing is sent.
const LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyqa7rvOPwefo2jAjTDhPaQsXxSwogDdFyosKYnm0HXMogcZ6qQmDdsgq_pNrDy4KGW/exec';
function leadCar(){
  if (state.veh) return vehName(state.veh);
  const k = $('#fitSel') && $('#fitSel').value; return k ? carName(k).replace(/<[^>]+>/g,'') : '';
}
function leadForm(p){
  const sel = kwSelected() || {sku:p.sku||'לפי רכב', price:p.price};
  return `<form class="form lead-form" id="leadForm" data-id="${p.id}" novalidate>
    <div class="lead-prod"><div class="shot">${shot(p)}</div><div><b>${bd(p.name)}</b><small><span class="mono ltr">${sel.sku}</span> · ${ils(sel.price)}</small></div></div>
    <div class="field"><label for="lName">שם מלא</label><input id="lName" name="name" autocomplete="name" required></div>
    <div class="field"><label for="lPhone">נייד</label><input id="lPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="050-0000000" required></div>
    <div class="field"><label for="lEmail">אימייל</label><input id="lEmail" name="email" type="email" autocomplete="email" dir="ltr" required></div>
    <div class="field"><label for="lCar">סוג הרכב</label><input id="lCar" name="car" dir="auto" value="${esc(leadCar())}" placeholder="יצרן, דגם ומנוע" required></div>
    <div class="field"><label for="lProd">פרטי המוצר</label><input id="lProd" name="product" dir="auto" value="${esc(`${p.name.includes(p.brand)?"":p.brand+" "}${p.name} (${sel.sku}), ${ils(sel.price)}`)}" readonly></div>
    <div class="field"><label for="lNote">הערות או שאלות (לא חובה)</label><textarea id="lNote" name="note" rows="3" maxlength="1000" dir="auto" placeholder="כל מה שחשוב לכם שנדע"></textarea></div>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="err" id="lErr" role="alert"></div>
    <button class="btn btn-red" type="submit">שליחת פרטים</button>
  </form>`;
}
function openLead(){
  const p = byId($('#buy').dataset.id), d = $('#leadDlg');
  $('#leadBody').innerHTML = leadForm(p);
  d.showModal(); setTimeout(()=>$('#lName').focus(), 50);
}
async function submitLead(f){
  const v = n => f.elements[n].value.trim(), err = $('#lErr');
  const phone = v('phone').replace(/[^\d+]/g,'').replace(/^\+972/,'0');
  const bad = !v('name') ? ['lName','נא למלא שם מלא'] : !/^05\d{8}$/.test(phone) ? ['lPhone','נא למלא מספר נייד תקין'] : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')) ? ['lEmail','נא למלא כתובת אימייל תקינה'] : !v('car') ? ['lCar','נא למלא את סוג הרכב'] : null;
  if (bad){ err.textContent = bad[1]; $('#'+bad[0]).focus(); return; }
  err.textContent = '';
  if (v('website')) return; // bot filled the honeypot
  const btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'שולח…';
  const p = byId(f.dataset.id);
  const cut = (s, n) => String(s).slice(0, n);
  const lead = {name:cut(v('name'),300), phone, email:cut(v('email'),300), car:cut(v('car'),300), product:cut(v('product'),300), productId:p.id, page:cut(location.href,500)};
  if (v('note')) lead.note = cut(v('note'),1000);
  try {
    // Save it for the dashboard's inquiries tab first; its id becomes the link in the WhatsApp/email notification.
    // If saving fails the notification still goes out, just without the link.
    try { lead.leadId = await Store.addLead(lead); } catch(e){ console.warn('lead not saved', e); }
    // text/plain + no-cors: a "simple" request, so Apps Script needs no CORS preflight
    if (LEAD_ENDPOINT) await fetch(LEAD_ENDPOINT, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(lead)});
    else console.warn('LEAD_ENDPOINT is empty: lead not sent', lead);
    $('#leadBody').innerHTML = `<div class="lead-done" role="status"><span class="tick" aria-hidden="true">✓</span><p>פרטיך נקלטו ונציג יחזור אליך בהקדם</p><button class="btn btn-red" type="button" data-lead-close>סגירה</button></div>`;
  } catch(e){
    btn.disabled = false; btn.textContent = 'שליחת פרטים';
    err.innerHTML = 'השליחה נכשלה. נסו שוב או התקשרו: <span class="mono ltr">03-6884836</span>';
  }
}

// Checkout page opened: WhatsApp the admin through the same Apps Script. Once per cart per tab, so refreshes don't repeat it.
function notifyCheckout(){
  // localhost covers both the dev server and the build's pre-render, which must not message anyone
  if (!LEAD_ENDPOINT || location.hostname==='localhost') return;
  const key='pitstop-co-notified', sig=JSON.stringify(cart);
  try { if (sessionStorage.getItem(key)===sig) return; sessionStorage.setItem(key, sig); } catch(e){}
  const plain = h => String(h).replace(/<[^>]+>/g,'');
  const items = cartLines().map(l=>`${l.qty} × ${plain(l.name)}${l.sku?` (${l.sku})`:''}${l.carLabel?`, ${plain(l.carLabel)}`:''}, ${ils(l.line)}`);
  const body = JSON.stringify({type:'checkout', items, total:cart.length?ils(cartTotals().total):''});
  // keepalive: the message still goes out if the visitor leaves right away
  fetch(LEAD_ENDPOINT, {method:'POST', mode:'no-cors', keepalive:true, headers:{'Content-Type':'text/plain;charset=utf-8'}, body}).catch(()=>{});
}

/* ---------- events ---------- */
document.addEventListener('click', e=>{
  const t = e.target.closest('button, a'); if (!t) return;
  if (t.dataset.hometab){ state.homeTab=t.dataset.hometab; $$('[data-hometab]').forEach(b=>b.setAttribute('aria-selected', b===t)); $('#homeGrid').innerHTML=homeGrid(); }
  if (t.dataset.cat){ location.href = t.dataset.cat==='all' ? 'products.html' : cUrl(t.dataset.cat); }
  if (t.dataset.sort){ state.sort=t.dataset.sort; rerenderProducts(); }
  if (t.dataset.kg!==undefined){ e.preventDefault(); kwGo(t.dataset.kg); }
  if (t.dataset.ktopen){ const now=$(`[data-ktopen="${t.dataset.ktopen}"]`).getAttribute('aria-expanded')==='true'; ks.open=now?'':t.dataset.ktopen; rerenderProducts(); $(`[data-ktopen="${t.dataset.ktopen}"]`).focus({preventScroll:true}); }
  if (t.dataset.kfopen){ const now=t.getAttribute('aria-expanded')==='true'; ks.more=now?'':t.dataset.kfopen; rerenderProducts(); const b=$(`[data-kfopen="${t.dataset.kfopen}"]`); if (b) b.focus({preventScroll:true}); }
  if ('kfclear' in t.dataset){ ks.f={}; ks.more=null; rerenderProducts(); }
  if ('kfilter' in t.dataset){ ks.side=!ks.side; rerenderProducts(); if (ks.side) $('.kside').scrollIntoView({behavior:'smooth',block:'start'}); }
  if ('clearcar' in t.dataset){ setVeh(null); ks.f={}; ks.open=null; if (PAGE==='products'||PAGE==='category') rerenderProducts(); else { const f=$('#finder'); if (f) f.outerHTML=finder(); } }
  if ('reset' in t.dataset){ state.brand='all'; setVeh(null); location.href='products.html'; }
  if ('goFinder' in t.dataset){ if (!$('#finder')) { location.href='index.html#finder'; return; } setTimeout(()=>{ const f=$('#finder'); if (f){ f.scrollIntoView({behavior:'smooth',block:'center'}); $('#fMake').focus({preventScroll:true}); } },60); }
  if (t.dataset.img!==undefined){ const p=byId($('#buy').dataset.id); $('#mainShot').innerHTML=photo(p.img[+t.dataset.img], p.name); $$('[data-img]').forEach(b=>b.setAttribute('aria-pressed', b===t)); }
  if (t.dataset.shot!==undefined){ const p=byId($('#buy').dataset.id); $('#mainShot').innerHTML=art(p.art,t.dataset.shot); $$('[data-shot]').forEach(b=>b.setAttribute('aria-pressed', b===t)); }
  if (t.dataset.ptab){ $$('[data-ptab]').forEach(b=>b.setAttribute('aria-selected', b===t)); $$('[data-panel]').forEach(p=>p.hidden = p.dataset.panel!==t.dataset.ptab); }
  if (t.dataset.q){ const i=$('#qtyIn'); i.value=Math.max(1,Math.min(9,(parseInt(i.value)||1)+parseInt(t.dataset.q))); }
  if (t.dataset.rm!==undefined){ cart.splice(+t.dataset.rm,1); save(); renderCart(); }
  if ('close' in t.dataset) closeCart();
  if ('lead' in t.dataset) openLead();
  if ('leadClose' in t.dataset) $('#leadDlg').close();
});
$('#cartBtn').addEventListener('click', ()=>{ renderCart(); openCart(); });
$('#closeCart').addEventListener('click', closeCart);
$('#scrim').addEventListener('click', closeCart);
document.addEventListener('keydown', e=>{ if (e.key==='Escape') closeCart(); });
$('#menuBtn').addEventListener('click', ()=>{ const n=$('#mobileNav'); const o=n.classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); });

// Lazy-load the vehicle list the first time someone reaches for the search.
['pointerover','focusin','touchstart'].forEach(ev=>document.addEventListener(ev, e=>{ if (e.target.closest && e.target.closest('#finder')) hydrateFinder(); }, {passive:true}));
document.addEventListener('mousedown', e=>{
  const s=e.target.closest && e.target.closest('#finder select'); if (!s || VEH) return;
  e.preventDefault(); hydrateFinder().then(()=>{ s.focus(); try { s.showPicker && s.showPicker(); } catch(_){} });
});
document.addEventListener('change', e=>{
  const t=e.target;
  if (t.id==='fMake'){ const md=$('#fModel'), en=$('#fEngine'); md.innerHTML=modelOptions(t.value); md.disabled=!t.value; en.innerHTML=engineOptions(); en.disabled=true; $('#fErr').textContent=''; }
  if (t.id==='fModel'){ const en=$('#fEngine'); en.innerHTML=engineOptions($('#fMake').value, t.value); en.disabled=!t.value; $('#fErr').textContent=''; }
  if (t.id==='fEngine'){ $('#fErr').textContent=''; }
  if (t.id==='kSort'){ state.sort=t.value; rerenderProducts(); }
  if (t.dataset.kf){ const k=t.dataset.kf, on=ks.f[k]||[]; ks.f[k]=t.checked?[...on,t.value]:on.filter(x=>x!==t.value); ks.more=k; rerenderProducts(); }
  if (t.id==='kwSel'){ $('#varErr').textContent=''; const v=kwSelected(); $('#kwSpec').innerHTML=v?kwSpec(v):''; $('#ppPrice').innerHTML = v ? `<span class="price">${ils(v.price)}</span>` : priceTag(byId($('#buy').dataset.id)); }
  if (t.id==='fitSel'){ $('#fitErr').textContent=''; }
  if (t.id==='varSel'){ $('#varErr').textContent=''; const p=byId($('#buy').dataset.id), v=variantOf(p,t.value); $('#ppPrice').innerHTML = v ? `<span class="price">${ils(v.price)}</span>` : priceTag(p); }
});
document.addEventListener('submit', e=>{
  e.preventDefault();
  const f=e.target;
  if (f.id==='finder'){
    const need = !$('#fMake').value ? ['fMake','בחרו יצרן'] : !$('#fModel').value ? ['fModel','בחרו דגם'] : !$('#fEngine').value ? ['fEngine','בחרו מנוע'] : null;
    if (need){ $('#fErr').textContent=need[1]; $('#'+need[0]).focus(); return; }
    if (!VEH){ hydrateFinder(); return; }
    const v=pickVehicle($('#fMake').value, $('#fModel').value, $('#fEngine').value); if (!v){ $('#fErr').textContent='בחרו מנוע'; return; }
    setVeh(v); ks.f={}; ks.open=null; ks.more=null;
    if (PAGE==='products'||PAGE==='category'){ const u=new URL(location.href); u.searchParams.delete('g'); history.replaceState(null,'',u); rerenderProducts(); $('.kres').scrollIntoView({behavior:'smooth'}); }
    else if (PAGE==='product' && isKw(byId($('#buy').dataset.id))) render(); else location.href='products.html';
  }
  if (f.id==='buy'){
    const p=byId(f.dataset.id); let car='', variant='', v;
    if (isKw(p)){
      if (!$('#kwSel')){ const m=$('#fMake'); if (m){ m.scrollIntoView({behavior:'smooth',block:'center'}); m.focus({preventScroll:true}); hydrateFinder().then(()=>{ $('#fErr').textContent='בחרו רכב כדי להזמין את המק״ט הנכון.'; }); } return; }
      v=kwSelected(); if (!v){ $('#varErr').textContent='בחרו גרסה.'; $('#kwSel').focus(); return; }
      const all=kwForVeh().get(p.id), lab=all.length>1?' · '+kwLabels(all)[all.findIndex(x=>x.sku===v.sku)]:''; variant=v.sku; v={sku:v.sku, price:v.price, label:vehName(state.veh)+lab};
    }
    else if (p.universal){ if (p.variants){ variant=$('#varSel').value; if (!variant){ $('#varErr').textContent='בחרו גרסה.'; $('#varSel').focus(); return; } } }
    else { car=$('#fitSel').value; if (!car){ $('#fitErr').textContent='בחרו רכב כדי לוודא שהחלק מתאים.'; $('#fitSel').focus(); return; } }
    const qty=Math.max(1,Math.min(9,parseInt($('#qtyIn').value)||1));
    const ex=cart.find(i=>i.id===p.id&&i.car===car&&(i.variant||'')===variant); if (ex) ex.qty=Math.min(9,ex.qty+qty); else cart.push({id:p.id,car,variant,qty,...(v?{v}:{})});
    save(); renderCart(); openCart();
  }
  if (f.id==='leadForm') submitLead(f);
  if (f.id==='contactForm'){
    if (!$('#cName').value.trim() || !$('#cPhone').value.trim()){ $('#cErr').textContent='נא למלא שם וטלפון כדי שנוכל לחזור אליכם.'; return; }
    $('#cErr').textContent='';
    $('#cDone').innerHTML='<div class="note ok">הפרטים נקלטו בדף. זהו אתר הדגמה, ולכן הפנייה לא נשלחה בפועל. לתיאום מיידי: <span class="mono ltr">03-6884836</span></div>';
  }
});

/* ---------- theme (dark "motorsport" / light "premium") ---------- */
function syncThemeBtn(){
  const light = document.documentElement.dataset.theme!=='dark', b=$('#themeBtn'); if (!b) return;
  b.setAttribute('aria-label', light ? 'מעבר לעיצוב כהה' : 'מעבר לעיצוב בהיר'); b.setAttribute('aria-pressed', String(light));
}
$('#themeBtn').addEventListener('click', ()=>{
  const next = document.documentElement.dataset.theme==='dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next; try { localStorage.setItem('pitstop-theme', next); } catch(e){}
  syncThemeBtn();
});
syncThemeBtn();

const renderFootCats = () => { $('#footCats').innerHTML = Object.entries(CATS).map(([k,c])=>`<li><a href="${cUrl(k)}">${c.name}</a></li>`).join(''); };
renderFootCats(); updateCarPill(); renderCart(); render();
if (PAGE==='admin') adminBoot();
if (PAGE==='checkout') notifyCheckout();
if (PAGE==='home'||PAGE==='news') loadNews();

// Pull the live catalogue (Firestore, or this browser in demo mode) and redraw if it changed.
Store.loadCatalog().then(c => {
  const next = c || SEED;
  if (JSON.stringify(next) === JSON.stringify(catalogNow())) return;
  applyCatalog(next); cart = cart.filter(i=>byId(i.id)); save();
  renderFootCats(); renderCart(); if (PAGE==='admin') adminDraw(); else render();
}).catch(()=>{});
