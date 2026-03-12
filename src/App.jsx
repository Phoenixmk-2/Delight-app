import { useState, useEffect } from "react";
import { Search, MapPin, Clock, Star, ShoppingCart, Plus, Minus, X, Truck, ArrowLeft, CheckCircle } from "lucide-react";

const C = {
  orange: '#FF6500', orangeLight: '#FFF3EB', orangeMid: '#FFD4B3',
  dark: '#111111', mid: '#555555', muted: '#999999',
  border: '#E8E8E8', bg: '#F7F7F7', white: '#FFFFFF',
  green: '#22C55E', red: '#EF4444', blue: '#3B82F6',
};
const S = {
  card: { background: C.white, borderRadius: 16, boxShadow: '0 2px 20px rgba(0,0,0,0.07)', overflow: 'hidden' },
  btn: { background: C.orange, color: C.white, border: 'none', borderRadius: 12, padding: '12px 24px', fontWeight: 700, cursor: 'pointer', fontSize: 15, transition: 'opacity 0.2s' },
  btnOut: { background: 'transparent', color: C.orange, border: `2px solid ${C.orange}`, borderRadius: 12, padding: '10px 22px', fontWeight: 700, cursor: 'pointer', fontSize: 14 },
  input: { width: '100%', border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '12px 16px', fontSize: 15, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' },
  badge: { background: C.orangeLight, color: C.orange, borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700, display: 'inline-block' },
};
const naira = n => `₦${Number(n).toLocaleString()}`;

const RESTAURANTS = [
  { id: 1, name: "SBTS Campus Bites", category: "Local & Rice", rating: 4.5, deliveryTime: "20–30", fee: 500, emoji: "🍛", tag: "Rice", description: "Student favorites, always fresh and affordable.", open: true },
  { id: 2, name: "Modaa's Kitchen", category: "Traditional", rating: 4.8, deliveryTime: "25–40", fee: 300, emoji: "🍲", tag: "Soup", description: "Authentic Enugu home cooking you can't resist.", open: true },
  { id: 3, name: "DBI Royal Bar & Grill", category: "Grill & Drinks", rating: 4.3, deliveryTime: "30–45", fee: 700, emoji: "🥩", tag: "Grill", description: "Premium grills, cold drinks, premium vibes.", open: true },
  { id: 4, name: "ICBM City Chop House", category: "Fast Food", rating: 4.1, deliveryTime: "15–25", fee: 400, emoji: "🍗", tag: "Fast Food", description: "Quick chops for your busiest days.", open: true },
  { id: 5, name: "Enugu Night Bites", category: "Snacks & Late Night", rating: 4.6, deliveryTime: "20–35", fee: 350, emoji: "🌙", tag: "Night", description: "We run till midnight. No excuses for hunger.", open: false },
];

const MENU = {
  1: { categories: ["Rice", "Drinks"], items: [
    { id: 101, name: "Jollof Rice", price: 1500, desc: "Party-style smoky jollof with chicken", cat: "Rice", emoji: "🍛", popular: true },
    { id: 102, name: "Fried Rice", price: 1500, desc: "Vegetable fried rice with grilled chicken", cat: "Rice", emoji: "🍚", popular: true },
    { id: 103, name: "White Rice & Stew", price: 1200, desc: "Plain rice with rich tomato stew", cat: "Rice", emoji: "🍽️", popular: false },
    { id: 104, name: "Soft Drink", price: 300, desc: "Coke, Fanta, Sprite — chilled", cat: "Drinks", emoji: "🥤", popular: false },
    { id: 105, name: "Table Water", price: 150, desc: "Cold bottled water", cat: "Drinks", emoji: "💧", popular: false },
  ]},
  2: { categories: ["Traditional", "Soup", "Drinks"], items: [
    { id: 201, name: "Okpa", price: 600, desc: "Fresh Enugu okpa, leaf-wrapped and steaming", cat: "Traditional", emoji: "🟤", popular: true },
    { id: 202, name: "Achicha", price: 800, desc: "Dried cocoyam with ugba and smoked fish", cat: "Traditional", emoji: "🫙", popular: false },
    { id: 203, name: "Fufu & Ofe Onugbu", price: 1800, desc: "Pounded fufu with bitter leaf soup & assorted", cat: "Soup", emoji: "🍲", popular: true },
    { id: 204, name: "Catfish Pepper Soup", price: 1500, desc: "Hot catfish in spiced broth. Not for the weak.", cat: "Soup", emoji: "🌶️", popular: true },
    { id: 205, name: "Soft Drink", price: 300, desc: "Cold drinks to cool the heat", cat: "Drinks", emoji: "🥤", popular: false },
  ]},
  3: { categories: ["Grill", "Soup", "Drinks"], items: [
    { id: 301, name: "Beef Suya", price: 1200, desc: "Charcoal-grilled suya strips, perfectly spiced", cat: "Grill", emoji: "🥩", popular: true },
    { id: 302, name: "Chicken Suya", price: 1000, desc: "Grilled chicken with yaji spice", cat: "Grill", emoji: "🍗", popular: false },
    { id: 303, name: "Goat Pepper Soup", price: 1800, desc: "Rich goat meat pepper soup, Enugu-style", cat: "Soup", emoji: "🌶️", popular: true },
    { id: 304, name: "Beer", price: 700, desc: "Star, Heineken, Gulder — ice cold", cat: "Drinks", emoji: "🍺", popular: true },
    { id: 305, name: "Soft Drink", price: 300, desc: "Chilled sodas", cat: "Drinks", emoji: "🥤", popular: false },
  ]},
  4: { categories: ["Rice", "Chops", "Drinks"], items: [
    { id: 401, name: "Jollof Rice", price: 1300, desc: "Fast and flavorful jollof rice", cat: "Rice", emoji: "🍛", popular: true },
    { id: 402, name: "Fried Rice", price: 1300, desc: "Quick fried rice with scrambled eggs", cat: "Rice", emoji: "🍚", popular: false },
    { id: 403, name: "Puff Puff", price: 400, desc: "Golden fried dough balls, perfectly sweet", cat: "Chops", emoji: "🟡", popular: true },
    { id: 404, name: "Meat Pie", price: 500, desc: "Flaky pastry with seasoned meat filling", cat: "Chops", emoji: "🥧", popular: true },
    { id: 405, name: "Soft Drink", price: 250, desc: "Various cold drinks", cat: "Drinks", emoji: "🥤", popular: false },
  ]},
  5: { categories: ["Grill", "Traditional", "Drinks"], items: [
    { id: 501, name: "Night Suya", price: 900, desc: "Late-night suya, well spiced and hot", cat: "Grill", emoji: "🥩", popular: true },
    { id: 502, name: "Okpa", price: 500, desc: "Midnight okpa to keep you going", cat: "Traditional", emoji: "🟤", popular: false },
    { id: 503, name: "Pepper Soup", price: 1200, desc: "Late night pepper soup, the real deal", cat: "Traditional", emoji: "🌶️", popular: true },
    { id: 504, name: "Beer", price: 600, desc: "Cold beers for the night crowd", cat: "Drinks", emoji: "🍺", popular: true },
    { id: 505, name: "Soft Drink", price: 250, desc: "Standard cold drinks", cat: "Drinks", emoji: "🥤", popular: false },
  ]},
};

const CATS = ["All","Rice","Soup","Grill","Traditional","Fast Food","Night"];

// ─── NAVBAR ─────────────────────────────────────────────
function Navbar({ page, setPage, cart, setCartOpen }) {
  const count = cart.reduce((s,i) => s + i.qty, 0);
  return (
    <nav style={{ background: C.white, borderBottom: `1px solid ${C.border}`, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div onClick={() => setPage('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ background: C.orange, borderRadius: 10, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🍽️</div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: C.dark, lineHeight: 1.1 }}>Delight</div>
            <div style={{ fontSize: 10, color: C.muted }}>Food Delivery · Enugu</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {[['home','Home'],['restaurants','Restaurants'],['partner','Partner With Us'],['rider','Become a Rider']].map(([p,l]) => (
            <button key={p} onClick={() => setPage(p)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13.5, fontWeight: 500, color: page===p ? C.orange : C.mid, padding: '6px 12px', borderRadius: 8, transition: 'color 0.2s' }}>{l}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button onClick={() => setPage('admin')} style={{ ...S.btnOut, padding: '8px 14px', fontSize: 12 }}>Admin ⚙️</button>
          <button onClick={() => setCartOpen(true)} style={{ position: 'relative', background: C.orange, border: 'none', borderRadius: 12, width: 44, height: 44, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingCart size={18} color={C.white} />
            {count > 0 && <span style={{ position: 'absolute', top: -6, right: -6, background: C.dark, color: C.white, borderRadius: '50%', width: 20, height: 20, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{count}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── RESTAURANT CARD ────────────────────────────────────
function RCard({ r, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...S.card, cursor: 'pointer', transform: h ? 'translateY(-5px)' : 'none', transition: 'all 0.25s', boxShadow: h ? '0 12px 40px rgba(0,0,0,0.14)' : S.card.boxShadow }}>
      <div style={{ height: 160, background: 'linear-gradient(135deg, #1a1a1a, #2d1a0a)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ fontSize: 66 }}>{r.emoji}</div>
        {!r.open && <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 13, background: 'rgba(0,0,0,0.6)', padding: '6px 18px', borderRadius: 20 }}>Closed Now</span>
        </div>}
        <div style={{ position: 'absolute', top: 12, left: 12 }}><span style={S.badge}>{r.tag}</span></div>
        <div style={{ position: 'absolute', top: 12, right: 12, background: C.white, borderRadius: 10, padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Star size={12} fill={C.orange} color={C.orange} /><span style={{ fontSize: 12, fontWeight: 800, color: C.orange }}>{r.rating}</span>
        </div>
      </div>
      <div style={{ padding: '16px 20px 20px' }}>
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 16, marginBottom: 5 }}>{r.name}</h3>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 12, lineHeight: 1.5 }}>{r.description}</p>
        <div style={{ display: 'flex', gap: 16, fontSize: 12.5, color: C.mid }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} color={C.orange} />{r.deliveryTime} min</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Truck size={12} color={C.orange} />{naira(r.fee)} delivery</span>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ──────────────────────────────────────────
function HomePage({ setPage, setRestaurant }) {
  const [q, setQ] = useState('');
  const [activeCat, setActiveCat] = useState('All');

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0d0d0d 0%, #2b1500 100%)', padding: '90px 20px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 450, height: 450, borderRadius: '50%', background: `radial-gradient(circle, ${C.orange}30 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, left: 50, width: 300, height: 300, borderRadius: '50%', background: `radial-gradient(circle, ${C.orange}18 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{ ...S.badge, marginBottom: 20, fontSize: 13 }}>📍 Delivering across Enugu, Nigeria</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(38px, 6vw, 68px)', fontWeight: 800, color: C.white, lineHeight: 1.08, marginBottom: 20 }}>
            Good food.<br /><span style={{ color: C.orange }}>Fast delivery.</span><br />No compromise.
          </h1>
          <p style={{ fontSize: 18, color: '#aaa', marginBottom: 44, maxWidth: 480, margin: '0 auto 44px' }}>
            Order from the best restaurants and bars in Enugu. Hot, fresh, at your door.
          </p>
          <div style={{ maxWidth: 560, margin: '0 auto', background: C.white, borderRadius: 16, padding: 8, display: 'flex', gap: 8, boxShadow: '0 12px 60px rgba(0,0,0,0.35)' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px' }}>
              <Search size={18} color={C.muted} /><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&setPage('restaurants')} placeholder="Search restaurants or food..." style={{ border: 'none', outline: 'none', width: '100%', fontSize: 15, fontFamily: 'inherit' }} />
            </div>
            <button onClick={() => setPage('restaurants')} style={{ ...S.btn, borderRadius: 10 }}>Find Food</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 52 }}>
            {[['5+','Restaurants'],['1,000+','Orders Delivered'],['30 min','Avg Delivery']].map(([v,l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 30, fontWeight: 800, color: C.orange }}>{v}</div>
                <div style={{ fontSize: 12.5, color: '#777', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '40px 20px 0', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 18 }}>Browse by Category</h2>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 6 }}>
          {CATS.map(cat => (
            <button key={cat} onClick={() => setActiveCat(cat)} style={{ whiteSpace: 'nowrap', padding: '10px 22px', borderRadius: 50, border: `2px solid ${activeCat===cat?C.orange:C.border}`, background: activeCat===cat?C.orange:C.white, color: activeCat===cat?C.white:C.dark, fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section style={{ padding: '32px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800 }}>Featured Restaurants</h2>
          <button onClick={() => setPage('restaurants')} style={{ ...S.btnOut, padding: '8px 16px', fontSize: 13 }}>View All →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 22 }}>
          {RESTAURANTS.map(r => <RCard key={r.id} r={r} onClick={() => { setRestaurant(r); setPage('menu'); }} />)}
        </div>
      </section>

      {/* Popular Dishes */}
      <section style={{ background: C.bg, padding: '50px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 22 }}>Popular Dishes</h2>
          <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
            {[{n:'Jollof Rice',e:'🍛',p:'₦1,200+',t:'Bestseller'},{n:'Suya',e:'🥩',p:'₦900+',t:'Hot 🔥'},{n:'Fufu & Soup',e:'🍲',p:'₦1,800+',t:'Traditional'},{n:'Pepper Soup',e:'🌶️',p:'₦1,200+',t:'Spicy'},{n:'Okpa',e:'🟤',p:'₦500+',t:'Local'},{n:'Puff Puff',e:'🟡',p:'₦400+',t:'Snack'}].map(f => (
              <div key={f.n} onClick={() => setPage('restaurants')} style={{ minWidth: 138, ...S.card, cursor: 'pointer', textAlign: 'center', padding: '22px 16px', flexShrink: 0 }}>
                <div style={{ fontSize: 42, marginBottom: 10 }}>{f.e}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 5 }}>{f.n}</div>
                <div style={{ fontSize: 12.5, color: C.orange, fontWeight: 700, marginBottom: 8 }}>{f.p}</div>
                <div style={{ ...S.badge, fontSize: 10 }}>{f.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '64px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>How Delight Works</h2>
        <p style={{ textAlign: 'center', color: C.muted, marginBottom: 48 }}>Order in 3 simple steps</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 28 }}>
          {[{step:'01',icon:'🔍',title:'Browse & Select',desc:'Explore partner restaurants and pick your favorite meals.'},{step:'02',icon:'🛒',title:'Add to Cart',desc:'Add items, review your order, and proceed to checkout.'},{step:'03',icon:'🚴',title:'Fast Delivery',desc:'Our riders bring your food hot and fresh to your door.'}].map(s => (
            <div key={s.step} style={{ textAlign: 'center', padding: '36px 28px', ...S.card }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: C.orange, letterSpacing: 2, marginBottom: 16 }}>STEP {s.step}</div>
              <div style={{ fontSize: 48, marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: C.muted, fontSize: 13.5, lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.orange, padding: '70px 20px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 34, fontWeight: 800, color: C.white, marginBottom: 14 }}>Hungry? Let's fix that.</h2>
        <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 16, marginBottom: 32 }}>Join thousands ordering daily across Enugu.</p>
        <button onClick={() => setPage('restaurants')} style={{ background: C.white, color: C.orange, border: 'none', borderRadius: 14, padding: '16px 36px', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>Order Now →</button>
      </section>

      {/* Footer */}
      <footer style={{ background: C.dark, color: '#aaa', padding: '52px 20px 28px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22, color: C.white, marginBottom: 12 }}>🍽️ Delight</div>
            <p style={{ fontSize: 13, lineHeight: 1.75, color: '#777' }}>Delivering great food across Enugu. We partner with the best restaurants so you never have to leave home hungry.</p>
          </div>
          {[{title:'Company',links:['About Us','How It Works','Careers','Blog']},{title:'Partners',links:['Restaurant Signup','Rider Signup','Advertise','Portal']},{title:'Support',links:['Help Center','Contact Us','Privacy Policy','Terms of Use']}].map(col => (
            <div key={col.title}>
              <div style={{ fontWeight: 700, color: C.white, fontSize: 14, marginBottom: 16 }}>{col.title}</div>
              {col.links.map(l => <div key={l} style={{ fontSize: 13, color: '#666', marginBottom: 10, cursor: 'pointer' }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #1f1f1f', paddingTop: 24, textAlign: 'center', fontSize: 12.5, color: '#555' }}>
          © 2025 Delight Food Delivery Services · Enugu, Nigeria · All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// ─── RESTAURANTS PAGE ────────────────────────────────────
function RestaurantsPage({ setPage, setRestaurant }) {
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('All');
  const filtered = RESTAURANTS.filter(r => {
    const ms = !q || r.name.toLowerCase().includes(q.toLowerCase()) || r.description.toLowerCase().includes(q.toLowerCase());
    const mt = tag === 'All' || r.tag === tag;
    return ms && mt;
  });
  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(135deg, #111, #2b1500)', padding: '48px 20px 52px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 34, fontWeight: 800, color: C.white, marginBottom: 8 }}>Restaurants in Enugu</h1>
          <p style={{ color: '#888', marginBottom: 24 }}>Find your next favorite meal from our partner restaurants</p>
          <div style={{ background: C.white, borderRadius: 12, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, maxWidth: 520 }}>
            <Search size={16} color={C.muted} />
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search restaurants..." style={{ border: 'none', outline: 'none', width: '100%', fontSize: 15, fontFamily: 'inherit' }} />
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 28, overflowX: 'auto', paddingBottom: 4 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setTag(c)} style={{ whiteSpace: 'nowrap', padding: '9px 20px', borderRadius: 50, border: `2px solid ${tag===c?C.orange:C.border}`, background: tag===c?C.orange:C.white, color: tag===c?C.white:C.dark, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>{c}</button>
          ))}
        </div>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>{filtered.length} restaurant{filtered.length!==1?'s':''} found</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 24 }}>
          {filtered.map(r => <RCard key={r.id} r={r} onClick={() => { setRestaurant(r); setPage('menu'); }} />)}
        </div>
        {!filtered.length && <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>🔍</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20 }}>No results found</h3>
          <p style={{ color: C.muted, marginTop: 8 }}>Try a different search or category</p>
        </div>}
      </div>
    </div>
  );
}

// ─── MENU PAGE ───────────────────────────────────────────
function MenuPage({ restaurant: r, cart, setCart, setPage }) {
  const [activeCat, setActiveCat] = useState('All');
  const menu = MENU[r.id];
  const items = activeCat === 'All' ? menu.items : menu.items.filter(i => i.cat === activeCat);
  const addItem = item => setCart(prev => {
    const ex = prev.find(c => c.id === item.id);
    if (ex) return prev.map(c => c.id===item.id ? {...c,qty:c.qty+1} : c);
    return [...prev, {...item, qty:1, restaurantId:r.id, restaurantName:r.name}];
  });
  const removeItem = id => setCart(prev => prev.map(c => c.id===id ? {...c,qty:c.qty-1} : c).filter(c=>c.qty>0));
  const getQty = id => cart.find(c=>c.id===id)?.qty || 0;
  const cartTotal = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const cartCount = cart.reduce((s,i) => s+i.qty, 0);

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(135deg, #111, #2b1500)', padding: '36px 20px 52px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <button onClick={() => setPage('restaurants')} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8, padding: '8px 14px', color: C.white, cursor: 'pointer', fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
            <ArrowLeft size={14} /> Back to Restaurants
          </button>
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ fontSize: 70, background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '16px 22px', lineHeight: 1 }}>{r.emoji}</div>
            <div>
              <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 30, fontWeight: 800, color: C.white, marginBottom: 8 }}>{r.name}</h1>
              <p style={{ color: '#aaa', fontSize: 14, marginBottom: 16 }}>{r.description}</p>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                <span style={{ color: C.orange, fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 5 }}><Star size={14} fill={C.orange} />{r.rating} Rating</span>
                <span style={{ color: '#aaa', fontSize: 14, display: 'flex', alignItems: 'center', gap: 5 }}><Clock size={14} />{r.deliveryTime} min</span>
                <span style={{ color: '#aaa', fontSize: 14, display: 'flex', alignItems: 'center', gap: 5 }}><Truck size={14} />{naira(r.fee)} delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px 100px' }}>
        <div style={{ display: 'flex', gap: 28, marginTop: -20, alignItems: 'flex-start' }}>
          {/* Menu items */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: C.white, borderRadius: 14, padding: '10px 14px', display: 'flex', gap: 8, marginBottom: 24, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', overflowX: 'auto' }}>
              {['All', ...menu.categories].map(cat => (
                <button key={cat} onClick={() => setActiveCat(cat)} style={{ whiteSpace: 'nowrap', padding: '8px 18px', borderRadius: 50, border: 'none', background: activeCat===cat ? C.orange : C.bg, color: activeCat===cat ? C.white : C.dark, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>{cat}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {items.map(item => {
                const qty = getQty(item.id);
                return (
                  <div key={item.id} style={{ ...S.card, padding: '20px 22px', display: 'flex', gap: 18, alignItems: 'center' }}>
                    <div style={{ fontSize: 46, flexShrink: 0 }}>{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 15.5 }}>{item.name}</h3>
                        {item.popular && <span style={{ ...S.badge, fontSize: 10, padding: '3px 9px' }}>⭐ Popular</span>}
                      </div>
                      <p style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>{item.desc}</p>
                      <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: C.orange, fontSize: 17 }}>{naira(item.price)}</span>
                    </div>
                    <div style={{ flexShrink: 0 }}>
                      {qty === 0 ? (
                        <button onClick={() => addItem(item)} style={{ ...S.btn, padding: '10px 22px', fontSize: 14 }}>+ Add</button>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <button onClick={() => removeItem(item.id)} style={{ width: 34, height: 34, borderRadius: '50%', border: `2px solid ${C.orange}`, background: 'transparent', color: C.orange, cursor: 'pointer', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                          <span style={{ fontWeight: 800, minWidth: 22, textAlign: 'center', fontSize: 16 }}>{qty}</span>
                          <button onClick={() => addItem(item)} style={{ width: 34, height: 34, borderRadius: '50%', background: C.orange, border: 'none', color: C.white, cursor: 'pointer', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky cart desktop */}
          {cartCount > 0 && (
            <div style={{ width: 310, flexShrink: 0, position: 'sticky', top: 80 }}>
              <div style={{ ...S.card, padding: 22 }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 16, marginBottom: 18, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>Your Order</h3>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: 12.5, color: C.orange, fontWeight: 700 }}>{naira(item.price)}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button onClick={() => removeItem(item.id)} style={{ width: 26, height: 26, borderRadius: '50%', border: `1.5px solid ${C.orange}`, background: 'transparent', color: C.orange, cursor: 'pointer', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                      <span style={{ fontWeight: 800, fontSize: 14 }}>{item.qty}</span>
                      <button onClick={() => addItem(item)} style={{ width: 26, height: 26, borderRadius: '50%', background: C.orange, border: 'none', color: C.white, cursor: 'pointer', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                    </div>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: C.mid, marginBottom: 7 }}><span>Subtotal</span><span>{naira(cartTotal)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: C.mid, marginBottom: 16 }}><span>Delivery</span><span>{naira(r.fee)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 17, marginBottom: 16 }}><span>Total</span><span style={{ color: C.orange }}>{naira(cartTotal + r.fee)}</span></div>
                  <button onClick={() => setPage('checkout')} style={{ ...S.btn, width: '100%', borderRadius: 10, padding: '13px' }}>Checkout →</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile sticky bar */}
      {cartCount > 0 && (
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 20px 20px', background: 'linear-gradient(to top, white 70%, transparent)', zIndex: 50 }}>
          <button onClick={() => setPage('cart')} style={{ ...S.btn, width: '100%', borderRadius: 14, padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 15 }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 8, padding: '4px 10px', fontWeight: 800 }}>{cartCount}</span>
            <span style={{ fontWeight: 800 }}>View Cart</span>
            <span style={{ fontWeight: 800 }}>{naira(cartTotal)}</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── CART PAGE ───────────────────────────────────────────
function CartPage({ cart, setCart, setPage, restaurant }) {
  const subtotal = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const fee = restaurant?.fee || 500;
  if (!cart.length) return (
    <div style={{ minHeight: '75vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
      <div style={{ fontSize: 72, marginBottom: 20 }}>🛒</div>
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 26, marginBottom: 12 }}>Your cart is empty</h2>
      <p style={{ color: C.muted, marginBottom: 28 }}>Add items from a restaurant to get started</p>
      <button onClick={() => setPage('restaurants')} style={S.btn}>Browse Restaurants</button>
    </div>
  );
  return (
    <div style={{ background: C.bg, minHeight: '100vh', padding: '36px 20px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <button onClick={() => setPage('menu')} style={{ background: 'none', border: 'none', color: C.orange, cursor: 'pointer', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 22 }}><ArrowLeft size={14} /> Continue Shopping</button>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, marginBottom: 24 }}>Your Cart</h1>
        <div style={{ ...S.card, padding: 24, marginBottom: 20 }}>
          {cart.map((item,idx) => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 18, marginBottom: idx<cart.length-1?18:0, borderBottom: idx<cart.length-1?`1px solid ${C.border}`:'none' }}>
              <div style={{ fontSize: 38 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</div>
                <div style={{ fontSize: 12.5, color: C.muted }}>{item.restaurantName}</div>
                <div style={{ fontWeight: 800, color: C.orange, marginTop: 4 }}>{naira(item.price)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button onClick={() => setCart(prev => prev.map(c=>c.id===item.id?{...c,qty:c.qty-1}:c).filter(c=>c.qty>0))} style={{ width: 34, height: 34, borderRadius: '50%', border: `2px solid ${C.orange}`, background: 'transparent', color: C.orange, cursor: 'pointer', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                <span style={{ fontWeight: 800, minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                <button onClick={() => setCart(prev => prev.map(c=>c.id===item.id?{...c,qty:c.qty+1}:c))} style={{ width: 34, height: 34, borderRadius: '50%', background: C.orange, border: 'none', color: C.white, cursor: 'pointer', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
              </div>
              <button onClick={() => setCart(prev=>prev.filter(c=>c.id!==item.id))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.muted, padding: 4 }}><X size={18} /></button>
            </div>
          ))}
        </div>
        <div style={{ ...S.card, padding: 26 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: C.mid, marginBottom: 10 }}><span>Subtotal</span><span>{naira(subtotal)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: C.mid, marginBottom: 20, paddingBottom: 20, borderBottom: `2px solid ${C.border}` }}><span>Delivery Fee</span><span>{naira(fee)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 20, marginBottom: 24 }}><span>Total</span><span style={{ color: C.orange }}>{naira(subtotal+fee)}</span></div>
          <button onClick={() => setPage('checkout')} style={{ ...S.btn, width: '100%', padding: '15px', fontSize: 16 }}>Proceed to Checkout →</button>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ───────────────────────────────────────
function CheckoutPage({ cart, restaurant, setPage, setOrderId }) {
  const [form, setForm] = useState({ name:'', phone:'', address:'', payment:'cash' });
  const [done, setDone] = useState(false);
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const fee = restaurant?.fee || 500;

  const submit = () => {
    if (!form.name || !form.phone || !form.address) { alert('Please fill all required fields'); return; }
    setOrderId('DLT-' + Math.floor(Math.random()*90000+10000));
    setDone(true);
    setTimeout(() => setPage('tracking'), 1600);
  };

  if (done) return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
      <div style={{ fontSize: 72 }}>✅</div>
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, color: C.green }}>Order Confirmed!</h2>
      <p style={{ color: C.muted }}>Redirecting to tracking...</p>
    </div>
  );

  return (
    <div style={{ background: C.bg, minHeight: '100vh', padding: '36px 20px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Checkout</h1>
        <div style={{ ...S.card, padding: 28, marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, marginBottom: 22 }}>Delivery Details</h3>
          {[['Full Name','name','John Doe'],['Phone Number','phone','080XXXXXXXX'],['Delivery Address','address','Your address in Enugu']].map(([l,k,ph]) => (
            <div key={k} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 700, color: C.mid, display: 'block', marginBottom: 6 }}>{l} *</label>
              <input style={S.input} placeholder={ph} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} />
            </div>
          ))}
        </div>
        <div style={{ ...S.card, padding: 28, marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, marginBottom: 20 }}>Payment Method</h3>
          {[['cash','💵','Cash on Delivery'],['transfer','🏦','Bank Transfer'],['card','💳','Card Payment']].map(([val,icon,label]) => (
            <div key={val} onClick={() => setForm({...form,payment:val})} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 12, border: `2px solid ${form.payment===val?C.orange:C.border}`, marginBottom: 10, cursor: 'pointer', background: form.payment===val?C.orangeLight:C.white, transition: 'all 0.2s' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${form.payment===val?C.orange:C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {form.payment===val && <div style={{ width: 10, height: 10, borderRadius: '50%', background: C.orange }} />}
              </div>
              <span style={{ fontSize: 15 }}>{icon}</span>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{label}</span>
            </div>
          ))}
        </div>
        <div style={{ ...S.card, padding: 24, marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, marginBottom: 16, fontSize: 15 }}>Order Summary</h3>
          {cart.map(i => <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: C.mid, marginBottom: 8 }}><span>{i.name} ×{i.qty}</span><span>{naira(i.price*i.qty)}</span></div>)}
          <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 14, paddingTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: C.mid, marginBottom: 7 }}><span>Delivery</span><span>{naira(fee)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 18 }}><span>Total</span><span style={{ color: C.orange }}>{naira(subtotal+fee)}</span></div>
          </div>
        </div>
        <button onClick={submit} style={{ ...S.btn, width: '100%', padding: '16px', fontSize: 16 }}>Place Order 🎉</button>
      </div>
    </div>
  );
}

// ─── ORDER TRACKING PAGE ─────────────────────────────────
function TrackingPage({ orderId }) {
  const [step, setStep] = useState(0);
  const [riderX, setRiderX] = useState(5);

  useEffect(() => {
    if (step < 3) {
      const t = setTimeout(() => setStep(s => s+1), 4200);
      return () => clearTimeout(t);
    }
  }, [step]);

  useEffect(() => {
    if (step === 2) {
      const iv = setInterval(() => setRiderX(x => x >= 78 ? 78 : x + 0.8), 80);
      return () => clearInterval(iv);
    }
  }, [step]);

  const steps = [
    { icon: '📋', label: 'Order Received', desc: 'Your order has been placed successfully' },
    { icon: '👨‍🍳', label: 'Preparing Your Food', desc: 'The restaurant is preparing your order' },
    { icon: '🚴', label: 'Out for Delivery', desc: 'Your rider has picked up the order' },
    { icon: '🏠', label: 'Delivered!', desc: 'Your food has arrived. Enjoy!' },
  ];

  return (
    <div style={{ background: C.bg, minHeight: '100vh', padding: '36px 20px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Track Your Order</h1>
        <p style={{ color: C.muted, marginBottom: 28, fontSize: 14 }}>Order ID: <strong style={{ color: C.orange }}>{orderId}</strong></p>

        {/* Map sim */}
        <div style={{ ...S.card, marginBottom: 24, overflow: 'hidden' }}>
          <div style={{ height: 200, background: 'linear-gradient(180deg, #d4edda 0%, #b8dbc0 40%, #a0c8aa 100%)', position: 'relative', overflow: 'hidden' }}>
            {[30,120,240,380,520,660].map((x,i) => (
              <div key={i} style={{ position: 'absolute', bottom: '38%', left: x, width: 28+i*6, height: 35+i*12, background: `hsl(${190+i*18},25%,55%)`, borderRadius: '4px 4px 0 0' }} />
            ))}
            <div style={{ position: 'absolute', bottom: '32%', left: 0, right: 0, height: 46, background: '#8d9ea8', opacity: 0.75 }} />
            <div style={{ position: 'absolute', bottom: 'calc(32% + 20px)', left: 0, right: 0, height: 4, background: 'rgba(255,255,255,0.5)' }} />
            <div style={{ position: 'absolute', bottom: 'calc(32% + 8px)', left: `${riderX}%`, transition: 'left 0.08s linear', fontSize: 26 }}>🏍️</div>
            <div style={{ position: 'absolute', bottom: 'calc(32% + 6px)', right: '10%', fontSize: 26 }}>🏠</div>
            <div style={{ position: 'absolute', top: 14, left: 14, background: C.white, borderRadius: 12, padding: '9px 16px', boxShadow: '0 3px 14px rgba(0,0,0,0.12)' }}>
              <div style={{ fontSize: 10.5, color: C.muted, marginBottom: 2 }}>Estimated arrival</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: C.orange }}>{step<3 ? `${Math.max(2,16-step*5)} min` : 'Arrived! 🎉'}</div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div style={{ ...S.card, padding: 28, marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, marginBottom: 24 }}>Delivery Status</h3>
          {steps.map((s,i) => (
            <div key={i} style={{ display: 'flex', gap: 18 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 46, height: 46, borderRadius: '50%', background: i<=step ? C.orange : C.border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: i<step?18:20, color: i<step?C.white:'inherit', fontWeight: 800, flexShrink: 0, transition: 'all 0.5s' }}>
                  {i < step ? '✓' : s.icon}
                </div>
                {i < steps.length-1 && <div style={{ width: 2, flex: 1, minHeight: 28, background: i<step?C.orange:C.border, margin: '5px 0', transition: 'all 0.5s' }} />}
              </div>
              <div style={{ flex: 1, paddingTop: 10, paddingBottom: 28 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: i<=step?C.dark:C.muted }}>{s.label}</div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>{s.desc}</div>
                {i===step && step<3 && <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: C.orange, animation: 'blink 1.2s infinite' }} /><span style={{ fontSize: 12, color: C.orange, fontWeight: 700 }}>In Progress</span></div>}
              </div>
            </div>
          ))}
        </div>

        {step===3 && (
          <div style={{ textAlign: 'center', padding: '32px 20px', ...S.card, background: '#f0fdf4', border: `2px solid ${C.green}` }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>🎉</div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22, color: C.green, marginBottom: 8 }}>Order Delivered!</h3>
            <p style={{ color: C.muted, marginBottom: 20 }}>Enjoy your meal! How was your experience?</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
              {[1,2,3,4,5].map(n => <span key={n} style={{ fontSize: 30, cursor: 'pointer' }}>⭐</span>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PARTNER PAGE ────────────────────────────────────────
function PartnerPage() {
  const [form, setForm] = useState({rName:'',owner:'',phone:'',email:'',food:'',city:''});
  const [done, setDone] = useState(false);
  if (done) return (
    <div style={{ minHeight:'75vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding: 40 }}>
      <div style={{ fontSize:64, marginBottom:20 }}>🎉</div>
      <h2 style={{ fontFamily:'Syne, sans-serif', fontSize:28, fontWeight:800, color:C.orange }}>Application Received!</h2>
      <p style={{ color:C.muted, marginTop:8, maxWidth:400 }}>Our team will review and reach out within 24–48 hours. Welcome to the Delight family.</p>
    </div>
  );
  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(135deg, #111, #2b1500)', padding: '64px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🤝</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 36, fontWeight: 800, color: C.white, marginBottom: 12 }}>Partner with Delight</h1>
        <p style={{ color: '#aaa', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>Reach thousands of hungry customers across Enugu. You cook — we handle delivery.</p>
      </div>
      <div style={{ maxWidth: 620, margin: '40px auto', padding: '0 20px' }}>
        <div style={{ ...S.card, padding: 36 }}>
          <h2 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:22, marginBottom:26 }}>Restaurant Application</h2>
          {[['Restaurant Name','rName','e.g. Sunshine Grill'],['Owner / Manager Name','owner','Full name'],['Phone Number','phone','080XXXXXXXX'],['Email Address','email','your@email.com'],['Food Type','food','e.g. Local dishes, Grill, Fast food'],['City / Area in Enugu','city','e.g. GRA, Independence Layout']].map(([l,k,ph]) => (
            <div key={k} style={{ marginBottom: 18 }}>
              <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>{l}</label>
              <input style={S.input} placeholder={ph} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} />
            </div>
          ))}
          <button onClick={() => setDone(true)} style={{ ...S.btn, width:'100%', padding:'14px', fontSize:15, marginTop:8 }}>Submit Application</button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginTop:28 }}>
          {[['💰','Earn More','Expand your customer base'],['📦','We Deliver','You focus on cooking'],['📊','Live Dashboard','Track orders in real time']].map(([i,t,d]) => (
            <div key={t} style={{ ...S.card, padding:'20px 16px', textAlign:'center' }}>
              <div style={{ fontSize:28, marginBottom:8 }}>{i}</div>
              <div style={{ fontWeight:700, fontSize:13, marginBottom:4 }}>{t}</div>
              <div style={{ fontSize:11.5, color:C.muted }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── RIDER PAGE ──────────────────────────────────────────
function RiderPage() {
  const [form, setForm] = useState({name:'',phone:'',vehicle:'motorcycle',id:''});
  const [done, setDone] = useState(false);
  if (done) return (
    <div style={{ minHeight:'75vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:40 }}>
      <div style={{ fontSize:64, marginBottom:20 }}>🚴</div>
      <h2 style={{ fontFamily:'Syne, sans-serif', fontSize:28, fontWeight:800, color:C.orange }}>Application Submitted!</h2>
      <p style={{ color:C.muted, marginTop:8 }}>We'll verify your details and contact you shortly.</p>
    </div>
  );
  return (
    <div style={{ background: C.bg, minHeight:'100vh' }}>
      <div style={{ background:'linear-gradient(135deg, #111, #2b1500)', padding:'64px 20px', textAlign:'center' }}>
        <div style={{ fontSize:52, marginBottom:16 }}>🚴</div>
        <h1 style={{ fontFamily:'Syne, sans-serif', fontSize:36, fontWeight:800, color:C.white, marginBottom:12 }}>Ride with Delight</h1>
        <p style={{ color:'#aaa', fontSize:16, maxWidth:480, margin:'0 auto' }}>Earn on your own schedule. Make money delivering across Enugu.</p>
      </div>
      <div style={{ maxWidth:580, margin:'40px auto', padding:'0 20px' }}>
        <div style={{ ...S.card, padding:36 }}>
          <h2 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:22, marginBottom:26 }}>Rider Application</h2>
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>Full Name</label>
            <input style={S.input} placeholder="Your full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          </div>
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>Phone Number</label>
            <input style={S.input} placeholder="080XXXXXXXX" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
          </div>
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>Vehicle Type</label>
            <select style={{...S.input}} value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})}>
              <option value="motorcycle">Motorcycle</option>
              <option value="bicycle">Bicycle</option>
              <option value="car">Car</option>
              <option value="tricycle">Tricycle (Keke)</option>
            </select>
          </div>
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>Government ID Number (NIN / Voter ID)</label>
            <input style={S.input} placeholder="Enter ID number" value={form.id} onChange={e=>setForm({...form,id:e.target.value})} />
          </div>
          <div style={{ marginBottom:24 }}>
            <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>Upload ID Document</label>
            <div style={{ border:`2px dashed ${C.border}`, borderRadius:12, padding:'24px', textAlign:'center', cursor:'pointer', color:C.muted, fontSize:14 }}>
              📎 Click to upload ID photo<br /><span style={{ fontSize:12 }}>PNG, JPG — max 5MB</span>
            </div>
          </div>
          <button onClick={() => setDone(true)} style={{ ...S.btn, width:'100%', padding:'14px', fontSize:15 }}>Submit Application</button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginTop:28 }}>
          {[['💸','Earn Per Delivery','Get paid for every order'],['⏰','Flexible Hours','Work when you want'],['🛡️','Rider Protection','We cover you on the road'],['📱','Easy Tracking','Simple app and payouts']].map(([i,t,d]) => (
            <div key={t} style={{ ...S.card, padding:'18px', display:'flex', gap:12, alignItems:'flex-start' }}>
              <span style={{ fontSize:22 }}>{i}</span>
              <div><div style={{ fontWeight:700, fontSize:13, marginBottom:3 }}>{t}</div><div style={{ fontSize:12, color:C.muted }}>{d}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ─────────────────────────────────────
function AdminPage({ setPage }) {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([
    { id:'DLT-10291', customer:'Chukwudi O.', restaurant:'Campus Bites', items:'Jollof Rice ×2', total:3500, status:'delivered', time:'12 min ago' },
    { id:'DLT-10290', customer:'Ngozi A.', restaurant:'Mama Nkechi Kitchen', items:'Fufu & Soup, Okpa', total:2700, status:'on_the_way', time:'18 min ago' },
    { id:'DLT-10289', customer:'Emeka K.', restaurant:'Royal Bar & Grill', items:'Suya ×3, Beer ×2', total:5000, status:'preparing', time:'22 min ago' },
    { id:'DLT-10288', customer:'Adaeze U.', restaurant:'City Chop House', items:'Fried Rice, Puff Puff', total:2100, status:'delivered', time:'45 min ago' },
    { id:'DLT-10287', customer:'Tochukwu N.', restaurant:'Enugu Night Bites', items:'Night Suya, Pepper Soup', total:2400, status:'cancelled', time:'1 hr ago' },
    { id:'DLT-10286', customer:'Ifeoma C.', restaurant:'Mama Nkechi Kitchen', items:'Okpa ×3, Catfish Pepper Soup', total:3300, status:'preparing', time:'1 hr ago' },
  ]);
  const sColors = { delivered:C.green, on_the_way:C.orange, preparing:C.blue, cancelled:C.red, pending:'#F59E0B' };
  const sLabels = { delivered:'Delivered', on_the_way:'On the Way', preparing:'Preparing', cancelled:'Cancelled', pending:'Pending' };
  const tabs = [['orders','📦','Orders'],['restaurants','🍴','Restaurants'],['riders','🚴','Riders'],['add','➕','Add Restaurant'],['stats','📊','Analytics']];
  const riders = [
    { name:'Kalu P.', phone:'0801234567', vehicle:'Motorcycle', status:'active', orders:12, rating:4.8 },
    { name:'Emeka J.', phone:'0809876543', vehicle:'Motorcycle', status:'active', orders:9, rating:4.6 },
    { name:'Chioma N.', phone:'0807654321', vehicle:'Bicycle', status:'idle', orders:5, rating:4.9 },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:C.bg, fontFamily:'inherit' }}>
      {/* Sidebar */}
      <div style={{ width:220, background:C.dark, flexShrink:0, display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'24px 20px', borderBottom:'1px solid #1f1f1f' }}>
          <div style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:20, color:C.white }}>🍽️ Delight</div>
          <div style={{ fontSize:11, color:'#555', marginTop:4 }}>Admin Dashboard</div>
        </div>
        <div style={{ flex:1, paddingTop:8 }}>
          {tabs.map(([id,icon,label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ display:'flex', alignItems:'center', gap:12, width:'100%', padding:'13px 20px', background:tab===id?'#1a1a1a':'transparent', border:'none', cursor:'pointer', color:tab===id?C.orange:'#777', fontWeight:tab===id?700:400, fontSize:14, borderLeft:tab===id?`3px solid ${C.orange}`:'3px solid transparent', textAlign:'left', fontFamily:'inherit' }}>
              <span style={{ fontSize:16 }}>{icon}</span>{label}
            </button>
          ))}
        </div>
        <div style={{ padding:'20px' }}>
          <button onClick={() => setPage('home')} style={{ ...S.btnOut, width:'100%', fontSize:13, color:'#555', borderColor:'#333' }}>← Exit Admin</button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex:1, padding:'32px', overflow:'auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:28 }}>
          <div>
            <h1 style={{ fontFamily:'Syne, sans-serif', fontSize:24, fontWeight:800 }}>{tabs.find(t=>t[0]===tab)?.[2]}</h1>
            <p style={{ color:C.muted, fontSize:13 }}>Wednesday, 11 March 2025 · Enugu, Nigeria</p>
          </div>
          <div style={{ ...S.badge, padding:'8px 16px', display:'flex', alignItems:'center', gap:6 }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:C.green }} />Live
          </div>
        </div>

        {/* ORDERS TAB */}
        {tab==='orders' && <>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(150px, 1fr))', gap:16, marginBottom:24 }}>
            {[['📦','1,247','Total Orders','+12%'],['💰','₦2.4M','Revenue','+8%'],['🚴','3','Active Riders',''],['🍴','5','Restaurants','']].map(([ic,v,l,d]) => (
              <div key={l} style={{ ...S.card, padding:'20px 18px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
                  <span style={{ fontSize:24 }}>{ic}</span>
                  {d && <span style={{ fontSize:11, background:'#dcfce7', color:'#16a34a', borderRadius:20, padding:'2px 8px', fontWeight:700 }}>{d}</span>}
                </div>
                <div style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:24 }}>{v}</div>
                <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ ...S.card, overflow:'hidden' }}>
            <div style={{ padding:'18px 24px', borderBottom:`1px solid ${C.border}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:16 }}>Recent Orders</h3>
              <select style={{ border:`1px solid ${C.border}`, borderRadius:8, padding:'6px 12px', fontSize:12.5, outline:'none', fontFamily:'inherit' }}>
                <option>All Status</option><option>Delivered</option><option>Preparing</option><option>On the Way</option>
              </select>
            </div>
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:C.bg }}>
                    {['Order ID','Customer','Restaurant','Items','Total','Status','Time','Action'].map(h => (
                      <th key={h} style={{ padding:'11px 16px', textAlign:'left', fontSize:11.5, fontWeight:800, color:C.muted, whiteSpace:'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} style={{ borderTop:`1px solid ${C.border}` }}>
                      <td style={{ padding:'13px 16px', fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:13, color:C.orange }}>{o.id}</td>
                      <td style={{ padding:'13px 16px', fontSize:13.5, fontWeight:600 }}>{o.customer}</td>
                      <td style={{ padding:'13px 16px', fontSize:13, color:C.mid }}>{o.restaurant}</td>
                      <td style={{ padding:'13px 16px', fontSize:12.5, color:C.muted, maxWidth:130 }}>{o.items}</td>
                      <td style={{ padding:'13px 16px', fontWeight:800, fontSize:13.5, color:C.orange }}>{naira(o.total)}</td>
                      <td style={{ padding:'13px 16px' }}><span style={{ background:sColors[o.status]+'22', color:sColors[o.status], borderRadius:20, padding:'4px 12px', fontSize:11.5, fontWeight:800 }}>{sLabels[o.status]}</span></td>
                      <td style={{ padding:'13px 16px', fontSize:12, color:C.muted, whiteSpace:'nowrap' }}>{o.time}</td>
                      <td style={{ padding:'13px 16px' }}>
                        <select value={o.status} onChange={e => setOrders(prev => prev.map(ord => ord.id===o.id?{...ord,status:e.target.value}:ord))} style={{ border:`1px solid ${C.border}`, borderRadius:8, padding:'5px 8px', fontSize:12, outline:'none', fontFamily:'inherit', cursor:'pointer' }}>
                          <option value="pending">Pending</option>
                          <option value="preparing">Preparing</option>
                          <option value="on_the_way">On the Way</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>}

        {/* RESTAURANTS TAB */}
        {tab==='restaurants' && (
          <div style={{ display:'grid', gap:14 }}>
            {RESTAURANTS.map(r => (
              <div key={r.id} style={{ ...S.card, padding:'18px 22px', display:'flex', alignItems:'center', gap:20 }}>
                <div style={{ fontSize:38, background:C.bg, borderRadius:12, padding:'10px 16px' }}>{r.emoji}</div>
                <div style={{ flex:1 }}>
                  <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:16 }}>{r.name}</h3>
                  <p style={{ fontSize:13, color:C.muted }}>{r.category} · {r.tag} · {r.deliveryTime} min</p>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <Star size={13} fill={C.orange} color={C.orange} /><span style={{ fontWeight:800 }}>{r.rating}</span>
                </div>
                <div>
                  <span style={{ fontSize:12, background:r.open?'#dcfce7':'#fee2e2', color:r.open?'#16a34a':C.red, borderRadius:20, padding:'4px 12px', fontWeight:700 }}>{r.open?'Open':'Closed'}</span>
                </div>
                <button style={{ ...S.btnOut, padding:'8px 14px', fontSize:12 }}>Edit</button>
              </div>
            ))}
          </div>
        )}

        {/* RIDERS TAB */}
        {tab==='riders' && (
          <div style={{ display:'grid', gap:14 }}>
            {riders.map(r => (
              <div key={r.name} style={{ ...S.card, padding:'18px 22px', display:'flex', alignItems:'center', gap:20 }}>
                <div style={{ width:50, height:50, borderRadius:'50%', background:C.orangeLight, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>🚴</div>
                <div style={{ flex:1 }}>
                  <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:16 }}>{r.name}</h3>
                  <p style={{ fontSize:13, color:C.muted }}>{r.phone} · {r.vehicle}</p>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontWeight:800, fontSize:14, marginBottom:4 }}>{r.orders} deliveries</div>
                  <div style={{ display:'flex', alignItems:'center', gap:4, justifyContent:'flex-end' }}><Star size={12} fill={C.orange} color={C.orange} /><span style={{ fontSize:13, fontWeight:700 }}>{r.rating}</span></div>
                </div>
                <span style={{ fontSize:12, background:r.status==='active'?'#dcfce7':C.bg, color:r.status==='active'?'#16a34a':C.muted, borderRadius:20, padding:'5px 14px', fontWeight:700 }}>{r.status}</span>
              </div>
            ))}
            <div style={{ ...S.card, padding:'18px 22px', display:'flex', alignItems:'center', justifyContent:'center', gap:12, border:`2px dashed ${C.border}`, boxShadow:'none', cursor:'pointer' }}>
              <span style={{ fontSize:22 }}>➕</span><span style={{ fontWeight:700, color:C.mid }}>Add New Rider</span>
            </div>
          </div>
        )}

        {/* ADD RESTAURANT TAB */}
        {tab==='add' && (
          <div style={{ maxWidth:540 }}>
            <div style={{ ...S.card, padding:32 }}>
              <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:18, marginBottom:24 }}>Add New Restaurant</h3>
              {[['Restaurant Name','rname','e.g. Sunshine Grill'],['Owner / Manager','owner','Full name'],['Phone','phone','080XXXXXXXX'],['Email','email','email@example.com'],['Food Category','cat','e.g. Traditional, Grill'],['Area in Enugu','area','e.g. GRA, Ogui Road']].map(([l,k,ph]) => (
                <div key={k} style={{ marginBottom:16 }}>
                  <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>{l}</label>
                  <input style={S.input} placeholder={ph} />
                </div>
              ))}
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:13, fontWeight:700, color:C.mid, display:'block', marginBottom:6 }}>Menu Items (comma-separated)</label>
                <textarea style={{ ...S.input, minHeight:80, resize:'vertical' }} placeholder="Jollof Rice, Fried Rice, Suya..." />
              </div>
              <button style={{ ...S.btn, width:'100%', padding:'13px' }}>Add Restaurant</button>
            </div>
          </div>
        )}

        {/* STATS / ANALYTICS TAB */}
        {tab==='stats' && (
          <div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:18, marginBottom:30 }}>
              {[['📦','23','Today\'s Orders',C.orange],['💰','₦47,800','Today\'s Revenue',C.green],['🚴','4','Active Deliveries',C.blue],['👤','7','New Signups','#8B5CF6']].map(([ic,v,l,col]) => (
                <div key={l} style={{ ...S.card, padding:'22px 20px', borderTop:`4px solid ${col}` }}>
                  <span style={{ fontSize:26 }}>{ic}</span>
                  <div style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:26, color:col, marginTop:12 }}>{v}</div>
                  <div style={{ fontSize:12.5, color:C.muted, marginTop:4 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ ...S.card, padding:28 }}>
              <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, marginBottom:24 }}>Weekly Orders</h3>
              <div style={{ display:'flex', alignItems:'flex-end', gap:10, height:160 }}>
                {[{d:'Mon',v:62},{d:'Tue',v:45},{d:'Wed',v:80},{d:'Thu',v:70},{d:'Fri',v:92},{d:'Sat',v:100},{d:'Sun',v:68}].map(({d,v}) => (
                  <div key={d} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
                    <div style={{ width:'100%', background:`linear-gradient(180deg, ${C.orange}, ${C.orange}77)`, borderRadius:'6px 6px 0 0', height:`${v}%` }} />
                    <span style={{ fontSize:11.5, color:C.muted, fontWeight:700 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, marginTop:18 }}>
              <div style={{ ...S.card, padding:24 }}>
                <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:15, marginBottom:16 }}>Top Restaurants</h3>
                {[['Mama Nkechi Kitchen','32%'],['Royal Bar & Grill','27%'],['Campus Bites','21%'],['City Chop House','14%']].map(([n,p]) => (
                  <div key={n} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                    <span style={{ fontSize:13 }}>{n}</span>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <div style={{ width:60, height:6, background:C.bg, borderRadius:10, overflow:'hidden' }}>
                        <div style={{ width:p, height:'100%', background:C.orange, borderRadius:10 }} />
                      </div>
                      <span style={{ fontSize:12, fontWeight:700, color:C.orange }}>{p}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ ...S.card, padding:24 }}>
                <h3 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:15, marginBottom:16 }}>Order Status Split</h3>
                {[['Delivered','68%',C.green],['Preparing','18%',C.blue],['On the Way','10%',C.orange],['Cancelled','4%',C.red]].map(([l,p,c]) => (
                  <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                    <span style={{ fontSize:13 }}>{l}</span>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <div style={{ width:60, height:6, background:C.bg, borderRadius:10, overflow:'hidden' }}>
                        <div style={{ width:p, height:'100%', background:c, borderRadius:10 }} />
                      </div>
                      <span style={{ fontSize:12, fontWeight:700, color:c }}>{p}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CART SLIDE-OVER ──────────────────────────────────────
function CartSlideOver({ cart, setCart, setPage, restaurant, onClose }) {
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const fee = restaurant?.fee || 500;
  return (
    <div style={{ position:'fixed', inset:0, zIndex:200 }}>
      <div onClick={onClose} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.5)' }} />
      <div style={{ position:'absolute', top:0, right:0, bottom:0, width:360, background:C.white, padding:'24px 20px', overflowY:'auto', display:'flex', flexDirection:'column' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
          <h2 style={{ fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:20 }}>Your Cart</h2>
          <button onClick={onClose} style={{ background:C.bg, border:'none', borderRadius:8, width:36, height:36, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}><X size={18} /></button>
        </div>
        {!cart.length ? (
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', color:C.muted }}>
            <div style={{ fontSize:52, marginBottom:12 }}>🛒</div>
            <p style={{ fontWeight:600 }}>Your cart is empty</p>
            <p style={{ fontSize:13, marginTop:6 }}>Browse restaurants to add items</p>
          </div>
        ) : (
          <>
            <div style={{ flex:1 }}>
              {cart.map(item => (
                <div key={item.id} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16, paddingBottom:16, borderBottom:`1px solid ${C.border}` }}>
                  <div style={{ fontSize:32 }}>{item.emoji}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:14 }}>{item.name}</div>
                    <div style={{ fontSize:12.5, color:C.orange, fontWeight:700 }}>{naira(item.price)}</div>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <button onClick={() => setCart(prev=>prev.map(c=>c.id===item.id?{...c,qty:c.qty-1}:c).filter(c=>c.qty>0))} style={{ width:28, height:28, borderRadius:'50%', border:`1.5px solid ${C.orange}`, background:'transparent', color:C.orange, cursor:'pointer', fontWeight:800, fontSize:16, display:'flex', alignItems:'center', justifyContent:'center' }}>−</button>
                    <span style={{ fontWeight:800, minWidth:20, textAlign:'center' }}>{item.qty}</span>
                    <button onClick={() => setCart(prev=>prev.map(c=>c.id===item.id?{...c,qty:c.qty+1}:c))} style={{ width:28, height:28, borderRadius:'50%', background:C.orange, border:'none', color:C.white, cursor:'pointer', fontWeight:800, fontSize:16, display:'flex', alignItems:'center', justifyContent:'center' }}>+</button>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13.5, color:C.mid, marginBottom:8 }}><span>Subtotal</span><span>{naira(subtotal)}</span></div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13.5, color:C.mid, marginBottom:18, paddingBottom:18, borderBottom:`2px solid ${C.border}` }}><span>Delivery</span><span>{naira(fee)}</span></div>
              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:800, fontSize:18, marginBottom:18 }}><span>Total</span><span style={{ color:C.orange }}>{naira(subtotal+fee)}</span></div>
              <button onClick={() => { onClose(); setPage('checkout'); }} style={{ ...S.btn, width:'100%', padding:'14px', fontSize:15 }}>Checkout →</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [restaurant, setRestaurant] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'DM Sans', sans-serif; background: #F7F7F7; }
      ::-webkit-scrollbar { width: 5px; height: 5px; }
      ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 10px; }
      @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0.3 } }
      button { font-family: 'DM Sans', sans-serif; }
      input, select, textarea { font-family: 'DM Sans', sans-serif; }
    `;
    document.head.appendChild(style);
  }, []);

  const showNav = page !== 'admin';

  return (
    <div style={{ fontFamily:"'DM Sans', sans-serif" }}>
      {showNav && <Navbar page={page} setPage={setPage} cart={cart} setCartOpen={setCartOpen} />}
      {cartOpen && showNav && <CartSlideOver cart={cart} setCart={setCart} setPage={setPage} restaurant={restaurant} onClose={() => setCartOpen(false)} />}

      {page==='home'        && <HomePage setPage={setPage} setRestaurant={setRestaurant} />}
      {page==='restaurants' && <RestaurantsPage setPage={setPage} setRestaurant={setRestaurant} />}
      {page==='menu'        && restaurant && <MenuPage restaurant={restaurant} cart={cart} setCart={setCart} setPage={setPage} />}
      {page==='cart'        && <CartPage cart={cart} setCart={setCart} setPage={setPage} restaurant={restaurant} />}
      {page==='checkout'    && <CheckoutPage cart={cart} restaurant={restaurant} setPage={setPage} setOrderId={setOrderId} />}
      {page==='tracking'    && <TrackingPage orderId={orderId} />}
      {page==='partner'     && <PartnerPage />}
      {page==='rider'       && <RiderPage />}
      {page==='admin'       && <AdminPage setPage={setPage} />}
    </div>
  );
}
