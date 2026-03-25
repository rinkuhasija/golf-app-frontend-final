'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar" id="main-navbar">
      <div className="container">
        <Link href="/" className="navbar-logo">
          🏌️ <span>GolfCharity</span>
        </Link>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link href="/charities" onClick={() => setMenuOpen(false)}>Charities</Link></li>
          <li><Link href="/how-it-works" onClick={() => setMenuOpen(false)}>How It Works</Link></li>
          {user && <li><Link href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link></li>}
          {user && isAdmin() && <li><Link href="/admin" onClick={() => setMenuOpen(false)}>Admin</Link></li>}
        </ul>

        <div className="navbar-actions">
          {user ? (
            <>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {user.profile?.full_name || user.email}
              </span>
              <button className="btn btn-secondary btn-sm" onClick={logout} id="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn btn-secondary btn-sm" id="login-btn">
                Log In
              </Link>
              <Link href="/auth/signup" className="btn btn-primary btn-sm" id="signup-btn">
                Subscribe
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
