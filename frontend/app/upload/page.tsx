'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
// import Navbar from '@/components/Navbar';

const STEPS = ['Upload File', 'Confirm', 'Analyzing', 'Results'];

const LOG_ITEMS = [
  'OCR text extraction started...',
  'Parsing blood markers and values...',
  'Comparing with clinical reference ranges...',
  'Generating health risk assessment...',
  'Creating personalized diet plan...',
  'Analysis complete ✓',
];

export default function UploadPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [drag, setDrag] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProg] = useState(0);
  const [logs, setLogs] = useState<{ text: string; done: boolean }[]>([]);

  const handleFile = (f: File) => { setFile(f); setStep(1); };

  const analyze = () => {
    setStep(2);
    LOG_ITEMS.forEach((l, i) => {
      setTimeout(() => {
        setLogs(p => [...p, { text: l, done: i === LOG_ITEMS.length - 1 }]);
        setProg(Math.round((i + 1) / LOG_ITEMS.length * 100));
        if (i === LOG_ITEMS.length - 1) {
          setTimeout(() => router.push('/analysis'), 800);
        }
      }, i * 620);
    });
  };

  return (

    <main style={{ background: 'var(--surface)', padding: '48px 24px', minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>

        {/* Header */}
        <div className="anim-fadeUp" style={{ marginBottom: 28 }}>
          <span className="section-label">AI Analysis</span>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 6, marginBottom: 6 }}>Upload Blood Report</h1>
          <p>We extract and analyze every marker using Gemini AI — results in under 60 seconds</p>
        </div>

        {/* Progress steps */}
        <div style={{
          display: 'flex', marginBottom: 28, background: '#fff',
          borderRadius: 12, border: '1px solid var(--ink-15)', overflow: 'hidden',
        }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{
              flex: 1, padding: '12px 0', textAlign: 'center',
              background: step > i ? 'var(--blue)' : step === i ? 'var(--blue-light)' : '#fff',
              transition: 'background .3s',
              borderRight: i < 3 ? '1px solid var(--ink-15)' : 'none',
            }}>
              <p style={{
                fontSize: 12, fontWeight: 700, margin: 0,
                color: step > i ? '#fff' : step === i ? 'var(--blue)' : 'var(--ink-30)',
              }}>{s}</p>
            </div>
          ))}
        </div>

        {/* Step 0 – Drop zone */}
        {step === 0 && (
          <div
            className="anim-fadeUp"
            onDragOver={e => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={e => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); }}
            onClick={() => document.getElementById('fileInput')?.click()}
            style={{
              border: `2px dashed ${drag ? 'var(--blue)' : 'var(--ink-15)'}`,
              borderRadius: 20, background: drag ? 'var(--blue-light)' : '#fff',
              padding: '64px 32px', textAlign: 'center',
              transition: 'all .2s', cursor: 'pointer',
            }}
          >
            <div style={{
              width: 72, height: 72, background: 'var(--blue-light)', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px', fontSize: 32,
            }}>⬆️</div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Drop your report here</h2>
            <p style={{ marginBottom: 20 }}>Supports PDF, JPG, PNG up to 10MB • All data encrypted</p>
            <button className="btn btn-primary" type="button">⬆️ Choose File</button>
            <input
              id="fileInput" type="file" style={{ display: 'none' }}
              onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>
        )}

        {/* Step 1 – Confirm */}
        {step === 1 && file && (
          <div className="anim-fadeUp">
            <div className="card" style={{ padding: 24, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <div style={{ width: 48, height: 48, background: 'var(--blue-light)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>📄</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, color: 'var(--ink)', margin: 0 }}>{file.name}</p>
                  <p style={{ fontSize: 13, color: 'var(--ink-30)', margin: 0 }}>{(file.size / 1024 / 1024).toFixed(2)} MB • Ready to analyze</p>
                </div>
                <span className="badge badge-green">✓ Uploaded</span>
              </div>
              <div style={{ background: 'var(--surface)', borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', marginBottom: 12 }}>Your health profile will be applied:</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                  {[['Age', '28 yrs'], ['Gender', 'Male'], ['Height', '175 cm'], ['Weight', '72 kg'], ['BMI', '23.5'], ['Diet', 'Non-Veg']].map(([l, v]) => (
                    <div key={l} style={{ background: '#fff', borderRadius: 8, padding: '8px 12px' }}>
                      <p style={{ fontSize: 11, color: 'var(--ink-30)', margin: 0 }}>{l}</p>
                      <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)', margin: 0 }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={analyze}>
              ⚡ Analyze with Gemini AI
            </button>
          </div>
        )}

        {/* Step 2 – Analyzing */}
        {step === 2 && (
          <div className="anim-fadeIn" style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ width: 80, height: 80, position: 'relative', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
              <div style={{ position: 'absolute', inset: 0, border: '3px solid var(--blue-light)', borderTopColor: 'var(--blue)', borderRadius: '50%' }} className="anim-spin" />
              📈
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Analyzing Your Report</h2>
            <p style={{ marginBottom: 8 }}>Gemini AI is processing every biomarker...</p>
            <div style={{ background: 'var(--blue-light)', height: 4, borderRadius: 2, maxWidth: 300, margin: '0 auto 24px', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'var(--blue)', borderRadius: 2, width: `${progress}%`, transition: 'width .5s ease' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, maxWidth: 400, margin: '0 auto', textAlign: 'left' }}>
              {logs.map((l, i) => (
                <div key={i} className="anim-fadeIn card" style={{
                  padding: '10px 16px', fontSize: 13,
                  color: l.done ? 'var(--green)' : i === logs.length - 1 ? 'var(--blue)' : 'var(--ink-70)',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  {l.done ? '✓' : '·'} {l.text}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>

  );
}
