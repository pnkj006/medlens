'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar'

const FEATURES = [
  { bg: 'var(--blue-light)',  em: '🔬', title: 'AI Report Analysis',     desc: 'Upload blood reports — Gemini AI analyzes every biomarker and flags abnormal values instantly.' },
  { bg: 'var(--green-light)', em: '🥗', title: 'Personalized Diet Plan', desc: 'Custom meal plans generated from your blood markers, age, weight, and food preference.' },
  { bg: '#F3F0FF',            em: '👨‍⚕️', title: 'Book Doctors',           desc: 'Find and book verified specialists at top hospitals across India with online payments.' },
  { bg: 'var(--amber-light)', em: '🧪', title: 'Home Lab Collection',     desc: 'Schedule blood sample pickup from NABL-certified labs — no travel, no queues.' },
  { bg: 'var(--red-light)',   em: '💊', title: 'Supplements Marketplace', desc: 'Doctor-recommended supplements tailored to your deficiencies, delivered to your door.' },
  { bg: 'var(--ink-05)',      em: '📊', title: 'Health Tracking',         desc: 'Monitor trends over time with smart charts and progress tracking across all your reports.' },
];

const STATS = [
  { value: '50K+',  label: 'Reports Analyzed'  },
  { value: '1,200+', label: 'Doctors Listed'    },
  { value: '98%',   label: 'User Satisfaction' },
  { value: '200+',  label: 'Partner Labs'      },
];

const STEPS = [
  { n: 1, em: '⬆️', title: 'Upload Report',    desc: 'Drop a PDF or photo of your blood test' },
  { n: 2, em: '🔍', title: 'OCR Extraction',   desc: 'Text extracted from your report automatically' },
  { n: 3, em: '🤖', title: 'Gemini AI Analysis', desc: 'Every biomarker analyzed and scored' },
  { n: 4, em: '🥗', title: 'Get Your Plan',    desc: 'Personalized diet, lifestyle & doctor advice' },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section style={{
          background: 'linear-gradient(160deg,#EEF5FF 0%,#FAFBFE 50%,#EDFBF5 100%)',
          padding: '80px 24px 96px',
        }}>
          <div style={{
            maxWidth: 1100, margin: '0 auto',
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center',
          }}>
            {/* Left */}
            <div className="anim-fadeUp">
              <span className="badge badge-blue" style={{ marginBottom: 16 }}>
                ⚡ AI-Powered Healthcare Platform
              </span>
              <h1 style={{ fontSize: 'clamp(34px,4.5vw,54px)', fontWeight: 800, marginBottom: 20, lineHeight: 1.1 }}>
                Your Health,<br />
                <span className="gradient-text">Understood Deeply</span>
              </h1>
              <p style={{ fontSize: 17, marginBottom: 32, maxWidth: 460, lineHeight: 1.75 }}>
                Upload your blood test reports and let Medlens AI analyze every biomarker,
                assess risks, and create a personalized health roadmap — in seconds.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
                <Link href="/upload" className="btn btn-primary btn-lg">⬆️ Analyze My Report</Link>
                <Link href="/doctors" className="btn btn-outline btn-lg">👨‍⚕️ Find Doctors</Link>
              </div>
              <div style={{ display: 'flex', gap: 20 }}>
                {['NABH Certified', '256-bit Encrypted', 'HIPAA Compliant'].map(t => (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--ink-30)' }}>
                    ✓ {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Right – AI result card */}
            <div className="anim-fadeUp delay-2" style={{ position: 'relative' }}>
              <div className="card" style={{ padding: 24, boxShadow: 'var(--shadow-lg)' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--ink-07)',
                }}>
                  <div style={{
                    width: 40, height: 40, background: 'var(--blue-light)',
                    borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                  }}>📈</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)', margin: 0 }}>AI Analysis Complete</p>
                    <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>CBC Report • Just now</p>
                  </div>
                  <span className="badge badge-green">✓ Done</span>
                </div>

                {[
                  { name: 'Hemoglobin',    val: '14.2 g/dL', pct: 72, status: 'normal' },
                  { name: 'Blood Glucose', val: '105 mg/dL', pct: 85, status: 'watch'  },
                  { name: 'Vitamin D',     val: '18 ng/mL',  pct: 28, status: 'low'    },
                  { name: 'Cholesterol',   val: '195 mg/dL', pct: 64, status: 'normal' },
                ].map(m => (
                  <div key={m.name} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
                      <span style={{ color: 'var(--ink-70)', fontWeight: 500 }}>{m.name}</span>
                      <span style={{
                        fontWeight: 700,
                        color: m.status === 'low' ? 'var(--red)' : m.status === 'watch' ? 'var(--amber)' : 'var(--green)',
                      }}>{m.val}</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{
                        width: `${m.pct}%`,
                        background: m.status === 'low' ? 'var(--red)' : m.status === 'watch' ? 'var(--amber)' : 'var(--green)',
                      }} />
                    </div>
                  </div>
                ))}

                <div style={{
                  background: 'var(--green-light)', borderRadius: 10, padding: '12px 14px',
                  marginTop: 16, display: 'flex', gap: 10, alignItems: 'flex-start',
                }}>
                  <span>🥗</span>
                  <p style={{ fontSize: 13, color: 'var(--green-dark)', fontWeight: 500, margin: 0, lineHeight: 1.5 }}>
                    <strong>Diet Tip:</strong> Increase Vitamin D intake. Reduce refined sugars to address pre-diabetic markers.
                  </p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="anim-float" style={{
                position: 'absolute', top: -12, right: -12,
                background: 'var(--amber-light)', borderRadius: 12, padding: '9px 14px',
                boxShadow: 'var(--shadow-md)',
              }}>
                🎯 <span style={{ fontSize: 11, fontWeight: 700, color: '#92400E', display: 'block', marginTop: 2 }}>Personalized</span>
              </div>
              <div className="anim-float" style={{
                position: 'absolute', bottom: -10, left: -12, animationDelay: '.9s',
                background: 'var(--blue-light)', borderRadius: 12, padding: '9px 14px',
                boxShadow: 'var(--shadow-md)',
              }}>
                🔬 <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--blue)', display: 'block', marginTop: 2 }}>AI-Powered</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats bar ─────────────────────────────────────────────── */}
        <section style={{ background: 'var(--blue)', padding: '36px 24px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
            {STATS.map((s, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '4px 24px',
                borderRight: i < 3 ? '1px solid rgba(255,255,255,.18)' : 'none',
              }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 30, color: '#fff', margin: 0 }}>{s.value}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,.72)', marginTop: 3 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features ──────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px', background: 'var(--surface)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <span className="section-label">Everything You Need</span>
              <h2 style={{ fontSize: 'clamp(26px,3.5vw,38px)', fontWeight: 800, marginTop: 8 }}>Complete Healthcare Platform</h2>
              <p style={{ marginTop: 10, maxWidth: 480, margin: '10px auto 0' }}>
                From AI diagnostics to specialist bookings — your entire health journey in one place.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
              {FEATURES.map((f, i) => (
                <div key={i} className={`card card-hover anim-fadeUp delay-${i + 1}`} style={{ padding: 28 }}>
                  <div style={{
                    width: 48, height: 48, background: f.bg, borderRadius: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16, fontSize: 22,
                  }}>{f.em}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.65 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ──────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px' }}>
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <span className="section-label">Simple Process</span>
              <h2 style={{ fontSize: 'clamp(26px,3.5vw,38px)', fontWeight: 800, marginTop: 8 }}>How Medlens Works</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
              {STEPS.map((s, i) => (
                <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                  {i < 3 && (
                    <div style={{
                      position: 'absolute', top: 27, left: '60%', right: 0,
                      height: 2, background: 'linear-gradient(90deg,var(--blue),transparent)',
                    }} />
                  )}
                  <div style={{
                    width: 56, height: 56, fontSize: 22,
                    background: 'linear-gradient(135deg,var(--blue),#4F9BFF)',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 14px', position: 'relative',
                    boxShadow: '0 4px 16px rgba(26,107,255,.3)',
                  }}>{s.em}</div>
                  <p style={{ fontWeight: 700, color: 'var(--blue)', fontSize: 11, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '.06em' }}>
                    Step {s.n}
                  </p>
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.5 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────── */}
        <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,var(--blue),var(--blue-dark))' }}>
          <div style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(26px,3.5vw,38px)', fontWeight: 800, color: '#fff', marginBottom: 14 }}>
              Start Your Health Journey Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 17, marginBottom: 32 }}>
              Upload your blood report and receive a complete AI analysis in under 60 seconds — free.
            </p>
            <Link href="/upload" className="btn btn-lg" style={{ background: '#fff', color: 'var(--blue)', fontWeight: 700 }}>
              Get Free Analysis →
            </Link>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────── */}
        <footer style={{ background: 'var(--ink)', padding: '44px 24px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
              <div style={{
                width: 32, height: 32, background: 'linear-gradient(135deg,#1A6BFF,#4F9BFF)',
                borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              }}>📈</div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18, color: '#fff' }}>
                Med<span style={{ color: '#4F9BFF' }}>lens</span>
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32, marginBottom: 40 }}>
              {[
                { heading: 'Platform', links: ['AI Analysis', 'Diet Plans', 'Health Tracking'] },
                { heading: 'Doctors', links: ['Find Specialists', 'Book Appointment', 'Teleconsultation'] },
                { heading: 'Services', links: ['Lab Tests', 'Home Collection', 'Supplements'] },
                { heading: 'Company', links: ['About Us', 'Privacy Policy', 'Terms of Service'] },
              ].map(col => (
                <div key={col.heading}>
                  <h4 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 12 }}>{col.heading}</h4>
                  {col.links.map(l => (
                    <p key={l} style={{ fontSize: 13, color: 'rgba(255,255,255,.45)', marginBottom: 8, cursor: 'pointer' }}>{l}</p>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 22, display: 'flex', justifyContent: 'space-between' }}>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.35)' }}>© 2025 Medlens Health Technologies. All rights reserved.</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.35)' }}>Made with ❤️ for better health outcomes</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
