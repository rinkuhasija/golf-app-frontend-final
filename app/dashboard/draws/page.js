'use client';
import { useState, useEffect } from 'react';
import { drawsAPI } from '@/lib/api';

export default function DrawsPage() {
  const [draws, setDraws] = useState([]);
  const [userResults, setUserResults] = useState({ entries: [], winnings: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [drawRes, resultRes] = await Promise.allSettled([
        drawsAPI.getAll(),
        drawsAPI.getUserResults(),
      ]);
      if (drawRes.status === 'fulfilled') setDraws(drawRes.value.draws || []);
      if (resultRes.status === 'fulfilled') setUserResults(resultRes.value);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>Draws</h1>
      <p className="subtitle">View past draw results and check if you've won</p>

      {/* User's Participation Summary */}
      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-value">{userResults.entries?.length || 0}</div>
          <div className="stat-label">Draws Entered</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{userResults.winnings?.length || 0}</div>
          <div className="stat-label">Times Won</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{draws.length}</div>
          <div className="stat-label">Total Draws</div>
        </div>
      </div>

      {/* Draw History */}
      {draws.length > 0 ? (
        <div style={{ display: 'grid', gap: '16px' }}>
          {draws.map((draw) => {
            const userEntry = userResults.entries?.find(e => e.draw_id === draw.id);
            const userWin = userResults.winnings?.find(w => w.draw_id === draw.id);

            return (
              <div className="card" key={draw.id} id={`draw-${draw.id}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Draw — {new Date(draw.draw_date).toLocaleDateString()}
                      <span className={`badge ${draw.status === 'published' ? 'badge-success' : 'badge-warning'}`}>
                        {draw.status}
                      </span>
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Type: {draw.draw_type} · {userEntry ? 'You participated' : 'You did not enter'}
                    </p>
                  </div>
                  {userWin && (
                    <div className="badge badge-success" style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
                      🏆 Winner — {userWin.match_type}-Match · £{userWin.prize_amount?.toFixed(2)}
                    </div>
                  )}
                </div>

                {/* Winning Numbers */}
                <div style={{ marginBottom: '12px' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '8px' }}>Winning Numbers</p>
                  <div className="draw-numbers" style={{ justifyContent: 'flex-start' }}>
                    {draw.winning_numbers?.map((num, i) => {
                      const isMatched = userEntry?.scores?.includes(num);
                      return (
                        <div className={`draw-ball ${isMatched ? 'matched' : ''}`} key={i} style={{ width: '44px', height: '44px', fontSize: '1rem' }}>
                          {num}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* User's Scores for this draw */}
                {userEntry && (
                  <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '8px' }}>Your Scores</p>
                    <div className="draw-numbers" style={{ justifyContent: 'flex-start' }}>
                      {userEntry.scores?.map((num, i) => {
                        const isMatched = draw.winning_numbers?.includes(num);
                        return (
                          <div
                            key={i}
                            style={{
                              width: '40px',
                              height: '40px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderRadius: '50%',
                              fontSize: '0.9rem',
                              fontWeight: 700,
                              background: isMatched ? 'var(--accent-emerald)' : 'var(--bg-glass)',
                              color: isMatched ? '#fff' : 'var(--text-secondary)',
                              border: `1px solid ${isMatched ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
                            }}
                          >
                            {num}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ fontSize: '3rem', marginBottom: '16px' }}>🎲</p>
          <h3>No Draws Yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            The first monthly draw hasn't happened yet. Stay tuned!
          </p>
        </div>
      )}
    </>
  );
}
