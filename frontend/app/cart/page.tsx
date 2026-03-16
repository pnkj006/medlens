'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PRODUCTS, Product } from '../../lib/data';

interface CartItem extends Product { qty: number; }

// In production, wire this to Zustand/Context. Here we seed with 2 items for demo.
const SEED: CartItem[] = [
  { ...PRODUCTS[0], qty: 1 },
  { ...PRODUCTS[1], qty: 2 },
];

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>(SEED);

  const updateQty = (id: number, delta: number) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const gst      = Math.round(subtotal * 0.18);
  const total    = subtotal + gst;

  return (
      <main style={{ background: 'var(--surface)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>
            Shopping Cart{' '}
            {items.length > 0 && <span style={{ fontSize: 15, color: 'var(--ink-30)', fontWeight: 400 }}>({items.length} items)</span>}
          </h1>

          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Your cart is empty</h2>
              <p style={{ marginBottom: 24 }}>Browse our health supplements and nutrition products</p>
              <Link href="/marketplace" className="btn btn-primary">Shop Now →</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr .6fr', gap: 20 }}>

              {/* Items list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(item => (
                  <div key={item.id} className="card" style={{ padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 60, height: 60, background: 'var(--blue-light)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14, margin: 0 }}>{item.name}</p>
                      <p style={{ fontSize: 12, color: 'var(--ink-30)', margin: '2px 0 6px' }}>{item.category}</p>
                      <h3 style={{ fontSize: 17, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹{item.price.toLocaleString()}</h3>
                    </div>

                    {/* Qty controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => updateQty(item.id, -1)}
                        style={{ width: 30, height: 30, padding: 0, justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--ink-15)' }}>−</button>
                      <span style={{ fontWeight: 700, fontSize: 16, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                      <button className="btn btn-ghost btn-sm" onClick={() => updateQty(item.id, 1)}
                        style={{ width: 30, height: 30, padding: 0, justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--ink-15)' }}>+</button>
                    </div>

                    <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', minWidth: 90, textAlign: 'right', margin: 0 }}>
                      ₹{(item.price * item.qty).toLocaleString()}
                    </h3>
                  </div>
                ))}
              </div>

              {/* Order summary */}
              <div>
                <div className="card" style={{ padding: 22, position: 'sticky', top: 80 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>Order Summary</h3>

                  {[
                    ['Subtotal',     `₹${subtotal.toLocaleString()}`],
                    ['Delivery',     'Free'],
                    ['GST (18%)',    `₹${gst.toLocaleString()}`],
                  ].map(([l, v]) => (
                    <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 14, borderBottom: '1px solid var(--ink-07)' }}>
                      <span style={{ color: 'var(--ink-70)' }}>{l}</span>
                      <span style={{ fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}

                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0' }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>Total</span>
                    <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--blue)', margin: 0 }}>₹{total.toLocaleString()}</h2>
                  </div>

                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                    onClick={() => router.push('/payment')}>
                    Checkout →
                  </button>

                  <p style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, justifyContent: 'center', fontSize: 12, color: 'var(--ink-30)' }}>
                    🔒 Secure 256-bit SSL checkout
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
  );
}
