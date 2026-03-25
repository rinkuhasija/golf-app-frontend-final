'use client';
import { useState, useEffect, useRef } from 'react';
import { winnersAPI } from '@/lib/api';

export default function WinningsPage() {
  const [winnings, setWinnings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    loadWinnings();
  }, []);

  async function loadWinnings() {
    try {
      const data = await winnersAPI.getAll();
      setWinnings(data.winners || []);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  async function handleUploadProof(winnerId) {
    const file = fileRef.current?.files?.[0];
    if (!file) return alert('Please select a file');

    setUploading(winnerId);
    try {
      await winnersAPI.uploadProof(winnerId, file);
      await loadWinnings();
      alert('Proof uploaded successfully!');
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  const totalWon = winnings.reduce((sum, w) => sum + (w.prize_amount || 0), 0);
  const totalPaid = winnings.filter(w => w.payment_status === 'paid').reduce((sum, w) => sum + (w.prize_amount || 0), 0);
  const pendingCount = winnings.filter(w => w.verification_status === 'pending').length;

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>Winnings</h1>
      <p className="subtitle">View your prizes, upload verification proof, and track payments</p>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-value">£{totalWon.toFixed(2)}</div>
          <div className="stat-label">Total Won</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">£{totalPaid.toFixed(2)}</div>
          <div className="stat-label">Total Paid</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">Pending Verification</div>
        </div>
      </div>

      {winnings.length > 0 ? (
        <div style={{ display: 'grid', gap: '16px' }}>
          {winnings.map((win) => (
            <div className="card" key={win.id} id={`winning-${win.id}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>
                    {win.match_type}-Number Match 🏆
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Draw: {win.draws?.draw_date ? new Date(win.draws.draw_date).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--accent-emerald)' }}>
                    £{win.prize_amount?.toFixed(2)}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px', justifyContent: 'flex-end' }}>
                    <span className={`badge ${win.verification_status === 'approved' ? 'badge-success' : win.verification_status === 'rejected' ? 'badge-danger' : 'badge-warning'}`}>
                      {win.verification_status}
                    </span>
                    <span className={`badge ${win.payment_status === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                      {win.payment_status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Proof Upload */}
              {win.verification_status === 'pending' && !win.proof_url && (
                <div style={{ background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', padding: '16px', border: '1px solid var(--border-subtle)' }}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    📸 Upload a screenshot of your golf scores as proof of your results
                  </p>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <input type="file" ref={fileRef} accept="image/*" className="form-input" style={{ flex: 1 }} id={`proof-file-${win.id}`} />
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleUploadProof(win.id)}
                      disabled={uploading === win.id}
                      id={`upload-proof-${win.id}`}
                    >
                      {uploading === win.id ? 'Uploading...' : 'Upload'}
                    </button>
                  </div>
                </div>
              )}

              {win.proof_url && (
                <div style={{ marginTop: '12px' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Submitted Proof:</p>
                  <img
                    src={win.proof_url}
                    alt="Proof screenshot"
                    style={{ maxWidth: '300px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ fontSize: '3rem', marginBottom: '16px' }}>🏆</p>
          <h3>No Winnings Yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Keep playing! Your winning moment could be in the next draw.
          </p>
        </div>
      )}
    </>
  );
}
