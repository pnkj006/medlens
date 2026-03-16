'use client';
import Link from 'next/link';

export default function SuccessPage() {
  return (
    <main style={{ minHeight: 'calc(100vh - 64px)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="card anim-scaleIn" style={{ padding: 48, maxWidth: 480, width: '100%', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ width: 80, height: 80, background: 'var(--green-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', border: '3px solid var(--green)', fontSize: 36 }}>✓</div>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Booking Confirmed!</h1>
        <p style={{ marginBottom: 24, lineHeight: 1.75 }}>
          Your appointment with <strong>Dr. Priya Sharma</strong> has been confirmed for <strong>Mar 17, 2025 at 10:00 AM</strong>. A confirmation has been sent to your email.
        </p>
        <div style={{ background: 'var(--surface)', borderRadius: 14, padding: 20, marginBottom: 24, textAlign: 'left' }}>
          {[['Booking ID', '#MED-2025-4821'], ['Payment', '₹849 • Paid'], ['Confirmation', 'Sent to your email']].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 14, borderBottom: '1px solid var(--ink-15)' }}>
              <span style={{ color: 'var(--ink-70)' }}>{l}</span>
              <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/dashboard" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Dashboard</Link>
          <Link href="/" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Home</Link>
        </div>
      </div>
    </main>
  );
}
