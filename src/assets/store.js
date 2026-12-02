/* ---------- data store (catalogue, orders, admin login) ----------
   One place for everything the site reads or writes beyond data.js, so the backend can change
   without touching the views. Two backends share the same async API:
   - 'firebase': Firestore + Firebase Auth, used when assets/firebase-config.js sets PITSTOP_FIREBASE.
   - 'local': demo mode, everything in this browser's localStorage (no shared data between visitors).
   Collections (Firestore) / keys (local):
     products   {...product fields from data.js, order}      pitstop-db.products
     categories {name, icon, order}  (doc id = category key) pitstop-db.cats
     orders     {number, createdMs, status, customer, items, totals, payment}  pitstop-orders
   data.js stays the seed: until the admin saves anything, the catalogue is data.js as shipped.
   Classic script (no import/export): build.mjs evals it together with data.js and app.js. */
const Store = (() => {
  const CFG = (typeof window !== 'undefined' && window.PITSTOP_FIREBASE && window.PITSTOP_FIREBASE.apiKey) ? window.PITSTOP_FIREBASE : null;
  const mode = CFG ? 'firebase' : 'local';
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const LOCAL_ADMIN = {user:'avi', pass:'1234'};   // demo mode only: data never leaves this browser
  const K = {db:'pitstop-db', orders:'pitstop-orders', cache:'pitstop-catalog-cache', admin:'pitstop-admin'};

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
  async function deleteOrder(id){
    if (mode === 'local'){ ls.set(K.orders, ls.get(K.orders, []).filter(o => o.id !== id)); return; }
    const f = await firebase(); await f.db.collection('orders').doc(id).delete();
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

  return {mode, demoLogin: mode === 'local' ? LOCAL_ADMIN : null, loadCatalog, cachedCatalog, saveCatalog, placeOrder, listOrders, setOrderStatus, deleteOrder, currentAdmin, login, logout};
})();
