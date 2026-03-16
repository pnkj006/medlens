'use client';
import { useState } from 'react';
import Link from 'next/link';
// import Navbar from '@/components/Navbar';
import { MARKERS, MEALS, MEAL_ICONS, statusBadgeClass, statusColor } from '../../lib/data';

const TABS = ['Summary', 'All Markers', 'Diet Plan', 'Weekly Meals'];

export default function AnalysisPage() {
  const [tab, setTab] = useState('Summary');
  const [day, setDay] = useState('Monday');
  const abnormal = MARKERS.filter(m => m.status !== 'normal');

  return (

    <main>
      {/* Dark header */}
      <div style={{ background: 'linear-gradient(135deg,#0B1220,#152A5A)', padding: '40px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <span className="badge badge-gray" style={{ marginBottom: 12, background: 'rgba(255,255,255,.14)', color: '#fff' }}>
                AI Analysis Report
              </span>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
                Complete Blood Count Analysis
              </h1>
              <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 14, margin: 0 }}>
                March 1, 2025 • Based on your profile (28M, 72kg, Non-Veg)
              </p>
            </div>
            {/* Score */}
            <div style={{ textAlign: 'center', background: 'rgba(255,255,255,.08)', borderRadius: 16, padding: '16px 24px' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 52, color: '#fff', lineHeight: 1, margin: 0 }}>72</h2>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,.55)', marginTop: 4 }}>Health Score</p>
              <span className="badge badge-amber" style={{ marginTop: 8, display: 'inline-flex' }}>Moderate Risk</span>
            </div>
          </div>
          {/* Tab buttons */}
          <div style={{ display: 'flex', gap: 8 }}>
            {TABS.map(t => (
              <button key={t} className="btn btn-sm" onClick={() => setTab(t)} style={{
                background: tab === t ? '#fff' : 'rgba(255,255,255,.1)',
                color: tab === t ? 'var(--blue)' : 'rgba(255,255,255,.8)',
                border: 'none',
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Content area */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px', background: 'var(--surface)' }}>

        {/* Summary */}
        {tab === 'Summary' && (
          <div className="anim-fadeIn" style={{ display: 'grid', gridTemplateColumns: '1.5fr .6fr', gap: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>AI Health Summary</h3>
                <p style={{ lineHeight: 1.75, marginBottom: 16 }}>
                  Your blood report shows <strong>3 markers outside normal range</strong>. WBC count is mildly
                  elevated, suggesting possible inflammation. Blood glucose and HbA1c indicate pre-diabetic tendencies.
                  Vitamin D deficiency is significant — very common in South Asia.
                </p>
                <div style={{ background: 'var(--amber-light)', borderRadius: 12, padding: '14px 16px', borderLeft: '3px solid var(--amber)' }}>
                  <p style={{ fontWeight: 700, color: '#92400E', fontSize: 14, margin: 0 }}>⚠ Key Concern</p>
                  <p style={{ fontSize: 14, marginTop: 6, lineHeight: 1.6, margin: '6px 0 0' }}>
                    HbA1c at 5.8% is in the pre-diabetes range. Dietary changes and 30 min daily exercise can reverse
                    this. Follow the diet plan and recheck in 3 months.
                  </p>
                </div>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Abnormal Markers ({abnormal.length})</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {abnormal.map(m => (
                    <div key={m.name} style={{
                      display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
                      background: m.status === 'low' ? 'var(--red-light)' : 'var(--amber-light)',
                      borderRadius: 10,
                    }}>
                      <span style={{ fontSize: 20 }}>{m.status === 'low' ? '⬇️' : '⬆️'}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)', margin: 0 }}>{m.name}</p>
                        <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>Normal: {m.range}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18, color: statusColor(m.status), margin: 0 }}>{m.value}</p>
                        <p style={{ fontSize: 11, color: 'var(--ink-30)', margin: 0 }}>{m.unit}</p>
                      </div>
                      <span className={statusBadgeClass(m.status)}>{m.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { l: 'Markers Analyzed', v: MARKERS.length, c: 'var(--blue)' },
                { l: 'Normal Range', v: MARKERS.filter(m => m.status === 'normal').length, c: 'var(--green)' },
                { l: 'Need Attention', v: abnormal.length, c: 'var(--amber)' },
              ].map(s => (
                <div key={s.l} className="card" style={{ padding: 20, textAlign: 'center' }}>
                  <h2 style={{ fontSize: 36, fontWeight: 800, color: s.c, margin: 0 }}>{s.v}</h2>
                  <p style={{ fontSize: 13, marginTop: 4 }}>{s.l}</p>
                </div>
              ))}
              <div className="card" style={{ padding: 18 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Top Recommendations</h3>
                {['Take Vitamin D3 2000IU daily', 'Limit refined carbohydrates', 'Exercise 30 min per day', 'Reduce processed foods', 'Recheck in 3 months'].map((a, i) => (
                  <p key={i} style={{ display: 'flex', gap: 8, fontSize: 13, marginBottom: 8 }}>✓ {a}</p>
                ))}
              </div>
              <Link href="/diet" className="btn btn-primary" style={{ justifyContent: 'center' }}>🥗 View Full Diet Plan</Link>
              <Link href="/doctors" className="btn btn-outline" style={{ justifyContent: 'center' }}>👨‍⚕️ Consult a Specialist</Link>
            </div>
          </div>
        )}

        {/* All Markers */}
        {tab === 'All Markers' && (
          <div className="anim-fadeIn card">
            <div style={{ padding: '15px 20px', borderBottom: '1px solid var(--ink-07)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>All Blood Markers ({MARKERS.length})</h3>
            </div>
            <table>
              <thead><tr><th>Marker</th><th>Your Value</th><th>Unit</th><th>Normal Range</th><th>Status</th></tr></thead>
              <tbody>
                {MARKERS.map(m => (
                  <tr key={m.name}>
                    <td style={{ fontWeight: 600, color: 'var(--ink)' }}>{m.name}</td>
                    <td style={{ fontWeight: 700, color: statusColor(m.status) }}>{m.value}</td>
                    <td>{m.unit}</td>
                    <td style={{ fontSize: 13 }}>{m.range}</td>
                    <td><span className={statusBadgeClass(m.status)}>{m.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Diet Plan */}
        {tab === 'Diet Plan' && (
          <div className="anim-fadeIn" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>Daily Nutritional Targets</h3>
              {[['Total Calories', '2,100 kcal', 'Based on BMR × activity level'], ['Protein', '120g (23%)', 'For muscle & immunity'], ['Carbohydrates', '250g (47%)', 'Complex carbs preferred'], ['Healthy Fats', '70g (30%)', 'Omega-3 focus'], ['Fiber', '30g+', 'Gut health & blood sugar'], ['Water', '3.0 L/day', 'Kidney & cellular health']].map(([l, v, n]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--ink-07)' }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)', margin: 0 }}>{l}</p>
                    <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>{n}</p>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--blue)', fontSize: 14, alignSelf: 'center' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ background: 'var(--green-light)', borderRadius: 'var(--radius)', padding: 20, border: '1px solid rgba(18,176,110,.2)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--green-dark)', marginBottom: 12 }}>✅ Eat More Of</h3>
                {['Oats, quinoa, brown rice', 'Leafy greens, broccoli, spinach', 'Fatty fish — salmon, mackerel', 'Eggs, lean chicken, lentils', 'Almonds, walnuts, flaxseeds', 'Berries, citrus fruits', 'Greek yogurt, kefir'].map(f => (
                  <p key={f} style={{ fontSize: 13, color: 'var(--green-dark)', padding: '4px 0', margin: 0 }}>• {f}</p>
                ))}
              </div>
              <div style={{ background: 'var(--red-light)', borderRadius: 'var(--radius)', padding: 20, border: '1px solid rgba(240,58,71,.12)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--red)', marginBottom: 12 }}>❌ Reduce / Avoid</h3>
                {['White bread, maida, pastries', 'Sugary drinks, packaged juice', 'Deep fried snacks & fast food', 'Processed meats, sausages', 'Excess alcohol & sugar'].map(f => (
                  <p key={f} style={{ fontSize: 13, color: 'var(--red)', padding: '4px 0', margin: 0 }}>• {f}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Weekly Meals */}
        {tab === 'Weekly Meals' && (
          <div className="anim-fadeIn">
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
              {Object.keys(MEALS).map(d => (
                <button key={d} className="btn btn-sm" onClick={() => setDay(d)} style={{
                  background: day === d ? 'var(--blue)' : '#fff',
                  color: day === d ? '#fff' : 'var(--ink-70)',
                  border: `1.5px solid ${day === d ? 'var(--blue)' : 'var(--ink-15)'}`,
                }}>{d}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {Object.entries(MEALS[day]).map(([meal, food]) => (
                <div key={meal} className="card" style={{ padding: 20 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, textTransform: 'capitalize', display: 'flex', gap: 8 }}>
                    {MEAL_ICONS[meal]} {meal}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>{food}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
