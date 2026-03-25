'use client';
import { useState, useEffect } from 'react';
import { adminAPI } from '@/lib/api';

export default function AdminOverviewPage() {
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
      <h1>Admin Overview</h1>
      <p className="subtitle">Platform statistics and recent activity</p>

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
          <div className="stat-value">£{(reports?.totalPrizePool || 0).toFixed(2)}</div>
          <div className="stat-label">Total Prize Pool</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">£{(reports?.totalCharityContributions || 0).toFixed(2)}</div>
          <div className="stat-label">Charity Contributions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{reports?.totalDraws || 0}</div>
          <div className="stat-label">Draws Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{reports?.totalWinners || 0}</div>
          <div className="stat-label">Total Winners</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{reports?.totalCharities || 0}</div>
          <div className="stat-label">Charities Listed</div>
        </div>
      </div>

      {/* Recent Winners */}
      {reports?.recentWinners?.length > 0 && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Recent Winners</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Match</th>
                  <th>Prize</th>
                  <th>Verification</th>
                  <th>Payment</th>
                </tr>
              </thead>
              <tbody>
                {reports.recentWinners.map((w) => (
                  <tr key={w.id}>
                    <td>{w.profiles?.full_name || 'Unknown'}</td>
                    <td>{w.match_type}-Match</td>
                    <td>£{w.prize_amount?.toFixed(2)}</td>
                    <td><span className={`badge ${w.verification_status === 'approved' ? 'badge-success' : w.verification_status === 'rejected' ? 'badge-danger' : 'badge-warning'}`}>{w.verification_status}</span></td>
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
