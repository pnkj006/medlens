'use client';
import { useRouter } from 'next/navigation';
import { LABS } from '../../lib/data';

export default function LabsPage() {
  const router = useRouter();

  return (
    <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div className="anim-fadeUp" style={{ marginBottom: 28 }}>
          <span className="section-label">Home Collection</span>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 6, marginBottom: 6 }}>Lab Tests at Home</h1>
          <p>Book home blood sample collection from NABL-certified labs — no travel, no queues</p>
        </div>

        {/* Benefits strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
          {[
            ['🏠', 'Home Collection', 'Phlebotomist at your door'],
            ['⚡', 'Fast Results', 'Reports in 24–48 hours'],
            ['🔒', 'Secure Reports', 'Encrypted digital delivery'],
            ['✅', 'NABL Certified', 'Government accredited labs'],
          ].map(([em, t, d]) => (
            <div key={t} style={{ background: '#fff', borderRadius: 12, padding: '14px 16px', border: '1px solid var(--ink-15)', display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 22 }}>{em}</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 13, color: 'var(--ink)', margin: 0 }}>{t}</p>
                <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lab cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {LABS.map((lab, i) => (
            <div key={lab.id} className={`card card-hover anim-fadeUp delay-${i + 1}`} style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${lab.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10, fontSize: 20 }}>🧪</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{lab.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--ink-30)', margin: 0 }}>📍 {lab.location}</p>
                </div>
                <span className="badge badge-blue">{lab.badge}</span>
              </div>

              {/* Test tags */}
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-30)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}>Available Tests</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {lab.tests.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
                  {lab.tests.length > 4 && <span className="tag">+{lab.tests.length - 4} more</span>}
                </div>
              </div>

              {/* Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: '1px solid var(--ink-07)' }}>
                <div>
                  <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>Starting from</p>
                  <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹{lab.price}</h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 13 }}>⭐ <strong>{lab.rating}</strong></span>
                  <button className="btn btn-primary btn-sm" onClick={() => router.push(`/labs/${lab.id}`)}>
                    Book Now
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
