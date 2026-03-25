'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }) {
  const { user, loading, isSubscribed } = useAuth();
  const pathname = usePathname();

  if (loading) {
    return <div className="loading-center"><div className="spinner"></div></div>;
  }

  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <h1>Access Required</h1>
          <p className="subtitle">Please log in to access your dashboard</p>
          <Link href="/auth/login" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Log In →
          </Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/dashboard', label: '📊 Overview', id: 'nav-overview' },
    { href: '/dashboard/scores', label: '🏌️ My Scores', id: 'nav-scores' },
    { href: '/dashboard/charities', label: '❤️ My Charity', id: 'nav-charity' },
    { href: '/dashboard/draws', label: '🎲 Draws', id: 'nav-draws' },
    { href: '/dashboard/winnings', label: '🏆 Winnings', id: 'nav-winnings' },
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar" id="dashboard-sidebar">
        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={pathname === item.href ? 'active' : ''}
                id={item.id}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {!isSubscribed() && (
          <div style={{ padding: '16px', margin: '16px 12px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              Subscribe to unlock score entry and prize draws
            </p>
            <Link href="/dashboard" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
              Subscribe
            </Link>
          </div>
        )}
      </aside>
      <div className="dashboard-content">
        {children}
      </div>
    </div>
  );
}
