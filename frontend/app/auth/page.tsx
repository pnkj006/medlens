'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
// import Navbar from '@/components/Navbar';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [step, setStep] = useState(1);
  const [food, setFood] = useState<'veg' | 'nonveg'>('veg');
  const [gender, setGender] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && step === 1) { setStep(2); return; }
    router.push('/dashboard');
  };

  return (
    <main style={{
      minHeight: 'calc(100vh - 64px)', background: 'var(--surface)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div className="card anim-scaleIn" style={{
        padding: 40, width: '100%', maxWidth: 460,
        boxShadow: 'var(--shadow-lg)',
      }}>
        {/* Icon + title */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 56, height: 56, background: 'var(--blue-light)', borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', fontSize: 26,
          }}>🛡️</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
            {mode === 'login' ? 'Welcome Back' : step === 1 ? 'Create Account' : 'Health Profile'}
          </h1>
          <p style={{ fontSize: 14 }}>
            {mode === 'login'
              ? 'Sign in to your Medlens account'
              : step === 1 ? 'Join 50,000+ health-conscious users'
                : 'Tell us about yourself for better insights'}
          </p>
        </div>

        {/* Signup step bar */}
        {mode === 'signup' && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
            {['Account Info', 'Health Profile'].map((s, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{
                  height: 3, borderRadius: 3, marginBottom: 5,
                  background: step > i ? 'var(--blue)' : 'var(--ink-15)',
                  transition: 'background .3s',
                }} />
                <p style={{ fontSize: 11, fontWeight: 600, margin: 0, color: step > i ? 'var(--blue)' : 'var(--ink-30)' }}>{s}</p>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Login */}
          {mode === 'login' && (
            <>
              <Field label="Email Address">
                <input className="input" type="email" placeholder="you@example.com" required />
              </Field>
              <Field label="Password" style={{ marginBottom: 24 }}>
                <input className="input" type="password" placeholder="Enter your password" required />
              </Field>
            </>
          )}

          {/* Signup Step 1 */}
          {mode === 'signup' && step === 1 && (
            <>
              <Field label="Full Name">
                <input className="input" placeholder="Your full name" required />
              </Field>
              <Field label="Email Address">
                <input className="input" type="email" placeholder="you@example.com" required />
              </Field>
              <Field label="Password" style={{ marginBottom: 24 }}>
                <input className="input" type="password" placeholder="Min. 8 characters" required />
              </Field>
            </>
          )}

          {/* Signup Step 2 */}
          {mode === 'signup' && step === 2 && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <Field label="Age">
                  <input className="input" type="number" placeholder="25" required />
                </Field>
                <Field label="Gender">
                  <select className="input select" value={gender} onChange={e => setGender(e.target.value)} required>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Height (cm)">
                  <input className="input" type="number" placeholder="170" required />
                </Field>
                <Field label="Weight (kg)">
                  <input className="input" type="number" placeholder="70" required />
                </Field>
              </div>

              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', marginBottom: 10 }}>Food Preference</p>
              <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
                {([['veg', '🥗', 'Vegetarian'], ['nonveg', '🍖', 'Non-Vegetarian']] as const).map(([v, em, label]) => (
                  <label key={v} style={{
                    flex: 1, display: 'flex', alignItems: 'center', gap: 8,
                    padding: '11px 14px',
                    border: `1.5px solid ${food === v ? 'var(--blue)' : 'var(--ink-15)'}`,
                    borderRadius: 10, cursor: 'pointer',
                    background: food === v ? 'var(--blue-light)' : '#fff',
                    transition: 'all .2s',
                  }} onClick={() => setFood(v)}>
                    <span style={{ fontSize: 18 }}>{em}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: food === v ? 'var(--blue)' : 'var(--ink-70)' }}>{label}</span>
                  </label>
                ))}
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15 }}>
            {mode === 'login' ? 'Sign In →' : step === 1 ? 'Continue →' : 'Create Account →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 14, color: 'var(--ink-30)' }}>
          {mode === 'login' ? (
            <>Don't have an account?{' '}
              <span style={{ color: 'var(--blue)', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => { setMode('signup'); setStep(1); }}>Sign Up</span>
            </>
          ) : (
            <>Already have an account?{' '}
              <span style={{ color: 'var(--blue)', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => setMode('login')}>Sign In</span>
            </>
          )}
        </p>
      </div>
    </main>
  );
}

function Field({ label, children, style }: { label: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ marginBottom: 14, ...style }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', display: 'block', marginBottom: 6 }}>
        {label}
      </label>
      {children}
    </div>
  );
}
