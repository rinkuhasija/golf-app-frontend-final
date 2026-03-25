'use client';
import { useState, useEffect } from 'react';
import { adminAPI } from '@/lib/api';

export default function AdminReportsPage() {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    try {
      const data = await adminAPI.getReports();
      setReports(data);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>Reports & Analytics</h1>
      <p className="subtitle">Comprehensive platform statistics and insights</p>

      {/* Key Metrics */}
      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-value">{reports?.totalUsers || 0}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{reports?.activeSubscribers || 0}</div>
          <div className="stat-label">Active Subscribers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {reports?.totalUsers ? ((reports.activeSubscribers / reports.totalUsers) * 100).toFixed(1) : 0}%
          </div>
          <div className="stat-label">Conversion Rate</div>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Financial Overview</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '20px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Total Prize Pool</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-display)', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              £{(reports?.totalPrizePool || 0).toFixed(2)}
            </div>
          </div>
          <div style={{ padding: '20px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Charity Contributions</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--accent-emerald)' }}>
              £{(reports?.totalCharityContributions || 0).toFixed(2)}
            </div>
          </div>
          <div style={{ padding: '20px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Draws Completed</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--accent-amber)' }}>
              {reports?.totalDraws || 0}
            </div>
          </div>
        </div>
      </div>

      {/* Platform Stats */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Platform Statistics</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr><th>Metric</th><th>Value</th></tr>
            </thead>
            <tbody>
              <tr><td>Total Registered Users</td><td style={{ fontWeight: 700 }}>{reports?.totalUsers || 0}</td></tr>
              <tr><td>Active Subscribers</td><td style={{ fontWeight: 700 }}>{reports?.activeSubscribers || 0}</td></tr>
              <tr><td>Total Draws Published</td><td style={{ fontWeight: 700 }}>{reports?.totalDraws || 0}</td></tr>
              <tr><td>Total Winners</td><td style={{ fontWeight: 700 }}>{reports?.totalWinners || 0}</td></tr>
              <tr><td>Listed Charities</td><td style={{ fontWeight: 700 }}>{reports?.totalCharities || 0}</td></tr>
              <tr><td>Total Prize Pool Distributed</td><td style={{ fontWeight: 700 }}>£{(reports?.totalPrizePool || 0).toFixed(2)}</td></tr>
              <tr><td>Total Charity Contributions</td><td style={{ fontWeight: 700 }}>£{(reports?.totalCharityContributions || 0).toFixed(2)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Winners */}
      {reports?.recentWinners?.length > 0 && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Recent Winners</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Name</th><th>Match Type</th><th>Prize</th><th>Status</th></tr>
              </thead>
              <tbody>
                {reports.recentWinners.map((w) => (
                  <tr key={w.id}>
                    <td>{w.profiles?.full_name || 'Unknown'}</td>
                    <td>{w.match_type}-Match</td>
                    <td style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>£{w.prize_amount?.toFixed(2)}</td>
                    <td><span className={`badge ${w.payment_status === 'paid' ? 'badge-success' : 'badge-warning'}`}>{w.payment_status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
