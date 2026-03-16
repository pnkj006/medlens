'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Method = 'card' | 'upi' | 'netbank';

export default function PaymentPage() {
  const router = useRouter();
  const [method, setMethod] = useState<Method>('card');
  const [processing, setProc] = useState(false);

  const handlePay = () => {
    setProc(true);
    // In production: call POST /payments/create → Razorpay → POST /payments/verify
    setTimeout(() => router.push('/success'), 2600);
  };

  return (
    <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Secure Checkout</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}>

          {/* Payment form */}
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Payment Method</h2>

            {/* Method tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
              {([['card', '💳', 'Card'], ['upi', '📲', 'UPI'], ['netbank', '🏦', 'Net Banking']] as const).map(([id, em, label]) => (
                <button key={id} onClick={() => setMethod(id)} style={{
                  flex: 1, padding: '12px 8px', borderRadius: 10, border: `1.5px solid ${method === id ? 'var(--blue)' : 'var(--ink-15)'}`,
                  background: method === id ? 'var(--blue-light)' : '#fff',
                  cursor: 'pointer', textAlign: 'center',
                }}>
                  <p style={{ fontSize: 20, margin: 0 }}>{em}</p>
                  <p style={{ fontSize: 12, fontWeight: 700, color: method === id ? 'var(--blue)' : 'var(--ink-70)', margin: '4px 0 0' }}>{label}</p>
                </button>
              ))}
            </div>

            {/* Card form */}
            {method === 'card' && (
              <>
                <Field label="Card Number"><input className="input" placeholder="1234  5678  9012  3456" /></Field>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
                  <Field label="Expiry" noBottom><input className="input" placeholder="MM / YY" /></Field>
                  <Field label="CVV" noBottom><input className="input" type="password" placeholder="•••" /></Field>
                </div>
                <Field label="Cardholder Name" style={{ marginBottom: 22 }}>
                  <input className="input" placeholder="Name as on card" />
                </Field>
              </>
            )}

            {/* UPI form */}
            {method === 'upi' && (
              <div style={{ marginBottom: 22 }}>
                <Field label="UPI ID"><input className="input" placeholder="yourname@upi" /></Field>
                <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: '6px 0 14px' }}>Works with Google Pay, PhonePe, Paytm & more</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['Google Pay', 'PhonePe', 'Paytm'].map(app => (
                    <div key={app} style={{ flex: 1, padding: '10px', border: '1.5px solid var(--ink-15)', borderRadius: 10, textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--ink-70)', cursor: 'pointer' }}>
                      {app}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Net banking form */}
            {method === 'netbank' && (
              <Field label="Select Bank" style={{ marginBottom: 22 }}>
                <select className="input select">
                  <option>SBI — State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                  <option>Punjab National Bank</option>
                </select>
              </Field>
            )}

            {/* SSL note */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'var(--green-light)', borderRadius: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 16 }}>🔒</span>
              <p style={{ fontSize: 13, color: 'var(--green-dark)', fontWeight: 500, margin: 0 }}>256-bit SSL encrypted & PCI DSS compliant</p>
            </div>

            {/* Pay button */}
            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={handlePay} disabled={processing}>
              {processing ? (
                <><span className="anim-spin" style={{ display: 'inline-block', width: 18, height: 18, border: '2px solid rgba(255,255,255,.3)', borderTopColor: '#fff', borderRadius: '50%' }} /> Processing...</>
              ) : '🔒 Pay ₹849 Securely'}
            </button>
          </div>

          {/* Order summary */}
          <div className="card" style={{ padding: 22, height: 'fit-content' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Order Summary</h3>
            <div style={{ background: 'var(--surface)', borderRadius: 10, padding: 14, marginBottom: 16 }}>
              <p style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 14, margin: 0 }}>Dr. Priya Sharma</p>
              <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: '3px 0' }}>Cardiology Consultation</p>
              <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: 0 }}>Mar 17 · 10:00 AM</p>
            </div>
            {[['Consultation', '₹800'], ['Platform fee', '₹49'], ['GST', '₹0']].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', fontSize: 13, borderBottom: '1px solid var(--ink-07)' }}>
                <span style={{ color: 'var(--ink-70)' }}>{l}</span>
                <span>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 14 }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Total</span>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹849</h2>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children, style, noBottom }: { label: string; children: React.ReactNode; style?: React.CSSProperties; noBottom?: boolean }) {
  return (
    <div style={{ marginBottom: noBottom ? 0 : 14, ...style }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-70)', display: 'block', marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}
