'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <Link href="/" className="logo-section">
          <Image src="/images/logo-transparent.png" width={180} height={50} alt="Fenetra" priority />
        </Link>

        <div className="divider"></div>

        <nav id="nav-menu" className={`nav-section ${mobileMenuOpen ? 'open' : ''}`}>
          <Link href="/" className={pathname === '/' ? 'active' : ''}>Home</Link>
          <Link href="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
          <Link href="/products" className={pathname.startsWith('/products') ? 'active' : ''}>Products</Link>
          <Link href="/contact" className={pathname === '/contact' ? 'active' : ''}>Contact</Link>
        </nav>

        <div className="divider"></div>

        <div className="actions-section">
          <a href="tel:+919566326131" className="phone-btn">
            <Phone size={16} />
            <span>+91 9566 326131</span>
          </a>
          <button
            className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="nav-menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .header {
          position: sticky; top: 0; z-index: 1000;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease, padding 0.3s ease;
          min-height: var(--header-h);
          padding: 0.75rem 0;
        }
        .header.scrolled {
          min-height: var(--header-h-scrolled);
          padding: 0.5rem 0;
          background: rgba(255, 255, 255, 0.82);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .header-inner {
          display: flex; align-items: center; justify-content: center;
          gap: 0; max-width: var(--max-width); margin: 0 auto;
          padding: 0 1.5rem;
        }

        .logo-section {
          display: flex; align-items: center; justify-content: center;
          text-decoration: none; flex-shrink: 0;
          padding: 0 1.5rem;
        }
        .logo-section img { height: auto; }

        .divider {
          width: 1px; height: 28px; background: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.1), rgba(0,0,0,0));
          margin: 0 0.5rem;
        }

        .nav-section {
          display: flex; gap: 0; align-items: center;
          margin: 0; padding: 0;
          list-style: none; flex: 1; justify-content: center;
        }
        .nav-section a {
          padding: 0.4rem 1rem; color: #1a1a1a; text-decoration: none;
          font-weight: 700; font-size: 0.9rem; letter-spacing: 0.2px;
          border-bottom: 2px solid transparent; transition: all 0.2s;
          position: relative;
        }
        .nav-section a:hover { color: var(--cobalt); }
        .nav-section a.active { color: var(--cobalt); border-bottom-color: var(--cobalt); }

        .actions-section {
          display: flex; align-items: center; gap: 1rem;
          padding: 0 1.5rem; flex-shrink: 0;
        }

        .phone-btn {
          display: flex; align-items: center; gap: 0.4rem;
          color: var(--cobalt); text-decoration: none; font-weight: 700;
          font-size: 0.88rem; padding: 0.35rem 0.8rem;
          border-radius: 12px; background: rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.2);
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
          white-space: nowrap;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
        }
        .phone-btn:hover {
          background: rgba(59, 130, 246, 0.18);
          border-color: rgba(59, 130, 246, 0.35);
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(30, 111, 217, 0.2);
        }
        .phone-btn svg { flex-shrink: 0; }

        .hamburger {
          display: none; background: none; border: none; cursor: pointer;
          width: 24px; height: 18px; flex-direction: column;
          justify-content: space-between; padding: 0; margin-left: 0.5rem;
        }
        .hamburger span {
          width: 100%; height: 2px; background: #1a1a1a;
          transition: all 0.25s; border-radius: 1px;
        }
        .hamburger.open span:nth-child(1) { transform: rotate(45deg) translateY(7px); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: rotate(-45deg) translateY(-7px); }

        @media (max-width: 900px) {
          .header-inner { gap: 0; padding: 0 1rem; }
          .logo-section { padding: 0 0.75rem; }
          .divider:nth-child(2) { display: none; }
          .nav-section { display: none; }
          .nav-section.open {
            position: absolute; top: 100%; left: 0; right: 0;
            background: rgba(255, 255, 255, 0.85); flex-direction: column; gap: 0;
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
            backdrop-filter: blur(16px);
          }
          .nav-section.open { display: flex; }
          .nav-section.open a { width: 100%; padding: 0.6rem 1.5rem; border: none; border-bottom: 1px solid rgba(0, 0, 0, 0.04); }
          .hamburger { display: flex; }
          .phone-btn {
            width: 44px; height: 44px; padding: 0;
            border-radius: 50%; justify-content: center;
          }
          .phone-btn span { display: none; }
          .actions-section { padding: 0 0.5rem; }
        }
      `}</style>
    </header>
  );
}
