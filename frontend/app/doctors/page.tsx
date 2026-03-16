'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DOCTORS } from '../../lib/data';

const SPECS = ['All', ...Array.from(new Set(DOCTORS.map(d => d.spec)))];

export default function DoctorsPage() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [spec, setSpec] = useState('All');

  const filtered = DOCTORS.filter(d =>
    (spec === 'All' || d.spec === spec) &&
    (d.name.toLowerCase().includes(q.toLowerCase()) || d.spec.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div className="anim-fadeUp" style={{ marginBottom: 28 }}>
          <span className="section-label">Specialist Doctors</span>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 6, marginBottom: 6 }}>Find & Book Doctors</h1>
          <p>Browse 1,200+ verified specialists across India and book instantly with online payment</p>
        </div>

        {/* Search + filter */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-30)', fontSize: 16 }}>🔍</span>
            <input
              className="input"
              placeholder="Search by name or specialty..."
              style={{ paddingLeft: 44 }}
              value={q}
              onChange={e => setQ(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {SPECS.map(s => (
              <button key={s} className="btn btn-sm" onClick={() => setSpec(s)} style={{
                background: spec === s ? 'var(--blue)' : '#fff',
                color: spec === s ? '#fff' : 'var(--ink-70)',
                border: `1.5px solid ${spec === s ? 'var(--blue)' : 'var(--ink-15)'}`,
                whiteSpace: 'nowrap',
              }}>{s}</button>
            ))}
          </div>
        </div>

        {/* Doctor grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {filtered.map((d, i) => (
            <div
              key={d.id}
              className={`card card-hover anim-fadeUp delay-${(i % 3) + 1}`}
              style={{ padding: 24 }}
              onClick={() => router.push(`/doctors/${d.id}`)}
            >
              {/* Doctor header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{
                  width: 54, height: 54, borderRadius: '50%', flexShrink: 0,
                  background: `linear-gradient(135deg,${d.color},${d.color}88)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 20, color: '#fff',
                }}>{d.initials}</div>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{d.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 600, margin: 0 }}>{d.spec}</p>
                </div>
              </div>

              {/* Details */}
              {[['🏥', d.hosp], ['📍', d.loc], ['📈', `${d.exp} yrs experience`]].map(([em, val], j) => (
                <p key={j} style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--ink-70)', marginBottom: 5 }}>
                  <span>{em}</span>{val}
                </p>
              ))}

              {/* Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--ink-07)' }}>
                <div>
                  <p style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, margin: 0 }}>
                    ⭐ <strong>{d.rating}</strong> <span style={{ color: 'var(--ink-30)', fontSize: 12 }}>({d.reviews})</span>
                  </p>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--blue)', marginTop: 2 }}>₹{d.fee}</h3>
                </div>
                <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); router.push(`/doctors/${d.id}`); }}>
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
