'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { DOCTORS } from '../../lib/data';

const DATES = [
  { day: 'Sat', date: 15 }, { day: 'Sun', date: 16 }, { day: 'Mon', date: 17 },
  { day: 'Tue', date: 18 }, { day: 'Wed', date: 19 }, { day: 'Thu', date: 20 },
];
const SLOTS = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '2:00 PM', '2:30 PM', '3:00 PM', '4:00 PM'];

export default function DoctorProfilePage() {
  const params = useParams();
  const router = useRouter();
  const doctor = DOCTORS.find(d => d.id === Number(params.id)) ?? DOCTORS[0];
  const [dateIdx, setDateIdx] = useState(2);
  const [slot, setSlot] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleBook = () => {
    if (!slot) { setError('Please select a time slot to continue.'); return; }
    router.push('/payment');
  };

  return (
    <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <Link href="/doctors" className="btn btn-ghost btn-sm" style={{ marginBottom: 18, display: 'inline-flex' }}>
          ← Back to Doctors
        </Link>

        <div className="card" style={{ marginBottom: 16 }}>
          {/* Doctor hero */}
          <div style={{ background: `linear-gradient(135deg,${doctor.color}14,${doctor.color}05)`, padding: 28, borderBottom: '1px solid var(--ink-15)' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 76, height: 76, borderRadius: '50%', flexShrink: 0,
                background: `linear-gradient(135deg,${doctor.color},${doctor.color}88)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 30, color: '#fff',
              }}>{doctor.initials}</div>
              <div style={{ flex: 1 }}>
                <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{doctor.name}</h1>
                <p style={{ color: 'var(--blue)', fontWeight: 600, margin: 0 }}>{doctor.spec} · {doctor.hosp}</p>
                <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, color: 'var(--ink-70)' }}>📍 {doctor.loc}</span>
                  <span style={{ fontSize: 13, color: 'var(--ink-70)' }}>📈 {doctor.exp} yrs experience</span>
                  <span style={{ fontSize: 13 }}>⭐ <strong>{doctor.rating}</strong> ({doctor.reviews} reviews)</span>
                </div>
              </div>
              <div style={{ textAlign: 'center', background: '#fff', borderRadius: 14, padding: '14px 20px', border: '1px solid var(--ink-15)' }}>
                <h2 style={{ fontSize: 30, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹{doctor.fee}</h2>
                <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>per consultation</p>
              </div>
            </div>
          </div>

          {/* About */}
          <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--ink-15)' }}>
            <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>About Dr. {doctor.name.split(' ')[1]}</h2>
            <p style={{ lineHeight: 1.75 }}>{doctor.bio}</p>
          </div>

          {/* Booking */}
          <div style={{ padding: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Book an Appointment</h2>
            <p style={{ marginBottom: 22 }}>Select a date and available time slot below</p>

            {/* Date strip */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 22, overflowX: 'auto', paddingBottom: 4 }}>
              {DATES.map((dt, i) => (
                <div key={i} onClick={() => setDateIdx(i)} style={{
                  minWidth: 58, textAlign: 'center', padding: '10px 12px',
                  border: `1.5px solid ${dateIdx === i ? 'var(--blue)' : 'var(--ink-15)'}`,
                  borderRadius: 12, cursor: 'pointer',
                  background: dateIdx === i ? 'var(--blue-light)' : '#fff',
                  transition: 'all .15s',
                }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: dateIdx === i ? 'var(--blue)' : 'var(--ink-30)', margin: 0 }}>{dt.day}</p>
                  <p style={{ fontWeight: 700, fontSize: 17, color: dateIdx === i ? 'var(--blue)' : 'var(--ink)', margin: '2px 0 0' }}>Mar {dt.date}</p>
                </div>
              ))}
            </div>

            {/* Time slots */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 22 }}>
              {SLOTS.map(s => (
                <button key={s} className="btn btn-sm" onClick={() => { setSlot(s); setError(''); }} style={{
                  background: slot === s ? 'var(--blue)' : '#fff',
                  color: slot === s ? '#fff' : 'var(--ink-70)',
                  border: `1.5px solid ${slot === s ? 'var(--blue)' : 'var(--ink-15)'}`,
                  justifyContent: 'center',
                }}>{s}</button>
              ))}
            </div>

            {slot && (
              <div style={{ background: 'var(--blue-light)', borderRadius: 12, padding: '12px 16px', marginBottom: 16, fontSize: 14, color: 'var(--blue)', fontWeight: 600 }}>
                ✓ Selected: Mar {DATES[dateIdx].date} at {slot}
              </div>
            )}

            {error && (
              <p style={{ color: 'var(--red)', fontSize: 13, marginBottom: 12, fontWeight: 500 }}>{error}</p>
            )}

            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={handleBook}>
              Confirm & Pay ₹{doctor.fee} →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
