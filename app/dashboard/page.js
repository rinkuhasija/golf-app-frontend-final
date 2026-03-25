'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { subscriptionsAPI, scoresAPI, winnersAPI } from '@/lib/api';

export default function DashboardPage() {
  const { user, isSubscribed, checkAuth } = useAuth();
  const searchParams = useSearchParams();
  const [scores, setScores] = useState([]);
  const [winnings, setWinnings] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auto-verify subscription when returning from Stripe checkout
    if (searchParams.get('subscription') === 'success') {
      verifyAndLoad();
    } else {
      loadData();
    }
  }, []);

  async function verifyAndLoad() {
    try {
      await subscriptionsAPI.verify();
      await checkAuth(); // refresh user profile with new subscription status
    } catch (err) {
      // fallback
    }
    await loadData();
  }

  async function loadData() {
    try {
      const [scoreRes, winRes, subRes] = await Promise.allSettled([
        scoresAPI.getAll(),
        winnersAPI.getAll(),
        subscriptionsAPI.status(),
      ]);
      if (scoreRes.status === 'fulfilled') setScores(scoreRes.value.scores || []);
      if (winRes.status === 'fulfilled') setWinnings(winRes.value.winners || []);
      if (subRes.status === 'fulfilled') setSubscription(subRes.value);
    } catch (err) {
      // Graceful degradation
    } finally {
      setLoading(false);
    }
  }

  async function handleSubscribe(planType) {
    try {
      const data = await subscriptionsAPI.checkout(planType);
      window.location.href = data.url;
    } catch (err) {
      alert('Failed to start checkout: ' + err.message);
    }
  }

  async function handleManageSubscription() {
    try {
      const data = await subscriptionsAPI.portal();
      window.location.href = data.url;
    } catch (err) {
      alert('Failed to open billing portal: ' + err.message);
    }
  }

  const totalWon = winnings.reduce((sum, w) => sum + (w.prize_amount || 0), 0);

  if (loading) {
    return <div className="loading-center"><div className="spinner"></div></div>;
  }

  return (
    <>
      <h1>Dashboard</h1>
      <p className="subtitle">Welcome back, {user?.profile?.full_name || 'Golfer'} 👋</p>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-value">
            <span className={`badge ${isSubscribed() ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '0.9rem', padding: '6px 16px' }}>
              {isSubscribed() ? 'Active' : 'Inactive'}
            </span>
          </div>
          <div className="stat-label">Subscription Status</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{scores.length}/5</div>
          <div className="stat-label">Scores Entered</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{winnings.length}</div>
          <div className="stat-label">Total Wins</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">£{totalWon.toFixed(2)}</div>
          <div className="stat-label">Total Winnings</div>
        </div>
      </div>

      {/* Subscription Section */}
      {!isSubscribed() ? (
        <div className="card" style={{ marginBottom: '32px' }} id="subscription-section">
          <h2 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Choose Your Plan</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Subscribe to enter monthly prize draws and support a charity of your choice.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', maxWidth: '600px' }}>
            <div className="card-glass" style={{ textAlign: 'center', padding: '28px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Monthly</h3>
              <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: '12px' }}>
                <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>£9.99</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/mo</span>
              </div>
              <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => handleSubscribe('monthly')} id="subscribe-monthly">
                Subscribe Monthly
              </button>
            </div>
            <div className="card-glass" style={{ textAlign: 'center', padding: '28px', borderColor: 'var(--accent-primary)' }}>
              <span className="badge badge-info" style={{ marginBottom: '8px' }}>Save 20%</span>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Yearly</h3>
              <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: '12px' }}>
                <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>£95.88</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/yr</span>
              </div>
              <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => handleSubscribe('yearly')} id="subscribe-yearly">
                Subscribe Yearly
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="card" style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Subscription Active ✅</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Plan: {subscription?.subscription?.plan_type || 'N/A'} · 
                Renews: {subscription?.subscription?.current_period_end ? new Date(subscription.subscription.current_period_end).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={handleManageSubscription} id="manage-sub">
              Manage Subscription
            </button>
          </div>
        </div>
      )}

      {/* Recent Scores */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Your Latest Scores</h3>
        {scores.length > 0 ? (
          <div className="draw-numbers" style={{ justifyContent: 'flex-start' }}>
            {scores.map((s, i) => (
              <div className="draw-ball" key={i} style={{ width: '50px', height: '50px', fontSize: '1.1rem' }}>
                {s.score}
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No scores entered yet. Go to My Scores to add your first score.</p>
        )}
      </div>

      {/* Recent Winnings */}
      {winnings.length > 0 && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Recent Winnings</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Match</th>
                  <th>Prize</th>
                  <th>Verification</th>
                  <th>Payment</th>
                </tr>
              </thead>
              <tbody>
                {winnings.slice(0, 5).map((w) => (
                  <tr key={w.id}>
                    <td>{w.match_type}-Number Match</td>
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
