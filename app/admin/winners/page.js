'use client';
import { useState, useEffect } from 'react';
import { winnersAPI } from '@/lib/api';

export default function AdminWinnersPage() {
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWinners();
  }, []);

  async function loadWinners() {
    try {
      const data = await winnersAPI.getAll();
      setWinners(data.winners || []);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(id, status) {
    try {
      await winnersAPI.verify(id, status);
      await loadWinners();
    } catch (err) {
      alert('Failed to verify: ' + err.message);
    }
  }

  async function handlePayout(id) {
    if (!confirm('Mark this winner as paid?')) return;
    try {
      await winnersAPI.payout(id);
      await loadWinners();
    } catch (err) {
      alert('Failed to update payout: ' + err.message);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>Winners Management</h1>
      <p className="subtitle">Verify winner submissions and manage payouts</p>

      {winners.length > 0 ? (
        <div style={{ display: 'grid', gap: '16px' }}>
          {winners.map((winner) => (
            <div className="card" key={winner.id} id={`admin-winner-${winner.id}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>
                    {winner.profiles?.full_name || 'Unknown User'}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {winner.profiles?.email} · {winner.match_type}-Number Match · 
                    Draw: {winner.draws?.draw_date ? new Date(winner.draws.draw_date).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-display)' }}>
                    £{winner.prize_amount?.toFixed(2)}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '4px', justifyContent: 'flex-end' }}>
                    <span className={`badge ${winner.verification_status === 'approved' ? 'badge-success' : winner.verification_status === 'rejected' ? 'badge-danger' : 'badge-warning'}`}>
                      {winner.verification_status}
                    </span>
                    <span className={`badge ${winner.payment_status === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                      {winner.payment_status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Proof Image */}
              {winner.proof_url && (
                <div style={{ marginBottom: '16px' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Submitted Proof:</p>
                  <a href={winner.proof_url} target="_blank" rel="noopener noreferrer">
                    <img
                      src={winner.proof_url}
                      alt="Proof"
                      style={{ maxWidth: '400px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}
                    />
                  </a>
                </div>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {winner.verification_status === 'pending' && (
                  <>
                    <button className="btn btn-primary btn-sm" onClick={() => handleVerify(winner.id, 'approved')} id={`approve-${winner.id}`}>
                      ✅ Approve
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleVerify(winner.id, 'rejected')} id={`reject-${winner.id}`}>
                      ❌ Reject
                    </button>
                  </>
                )}
                {winner.verification_status === 'approved' && winner.payment_status === 'pending' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handlePayout(winner.id)} id={`payout-${winner.id}`}>
                    💰 Mark as Paid
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ fontSize: '3rem', marginBottom: '16px' }}>🏆</p>
          <h3>No Winners Yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Winners will appear here after a draw is published.</p>
        </div>
      )}
    </>
  );
}
