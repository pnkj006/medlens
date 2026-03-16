'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('EN');
  const [cartCount] = useState(0); // wire to your cart store

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/doctors',     label: 'Doctors'     },
    { href: '/labs',        label: 'Labs'        },
    { href: '/marketplace', label: 'Supplements' },
  ];

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 90,
      background: scrolled ? 'rgba(255,255,255,.97)' : '#fff',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: `1px solid ${scrolled ? 'var(--ink-15)' : 'var(--ink-07)'}`,
      transition: 'all .3s',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        height: 64, display: 'flex', alignItems: 'center', gap: 8,
      }}>

        {/* Logo */}
        <Link href="/" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          marginRight: 'auto', textDecoration: 'none',
        }}>
          <div style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg,#1A6BFF,#4F9BFF)',
            borderRadius: 10, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 18,
          }}>📈</div>
          <span style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: 20, letterSpacing: '-.3px', color: 'var(--ink)',
          }}>
            Med<span style={{ color: 'var(--blue)' }}>lens</span>
          </span>
        </Link>

        {/* Nav links */}
        {navLinks.map(({ href, label }) => (
          <Link key={href} href={href} className="btn btn-ghost btn-sm" style={{
            color: pathname.startsWith(href) ? 'var(--blue)' : 'var(--ink-70)',
            fontWeight: pathname.startsWith(href) ? 600 : 500,
          }}>
            {label}
          </Link>
        ))}

        <div style={{ width: 1, height: 20, background: 'var(--ink-15)', margin: '0 6px' }} />

        {/* Language switcher */}
        <select
          className="input select"
          value={lang}
          onChange={e => setLang(e.target.value)}
          style={{ width: 'auto', padding: '6px 28px 6px 10px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
        >
          {['EN', 'HI', 'OD', 'BN'].map(l => <option key={l}>{l}</option>)}
        </select>

        {/* Cart */}
        <Link href="/cart" className="btn btn-ghost btn-sm" style={{ position: 'relative' }}>
          🛒
          {cartCount > 0 && (
            <span style={{
              position: 'absolute', top: 0, right: 0,
              width: 16, height: 16, background: 'var(--red)',
              borderRadius: '50%', fontSize: 10, fontWeight: 700, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{cartCount}</span>
          )}
        </Link>

        {/* Auth buttons */}
        <Link href="/auth" className="btn btn-ghost btn-sm">Sign In</Link>
        <Link href="/auth" className="btn btn-primary btn-sm">Get Started →</Link>
      </div>
    </nav>
  );
}
