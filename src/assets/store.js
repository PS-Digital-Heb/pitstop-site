/* ---------- data store (catalogue, orders, admin login) ----------
   One place for everything the site reads or writes beyond data.js, so the backend can change
   without touching the views. Two backends share the same async API:
   - 'firebase': Firestore + Firebase Auth, used when assets/firebase-config.js sets PITSTOP_FIREBASE.
   - 'local': demo mode, everything in this browser's localStorage (no shared data between visitors).
   Collections (Firestore) / keys (local):
     products   {...product fields from data.js, order}      pitstop-db.products
     categories {name, icon, order}  (doc id = category key) pitstop-db.cats
     orders     {number, createdMs, status, customer, items, totals, payment}  pitstop-orders
     settings/suppliers {shop:{name,phone,email,address}, list:{BRAND:{name,email,url,account,dropship}}}  pitstop-suppliers
                (admin-only: who to order each brand from; orders keep per-brand progress in supplierOrders:{BRAND:{ms,ref}})
     leads      {name, phone, email, car, product, productId, page, note?, createdMs, status}  pitstop-leads
                ("לפרטים והזמנה" form; the doc id goes into the WhatsApp/email link admin.html#lead=<id>)
     news       {title, brand, dateMs, image, excerpt, body:[paragraphs], status:'draft'|'published'|'deleted', srcUrl, updatedMs}  pitstop-news
                ("חדשות"; the public reads status=='published' only. New drafts arrive weekly in assets/news/inbox.json
                 and become Firestore docs, same id, once the admin saves, publishes or deletes them)
   data.js stays the seed: until the admin saves anything, the catalogue is data.js as shipped.
   Classic script (no import/export): build.mjs evals it together with data.js and app.js. */
const Store = (() => {
  const CFG = (typeof window !== 'undefined' && window.PITSTOP_FIREBASE && window.PITSTOP_FIREBASE.apiKey) ? window.PITSTOP_FIREBASE : null;
  const mode = CFG ? 'firebase' : 'local';
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const LOCAL_ADMIN = {user:'avi', pass:'1234'};   // demo mode only: data never leaves this browser
  const K = {db:'pitstop-db', orders:'pitstop-orders', leads:'pitstop-leads', suppliers:'pitstop-suppliers', cache:'pitstop-catalog-cache', admin:'pitstop-admin', news:'pitstop-news'};

  const ls = {
    get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} },
    del(k){ try { localStorage.removeItem(k); } catch(e){} }
  };
  const clone = o => JSON.parse(JSON.stringify(o));
  const orderNumber = () => { const d = new Date(), p = n => String(n).padStart(2,'0');
    return `PS-${String(d.getFullYear()).slice(2)}${p(d.getMonth()+1)}${p(d.getDate())}-${Math.floor(1000+Math.random()*9000)}`; };

  /* ----- firebase plumbing (SDK loaded on demand from gstatic) ----- */
  // Public pages load app + Firestore only; the admin page also loads Auth.
  let fb = null, fbLoading = null, authLoading = null;
  const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load ' + src)); document.head.appendChild(s); });
  function firebase(){
    if (fb) return Promise.resolve(fb);
    if (!fbLoading) fbLoading = loadScript(SDK + 'firebase-app-compat.js').then(() => loadScript(SDK + 'firebase-firestore-compat.js'))
      .then(() => { const app = window.firebase.initializeApp(CFG); fb = {app, db: app.firestore(), FV: window.firebase.firestore.FieldValue}; return fb; })
      .catch(e => { fbLoading = null; throw e; });
    return fbLoading;
  }
  function withAuth(){
    if (!authLoading) authLoading = firebase().then(f => f.auth ? f : loadScript(SDK + 'firebase-auth-compat.js').then(() => { f.auth = f.app.auth(); return f; }))
      .catch(e => { authLoading = null; throw e; });
    return authLoading;
  }
  const authReady = () => withAuth().then(f => new Promise(ok => { const off = f.auth.onAuthStateChanged(u => { off(); ok(u); }); }));
  const adminEmail = user => { const u = String(user||'').trim(); if (u.includes('@')) return u; return (CFG && CFG.adminUsers && CFG.adminUsers[u.toLowerCase()]) || ''; };

  /* ----- catalogue ----- */
  // Firestore has no arrays inside arrays, so specs [[k,v],...] are stored as [{k,v},...].
  const toDoc = p => ({...p, specs: (p.specs||[]).map(([k, v]) => ({k, v}))});
  const fromDoc = p => ({...p, specs: (p.specs||[]).map(x => Array.isArray(x) ? x : [x.k, x.v])});
  // {products:[...], cats:[[key,{name,icon}],...]} or null when nothing was ever saved (use data.js)
  async function loadCatalog(){
    let cat = null;
    if (mode === 'local') cat = ls.get(K.db, null);
    else {
      const f = await firebase();
      const [ps, cs] = await Promise.all([f.db.collection('products').get(), f.db.collection('categories').get()]);
      if (!ps.empty || !cs.empty){
        const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
        cat = { products: ps.docs.map(d => ({...fromDoc(d.data()), id:d.id})).sort(byOrder).map(({order, ...p}) => p),
                cats: cs.docs.map(d => ({k:d.id, ...d.data()})).sort(byOrder).map(c => [c.k, {name:c.name, icon:c.icon}]) };
      }
    }
    if (cat) ls.set(K.cache, cat); else ls.del(K.cache);
    return cat;
  }
  const cachedCatalog = () => ls.get(mode === 'local' ? K.db : K.cache, null);

  // Writes the whole catalogue. Firestore: upserts every doc and deletes the ones no longer present.
  async function saveCatalog(cat){
    cat = clone(cat);
    if (mode === 'local'){ ls.set(K.db, cat); return; }
    const f = await firebase();
    const [ps, cs] = await Promise.all([f.db.collection('products').get(), f.db.collection('categories').get()]);
    const batch = f.db.batch(), pIds = new Set(cat.products.map(p => p.id)), cKeys = new Set(cat.cats.map(c => c[0]));
    ps.docs.forEach(d => { if (!pIds.has(d.id)) batch.delete(d.ref); });
    cs.docs.forEach(d => { if (!cKeys.has(d.id)) batch.delete(d.ref); });
    cat.products.forEach((p, i) => batch.set(f.db.collection('products').doc(p.id), {...toDoc(p), order:i}));
    cat.cats.forEach(([k, c], i) => batch.set(f.db.collection('categories').doc(k), {name:c.name, icon:c.icon, order:i}));
    await batch.commit();
    ls.set(K.cache, cat);
  }

  /* ----- orders ----- */
  async function placeOrder(o){
    const order = {...clone(o), number: orderNumber(), createdMs: Date.now(), status: 'pending'};
    if (mode === 'local'){ const all = ls.get(K.orders, []); all.push({...order, id: order.number}); ls.set(K.orders, all); return order; }
    const f = await firebase();
    const ref = await f.db.collection('orders').add({...order, createdAt: f.FV.serverTimestamp()});
    return {...order, id: ref.id};
  }
  async function listOrders(){
    let all;
    if (mode === 'local') all = ls.get(K.orders, []);
    else { const f = await firebase(); const s = await f.db.collection('orders').orderBy('createdMs', 'desc').get(); all = s.docs.map(d => {const {createdAt, ...o} = d.data(); return {...o, id:d.id};}); }
    return all.sort((a, b) => b.createdMs - a.createdMs);   // latest first
  }
  async function setOrderStatus(id, status){
    const patch = {status, ...(status === 'complete' ? {completedMs: Date.now()} : {})};
    if (mode === 'local'){ const all = ls.get(K.orders, []); const o = all.find(x => x.id === id); if (o) Object.assign(o, patch); ls.set(K.orders, all); return; }
    const f = await firebase(); await f.db.collection('orders').doc(id).update(patch);
  }
  // Partial update (supplier-order progress, status). Plain maps only: Firestore has no arrays inside arrays.
  async function updateOrder(id, patch){
    patch = clone(patch);
    if (mode === 'local'){ const all = ls.get(K.orders, []); const o = all.find(x => x.id === id); if (o) Object.assign(o, patch); ls.set(K.orders, all); return; }
    const f = await firebase(); await f.db.collection('orders').doc(id).update(patch);
  }
  async function deleteOrder(id){
    if (mode === 'local'){ ls.set(K.orders, ls.get(K.orders, []).filter(o => o.id !== id)); return; }
    const f = await firebase(); await f.db.collection('orders').doc(id).delete();
  }

  /* ----- suppliers (where each brand is ordered from) ----- */
  // Returns the saved settings or null. Firebase: settings/suppliers (admin-only); local: this browser.
  async function loadSuppliers(){
    if (mode === 'local') return ls.get(K.suppliers, null);
    const f = await firebase(); const d = await f.db.collection('settings').doc('suppliers').get();
    return d.exists ? d.data() : null;
  }
  async function saveSuppliers(cfg){
    cfg = clone(cfg);
    if (mode === 'local'){ ls.set(K.suppliers, cfg); return; }
    const f = await firebase(); await f.db.collection('settings').doc('suppliers').set(cfg);
  }

  /* ----- leads ("לפרטים והזמנה") ----- */
  // Saves a lead with status 'pending' and returns its id (used for the dashboard link in the notifications).
  async function addLead(l){
    const lead = {...clone(l), createdMs: Date.now(), status: 'pending'};
    if (mode === 'local'){ const all = ls.get(K.leads, []); const id = 'L' + lead.createdMs.toString(36); all.push({...lead, id}); ls.set(K.leads, all); return id; }
    const f = await firebase();
    const add = d => f.db.collection('leads').add({...d, createdAt: f.FV.serverTimestamp()});
    // Rules published before the free-text field reject `note`: save the rest rather than lose the inquiry.
    const ref = await add(lead).catch(e => { if (!lead.note || e.code !== 'permission-denied') throw e; const {note, ...rest} = lead; return add(rest); });
    return ref.id;
  }
  async function listLeads(){
    let all;
    if (mode === 'local') all = ls.get(K.leads, []);
    else { const f = await firebase(); const s = await f.db.collection('leads').orderBy('createdMs', 'desc').get(); all = s.docs.map(d => {const {createdAt, ...l} = d.data(); return {...l, id:d.id};}); }
    return all.sort((a, b) => b.createdMs - a.createdMs);   // latest first
  }
  async function setLeadStatus(id, status){
    const patch = {status, completedMs: status === 'complete' ? Date.now() : null};
    if (mode === 'local'){ const all = ls.get(K.leads, []); const l = all.find(x => x.id === id); if (l) Object.assign(l, patch); ls.set(K.leads, all); return patch; }
    const f = await firebase(); await f.db.collection('leads').doc(id).update(patch); return patch;
  }
  async function deleteLead(id){
    if (mode === 'local'){ ls.set(K.leads, ls.get(K.leads, []).filter(l => l.id !== id)); return; }
    const f = await firebase(); await f.db.collection('leads').doc(id).delete();
  }

  /* ----- news ("חדשות") ----- */
  // Public: published posts only (Firestore rules allow nothing else). Admin (all=true): every saved post. Newest first.
  async function listNews(all){
    let list;
    if (mode === 'local') list = ls.get(K.news, []);
    else {
      const f = await firebase(); let q = f.db.collection('news');
      if (!all) q = q.where('status', '==', 'published');   // equality only: no composite index needed
      const s = await q.get(); list = s.docs.map(d => ({...d.data(), id:d.id}));
    }
    if (!all) list = list.filter(n => n.status === 'published');
    return list.sort((a, b) => (b.dateMs||0) - (a.dateMs||0));
  }
  async function saveNews(n){
    n = {...clone(n), updatedMs: Date.now()};
    if (mode === 'local'){ const all = ls.get(K.news, []).filter(x => x.id !== n.id); all.push(n); ls.set(K.news, all); return n; }
    const {id, ...doc} = n; const f = await firebase(); await f.db.collection('news').doc(id).set(doc); return n;
  }

  /* ----- admin login ----- */
  async function currentAdmin(){
    if (mode === 'local') return ls.get(K.admin, null);
    const u = await authReady(); return u ? {user: u.email} : null;   // Firebase keeps the session: auto-login on return
  }
  async function login(user, pass){
    if (mode === 'local'){
      if (String(user).trim().toLowerCase() !== LOCAL_ADMIN.user || pass !== LOCAL_ADMIN.pass) throw new Error('שם משתמש או סיסמה שגויים');
      const a = {user: LOCAL_ADMIN.user}; ls.set(K.admin, a); return a;
    }
    const email = adminEmail(user); if (!email) throw new Error('שם משתמש או סיסמה שגויים');
    const f = await withAuth();
    try { await f.auth.setPersistence('local'); const c = await f.auth.signInWithEmailAndPassword(email, pass); return {user: c.user.email}; }
    catch(e){ throw new Error(/network/i.test(e.code||'') ? 'אין חיבור לשרת. נסו שוב.' : 'שם משתמש או סיסמה שגויים'); }
  }
  async function logout(){ if (mode === 'local') ls.del(K.admin); else { const f = await withAuth(); await f.auth.signOut(); } }

  return {mode, demoLogin: mode === 'local' ? LOCAL_ADMIN : null, loadCatalog, cachedCatalog, saveCatalog, placeOrder, listOrders, setOrderStatus, updateOrder, deleteOrder, loadSuppliers, saveSuppliers, addLead, listLeads, setLeadStatus, deleteLead, listNews, saveNews, currentAdmin, login, logout};
})();
