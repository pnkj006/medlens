'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { LABS } from '../../lib/data';

export default function LabBookingPage() {
  const params = useParams();
  const router = useRouter();
  const lab    = LABS.find(l => l.id === Number(params.id)) ?? LABS[0];

  const [test, setTest]   = useState('');
  const [date, setDate]   = useState('');
  const [time, setTime]   = useState('');
  const [addr, setAddr]   = useState('');
  const [error, setError] = useState('');

  const handleBook = () => {
    if (!test) { setError('Please select a test to continue.'); return; }
    if (!date) { setError('Please pick a collection date.'); return; }
    if (!time) { setError('Please choose a time slot.'); return; }
    if (!addr.trim()) { setError('Please enter your collection address.'); return; }
    router.push('/payment');
  };

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Link href="/labs" className="btn btn-ghost btn-sm" style={{ marginBottom: 18, display: 'inline-flex' }}>
            ← Back to Labs
          </Link>

          <div className="card" style={{ padding: 32 }}>
            {/* Lab header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24, paddingBottom: 22, borderBottom: '1px solid var(--ink-15)' }}>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🧪</div>
              <div>
                <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 3 }}>{lab.name}</h1>
                <p style={{ fontSize: 13, color: 'var(--ink-30)', margin: 0 }}>📍 {lab.location} · ⭐ {lab.rating}</p>
              </div>
            </div>

            {/* Test selection */}
            <div style={{ marginBottom: 22 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', display: 'block', marginBottom: 10 }}>
                Select Test *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {lab.tests.map(t => (
                  <button key={t} onClick={() => { setTest(t); setError(''); }} style={{
                    padding: '11px 16px', borderRadius: 10, textAlign: 'left',
                    border: `1.5px solid ${test === t ? 'var(--blue)' : 'var(--ink-15)'}`,
                    background: test === t ? 'var(--blue-light)' : '#fff',
                    cursor: 'pointer', color: test === t ? 'var(--blue)' : 'var(--ink-70)',
                    fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14,
                    transition: 'all .15s',
                  }}>{t}</button>
                ))}
              </div>
            </div>

            {/* Date & time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', display: 'block', marginBottom: 6 }}>Collection Date *</label>
                <input className="input" type="date" value={date} onChange={e => { setDate(e.target.value); setError(''); }} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', display: 'block', marginBottom: 6 }}>Time Slot *</label>
                <select className="input select" value={time} onChange={e => { setTime(e.target.value); setError(''); }}>
                  <option value="">Choose slot</option>
                  <option>6:00 AM – 8:00 AM</option>
                  <option>8:00 AM – 10:00 AM</option>
                  <option>10:00 AM – 12:00 PM</option>
                </select>
              </div>
            </div>

            {/* Address */}
            <div style={{ marginBottom: 22 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', display: 'block', marginBottom: 6 }}>Collection Address *</label>
              <textarea
                className="input"
                rows={3}
                placeholder="Flat / House no., Street, Area, City, Pincode..."
                value={addr}
                onChange={e => { setAddr(e.target.value); setError(''); }}
                style={{ resize: 'vertical' }}
              />
            </div>

            {/* Price summary */}
            {test && (
              <div style={{ background: 'var(--blue-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: 700, color: 'var(--blue)', fontSize: 14, margin: 0 }}>{test}</p>
                  <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: '3px 0 0' }}>Includes ₹50 home collection charge</p>
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹{lab.price + 50}</h2>
              </div>
            )}

            {error && <p style={{ color: 'var(--red)', fontSize: 13, marginBottom: 14, fontWeight: 500 }}>{error}</p>}

            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={handleBook}>
              Proceed to Payment →
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
