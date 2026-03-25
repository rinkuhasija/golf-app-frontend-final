'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const pathname = usePathname();

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  if (!user || !isAdmin()) {
    return (
      <div className="auth-container">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <h1>Admin Access Required</h1>
          <p className="subtitle">You do not have permission to access this area</p>
          <Link href="/" className="btn btn-primary" style={{ marginTop: '16px' }}>Go Home</Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: '📊 Overview', id: 'admin-nav-overview' },
    { href: '/admin/users', label: '👥 Users', id: 'admin-nav-users' },
    { href: '/admin/draws', label: '🎲 Draws', id: 'admin-nav-draws' },
    { href: '/admin/charities', label: '❤️ Charities', id: 'admin-nav-charities' },
    { href: '/admin/winners', label: '🏆 Winners', id: 'admin-nav-winners' },
    { href: '/admin/reports', label: '📈 Reports', id: 'admin-nav-reports' },
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar" id="admin-sidebar">
        <div style={{ padding: '0 16px 16px', borderBottom: '1px solid var(--border-subtle)', marginBottom: '12px' }}>
          <span className="badge badge-danger" style={{ fontSize: '0.75rem' }}>ADMIN PANEL</span>
        </div>
        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={pathname === item.href ? 'active' : ''} id={item.id}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <div className="dashboard-content">{children}</div>
    </div>
  );
}
