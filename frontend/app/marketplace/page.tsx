'use client';
import { useState } from 'react';
import { PRODUCTS } from '../../lib/data';

const CATS = ['All', 'Omega-3', 'Vitamins', 'Minerals', 'Herbs', 'Protein', 'Digestive', 'Beauty'];

export default function MarketplacePage() {
  const [q, setQ]     = useState('');
  const [cat, setCat] = useState('All');
  const [added, setAdded] = useState<Set<number>>(new Set());

  const filtered = PRODUCTS.filter(p =>
    (cat === 'All' || p.category === cat) &&
    p.name.toLowerCase().includes(q.toLowerCase())
  );

  const handleAdd = (id: number) => {
    setAdded(prev => new Set([...prev, id]));
    setTimeout(() => setAdded(prev => { const n = new Set(prev); n.delete(id); return n; }), 1500);
  };

  return (
      <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          {/* Header */}
          <div className="anim-fadeUp" style={{ marginBottom: 28 }}>
            <span className="section-label">Supplements & Nutrition</span>
            <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 6, marginBottom: 6 }}>Health Marketplace</h1>
            <p>Doctor-recommended supplements based on your blood report — trusted brands, verified quality</p>
          </div>

          {/* AI recommendation banner */}
          <div style={{ background: 'linear-gradient(135deg,var(--blue-light),var(--green-light))', borderRadius: 'var(--radius)', padding: '18px 22px', marginBottom: 24, border: '1px solid rgba(26,107,255,.12)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 28 }}>⚡</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14, margin: 0 }}>Based on your latest CBC report, we recommend:</p>
              <p style={{ fontSize: 13, margin: '4px 0 0' }}>Vitamin D3 for deficiency · Omega-3 for triglycerides · Magnesium for sleep & muscle recovery</p>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setCat('Vitamins')}>See Recommendations</button>
          </div>

          {/* Search + filter */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 22, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-30)', fontSize: 16 }}>🔍</span>
              <input className="input" placeholder="Search supplements..." style={{ paddingLeft: 44 }} value={q} onChange={e => setQ(e.target.value)} />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {CATS.map(c => (
                <button key={c} className="btn btn-sm" onClick={() => setCat(c)} style={{
                  background: cat === c ? 'var(--blue)' : '#fff',
                  color: cat === c ? '#fff' : 'var(--ink-70)',
                  border: `1.5px solid ${cat === c ? 'var(--blue)' : 'var(--ink-15)'}`,
                  whiteSpace: 'nowrap',
                }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {filtered.map((p, i) => (
              <div key={p.id} className={`card card-hover anim-fadeUp delay-${(i % 4) + 1}`} style={{ overflow: 'hidden' }}>
                {/* Image area */}
                <div style={{ height: 120, background: 'linear-gradient(135deg,var(--blue-light),var(--surface))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, position: 'relative' }}>
                  {p.icon}
                  {p.badge && <span className="badge badge-blue" style={{ position: 'absolute', top: 8, right: 8, fontSize: 11 }}>{p.badge}</span>}
                </div>

                <div style={{ padding: 14 }}>
                  <p style={{ fontSize: 11, color: 'var(--blue)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 4 }}>{p.category}</p>
                  <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, lineHeight: 1.3 }}>{p.name}</h3>
                  <p style={{ fontSize: 12, color: 'var(--ink-30)', marginBottom: 8, lineHeight: 1.5 }}>{p.description}</p>
                  <p style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, marginBottom: 12 }}>
                    ⭐ <strong>{p.rating}</strong> <span style={{ color: 'var(--ink-30)' }}>({p.reviews})</span>
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹{p.price}</h3>
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: 12, padding: '6px 12px', background: added.has(p.id) ? 'var(--green)' : undefined }}
                      onClick={() => handleAdd(p.id)}
                    >
                      {added.has(p.id) ? '✓ Added' : 'Add +'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
  );
}
