'use client';
import { useState } from 'react';
import Link from 'next/link';
// import Navbar from '@/components/Navbar';

const TABS = ['Overview', 'Reports', 'Diet', 'Appointments', 'Payments'];

export default function DashboardPage() {
  const [tab, setTab] = useState('Overview');

  return (
      <main style={{ background: 'var(--surface)', minHeight: 'calc(100vh - 64px)' }}>

        {/* Banner */}
        <div style={{ background: 'linear-gradient(135deg,var(--blue),var(--blue-dark))', padding: '28px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Good morning, Arjun 👋</h1>
              <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 14, margin: 0 }}>
                Your health is looking good. Last check: March 1, 2025 · Health Score: 72/100
              </p>
            </div>
            <Link href="/upload" className="btn btn-sm" style={{ background: 'rgba(255,255,255,.15)', color: '#fff' }}>
              ⬆️ Upload New Report
            </Link>
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px' }}>

          {/* Tab switcher */}
          <div style={{
            display: 'flex', gap: 3, marginBottom: 22,
            background: '#fff', padding: 4, borderRadius: 12,
            border: '1px solid var(--ink-15)', width: 'fit-content',
          }}>
            {TABS.map(t => (
              <button key={t} className="btn btn-sm" onClick={() => setTab(t)} style={{
                background: tab === t ? 'var(--blue)' : 'transparent',
                color: tab === t ? '#fff' : 'var(--ink-70)',
                border: 'none',
              }}>{t}</button>
            ))}
          </div>

          {/* Overview */}
          {tab === 'Overview' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
                {[
                  { label: 'Reports Uploaded', value: '3',   color: 'var(--blue)',  bg: 'var(--blue-light)',  em: '📊', note: '+1 this month' },
                  { label: 'Health Score',      value: '72',  color: 'var(--red)',   bg: 'var(--red-light)',   em: '❤️', note: '+5 from last' },
                  { label: 'Diet Adherence',    value: '78%', color: 'var(--green)', bg: 'var(--green-light)', em: '🥗', note: 'Good progress' },
                  { label: 'Appointments',      value: '2',   color: '#8B5CF6',      bg: '#F3F0FF',            em: '🗓️', note: '1 upcoming'    },
                ].map((m, i) => (
                  <div key={i} className={`card anim-fadeUp delay-${i + 1}`} style={{ padding: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <p style={{ fontSize: 12, color: 'var(--ink-30)', marginBottom: 7 }}>{m.label}</p>
                        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>{m.value}</h2>
                        <p style={{ fontSize: 12, color: m.color, margin: 0 }}>{m.note}</p>
                      </div>
                      <div style={{
                        width: 40, height: 40, background: m.bg, borderRadius: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                      }}>{m.em}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr .6fr', gap: 16 }}>
                {/* Reports table */}
                <div className="card">
                  <div style={{ padding: '15px 20px', borderBottom: '1px solid var(--ink-07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>Recent Reports</h3>
                    <button className="btn btn-ghost btn-sm" onClick={() => setTab('Reports')}>View All</button>
                  </div>
                  <table>
                    <thead><tr><th>Report Name</th><th>Date</th><th>Risk</th><th></th></tr></thead>
                    <tbody>
                      {[
                        { n: 'Complete Blood Count', d: 'Mar 1, 2025',   r: 'Low'    },
                        { n: 'Lipid Profile',         d: 'Jan 15, 2025', r: 'Medium' },
                        { n: 'HbA1c + Glucose',       d: 'Nov 28, 2024', r: 'Low'    },
                      ].map((r, i) => (
                        <tr key={i}>
                          <td style={{ fontWeight: 600, color: 'var(--ink)' }}>{r.n}</td>
                          <td>{r.d}</td>
                          <td><span className={`badge ${r.r === 'Low' ? 'badge-green' : 'badge-amber'}`}>{r.r} Risk</span></td>
                          <td><Link href="/analysis" className="btn btn-ghost btn-sm">View →</Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Quick actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { bg: 'var(--blue)',        color: '#fff',           t: '⬆️ Upload Report',    d: 'AI analysis in seconds', href: '/upload'      },
                    { bg: 'var(--green-light)', color: 'var(--ink)',     t: '👨‍⚕️ Book Doctor',      d: '1,200+ specialists',     href: '/doctors'     },
                    { bg: 'var(--amber-light)', color: 'var(--ink)',     t: '💊 Buy Supplements',  d: 'Based on your report',   href: '/marketplace' },
                  ].map((c, i) => (
                    <Link key={i} href={c.href} className="card card-hover" style={{
                      padding: 18, background: c.bg, textDecoration: 'none',
                      border: c.bg === 'var(--blue)' ? 'none' : '1px solid rgba(0,0,0,.06)',
                    }}>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: c.color, marginBottom: 3 }}>{c.t}</h3>
                      <p style={{ fontSize: 13, color: c.bg === 'var(--blue)' ? 'rgba(255,255,255,.7)' : 'var(--ink-30)', margin: 0 }}>{c.d}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Reports tab */}
          {tab === 'Reports' && (
            <div className="card">
              <div style={{ padding: '15px 20px', borderBottom: '1px solid var(--ink-07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>All Reports</h3>
                <Link href="/upload" className="btn btn-primary btn-sm">+ New Report</Link>
              </div>
              <table>
                <thead><tr><th>Report Name</th><th>Upload Date</th><th>Status</th><th>Risk</th><th>Actions</th></tr></thead>
                <tbody>
                  {[
                    { n: 'Complete Blood Count', d: 'Mar 1, 2025',   r: 'Low'    },
                    { n: 'Lipid Profile',         d: 'Jan 15, 2025', r: 'Medium' },
                    { n: 'HbA1c + Glucose',       d: 'Nov 28, 2024', r: 'Low'    },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600, color: 'var(--ink)' }}>{r.n}</td>
                      <td>{r.d}</td>
                      <td><span className="badge badge-green">Analyzed</span></td>
                      <td><span className={`badge ${r.r === 'Low' ? 'badge-green' : 'badge-amber'}`}>{r.r}</span></td>
                      <td style={{ display: 'flex', gap: 8 }}>
                        <Link href="/analysis" className="btn btn-outline btn-sm">Analysis</Link>
                        <Link href="/diet" className="btn btn-ghost btn-sm">Diet</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Diet tab */}
          {tab === 'Diet' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>Daily Nutritional Targets</h3>
                {[
                  { l: 'Calories', v: '2,100 kcal', p: 71, c: 'var(--blue)'  },
                  { l: 'Protein',  v: '85 / 120g',  p: 71, c: 'var(--green)' },
                  { l: 'Carbs',    v: '200 / 250g', p: 80, c: 'var(--amber)' },
                  { l: 'Fat',      v: '55 / 70g',   p: 79, c: 'var(--red)'   },
                ].map(t => (
                  <div key={t.l} style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                      <span style={{ color: 'var(--ink-70)', fontWeight: 500 }}>{t.l}</span>
                      <span style={{ fontWeight: 700 }}>{t.v}</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${t.p}%`, background: t.c }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>Today's Meals</h3>
                {[
                  { m: 'Breakfast', f: 'Oats + berries + eggs',       c: '420 kcal', done: true  },
                  { m: 'Lunch',     f: 'Chicken salad + quinoa',       c: '580 kcal', done: true  },
                  { m: 'Snack',     f: 'Greek yogurt + nuts',          c: '230 kcal', done: false },
                  { m: 'Dinner',    f: 'Salmon + broccoli + rice',     c: '650 kcal', done: false },
                ].map(m => (
                  <div key={m.m} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--ink-07)' }}>
                    <div style={{
                      width: 30, height: 30, fontSize: 14,
                      background: m.done ? 'var(--green-light)' : 'var(--ink-05)',
                      borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{m.done ? '✓' : '·'}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)', margin: 0 }}>{m.m}</p>
                      <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>{m.f}</p>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-30)' }}>{m.c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appointments tab */}
          {tab === 'Appointments' && (
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Appointments & Lab Bookings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { n: 'Dr. Priya Sharma',    d: 'Cardiology Consultation', dt: 'Mar 18, 2025 • 10:30 AM', s: 'Upcoming',  color: 'var(--blue)'  },
                  { n: 'LifeCare Diagnostics', d: 'CBC + Lipid Profile',     dt: 'Mar 20, 2025 • 8:00 AM',  s: 'Confirmed', color: 'var(--amber)' },
                  { n: 'Dr. Sunita Rao',       d: 'Nutrition Consultation',  dt: 'Feb 25, 2025 • 2:00 PM',  s: 'Completed', color: 'var(--green)' },
                ].map((a, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, border: '1px solid var(--ink-15)', borderRadius: 12 }}>
                    <div style={{ width: 42, height: 42, background: a.color + '18', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                      🗓️
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 15, margin: 0 }}>{a.n}</p>
                      <p style={{ fontSize: 13, color: 'var(--ink-30)', margin: 0 }}>{a.d} • {a.dt}</p>
                    </div>
                    <span className={`badge ${a.s === 'Upcoming' ? 'badge-blue' : a.s === 'Confirmed' ? 'badge-green' : 'badge-gray'}`}>{a.s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payments tab */}
          {tab === 'Payments' && (
            <div className="card">
              <div style={{ padding: '15px 20px', borderBottom: '1px solid var(--ink-07)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>Payment History</h3>
              </div>
              <table>
                <thead><tr><th>Description</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { d: 'Dr. Priya Sharma — Cardiology', dt: 'Mar 1, 2025',   a: '₹800'   },
                    { d: 'LifeCare CBC + Lipid Panel',     dt: 'Feb 20, 2025', a: '₹299'   },
                    { d: 'OmegaBoost Fish Oil ×2',         dt: 'Feb 10, 2025', a: '₹1,198' },
                    { d: 'HbA1c Test — Metropolis',        dt: 'Jan 15, 2025', a: '₹249'   },
                  ].map((p, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500, color: 'var(--ink)' }}>{p.d}</td>
                      <td>{p.dt}</td>
                      <td style={{ fontWeight: 700, color: 'var(--ink)' }}>{p.a}</td>
                      <td><span className="badge badge-green">Paid</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
  );
}
