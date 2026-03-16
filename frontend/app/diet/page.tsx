'use client';
import { useState } from 'react';
import { MEALS, MEAL_ICONS } from '../../lib/data';

export default function DietPage() {
  const [day, setDay] = useState('Monday');

  return (
    <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div className="anim-fadeUp" style={{ marginBottom: 32 }}>
          <span className="section-label">Personalized Plan</span>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 6, marginBottom: 6 }}>Your Diet Plan</h1>
          <p>AI-generated based on your CBC report · Age 28 · Male · 72kg · Non-Veg</p>
        </div>

        {/* Targets + food lists */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
          <div className="card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Daily Nutritional Targets</h2>
            {[
              { l: 'Total Calories', v: '2,100 kcal', sub: 'Based on BMR × activity level', p: 71, c: 'var(--blue)' },
              { l: 'Protein', v: '85 / 120g', sub: 'For muscle repair & immunity', p: 71, c: 'var(--green)' },
              { l: 'Carbohydrates', v: '200 / 250g', sub: 'Complex carbs preferred', p: 80, c: 'var(--amber)' },
              { l: 'Healthy Fat', v: '55 / 70g', sub: 'Omega-3 and monounsaturated', p: 79, c: 'var(--red)' },
              { l: 'Dietary Fiber', v: '22 / 30g', sub: 'Gut health and blood sugar', p: 73, c: '#8B5CF6' },
            ].map(t => (
              <div key={t.l} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{t.l}</span>
                    <span style={{ fontSize: 12, color: 'var(--ink-30)', marginLeft: 8 }}>{t.sub}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: t.c }}>{t.v}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${t.p}%`, background: t.c }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'var(--green-light)', borderRadius: 'var(--radius)', padding: 24, border: '1px solid rgba(18,176,110,.2)', flex: 1 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--green-dark)', marginBottom: 14 }}>✅ Recommended Foods</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                {['Salmon & fatty fish', 'Brown rice & oats', 'Eggs & lean chicken', 'Spinach & broccoli', 'Almonds & walnuts', 'Berries & citrus fruits', 'Greek yogurt & kefir', 'Lentils & legumes'].map(f => (
                  <p key={f} style={{ fontSize: 13, color: 'var(--green-dark)', margin: '3px 0' }}>• {f}</p>
                ))}
              </div>
            </div>
            <div style={{ background: 'var(--red-light)', borderRadius: 'var(--radius)', padding: 24, border: '1px solid rgba(240,58,71,.12)', flex: 1 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--red)', marginBottom: 14 }}>❌ Foods to Avoid</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                {['White bread & maida', 'Sugary beverages', 'Deep fried snacks', 'Processed meats', 'Packaged juices', 'Refined sugar', 'White rice (excess)', 'Alcohol'].map(f => (
                  <p key={f} style={{ fontSize: 13, color: 'var(--red)', margin: '3px 0' }}>• {f}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Supplement tip */}
        <div style={{ background: 'var(--blue-light)', borderRadius: 'var(--radius)', padding: '16px 20px', marginBottom: 28, display: 'flex', gap: 14, alignItems: 'center', border: '1px solid var(--blue-mid)' }}>
          <span style={{ fontSize: 24 }}>💊</span>
          <div>
            <p style={{ fontWeight: 700, color: 'var(--blue)', fontSize: 14, margin: 0 }}>Supplement Recommendation</p>
            <p style={{ fontSize: 13, margin: '4px 0 0' }}>
              Based on your report: <strong>Vitamin D3 2000IU</strong> daily, <strong>Omega-3 Fish Oil 1000mg</strong> with meals, and <strong>Magnesium Glycinate 400mg</strong> at bedtime.
            </p>
          </div>
        </div>

        {/* Weekly meal plan */}
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 16 }}>Weekly Meal Plan</h2>

        {/* Day selector */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {Object.keys(MEALS).map(d => (
            <button key={d} className="btn btn-sm" onClick={() => setDay(d)} style={{
              background: day === d ? 'var(--blue)' : '#fff',
              color: day === d ? '#fff' : 'var(--ink-70)',
              border: `1.5px solid ${day === d ? 'var(--blue)' : 'var(--ink-15)'}`,
            }}>{d}</button>
          ))}
        </div>

        {/* Meal cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {Object.entries(MEALS[day]).map(([meal, food]) => (
            <div key={meal} className="card" style={{ padding: 22 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, textTransform: 'capitalize', marginBottom: 10, display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 22 }}>{MEAL_ICONS[meal]}</span>
                {meal}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.7 }}>{food}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
