'use client';
import { useState, useEffect } from 'react';
import { drawsAPI } from '@/lib/api';

export default function AdminDrawsPage() {
  const [draws, setDraws] = useState([]);
  const [simulation, setSimulation] = useState(null);
  const [drawType, setDrawType] = useState('random');
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    loadDraws();
  }, []);

  async function loadDraws() {
    try {
      const data = await drawsAPI.getAll();
      setDraws(data.draws || []);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  async function handleSimulate() {
    setSimulating(true);
    setSimulation(null);
    try {
      const data = await drawsAPI.simulate(drawType);
      setSimulation(data);
    } catch (err) {
      alert('Simulation failed: ' + err.message);
    } finally {
      setSimulating(false);
    }
  }

  async function handlePublish() {
    if (!confirm('Publish draw results? This will notify all subscribers.')) return;
    setPublishing(true);
    try {
      await drawsAPI.publish(drawType);
      setSimulation(null);
      await loadDraws();
      alert('Draw published successfully!');
    } catch (err) {
      alert('Publish failed: ' + err.message);
    } finally {
      setPublishing(false);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>Draw Management</h1>
      <p className="subtitle">Configure, simulate, and publish monthly draws</p>

      {/* Draw Controls */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Draw Configuration</h3>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ marginBottom: 0, minWidth: '200px' }}>
            <label>Draw Type</label>
            <select className="form-input" value={drawType} onChange={(e) => setDrawType(e.target.value)} id="draw-type-select">
              <option value="random">Random Generation</option>
              <option value="algorithmic">Algorithmic (Frequency-Weighted)</option>
            </select>
          </div>
          <button className="btn btn-secondary" onClick={handleSimulate} disabled={simulating} id="simulate-btn">
            {simulating ? '⏳ Simulating...' : '🧪 Run Simulation'}
          </button>
          <button className="btn btn-primary" onClick={handlePublish} disabled={publishing} id="publish-btn">
            {publishing ? '⏳ Publishing...' : '📢 Publish Draw'}
          </button>
        </div>
      </div>

      {/* Simulation Results */}
      {simulation && (
        <div className="card" style={{ marginBottom: '24px', borderColor: 'rgba(245, 158, 11, 0.3)' }} id="simulation-results">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Simulation Results</h3>
            <span className="badge badge-warning">Preview Only</span>
          </div>

          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Type: {simulation.draw_type} · Entries: {simulation.total_entries}
          </p>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Winning Numbers</p>
            <div className="draw-numbers" style={{ justifyContent: 'flex-start' }}>
              {simulation.winning_numbers?.map((n, i) => (
                <div className="draw-ball" key={i}>{n}</div>
              ))}
            </div>
          </div>

          <div className="stats-grid" style={{ marginBottom: '16px' }}>
            <div className="stat-card">
              <div className="stat-value">£{simulation.prize_pool.total_pool?.toFixed(2)}</div>
              <div className="stat-label">Total Pool</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">£{simulation.prize_pool.five_match_pool?.toFixed(2)}</div>
              <div className="stat-label">5-Match Pool</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{simulation.winners?.length || 0}</div>
              <div className="stat-label">Winners</div>
            </div>
          </div>

          {simulation.winners?.length > 0 && (
            <div className="table-container">
              <table>
                <thead>
                  <tr><th>Name</th><th>Match</th><th>Prize</th></tr>
                </thead>
                <tbody>
                  {simulation.winners.map((w, i) => (
                    <tr key={i}>
                      <td>{w.name || 'User'}</td>
                      <td>{w.match_type}-Match</td>
                      <td>£{w.prize_amount?.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Draw History */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Draw History</h3>
        {draws.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Winning Numbers</th>
                </tr>
              </thead>
              <tbody>
                {draws.map((draw) => (
                  <tr key={draw.id}>
                    <td>{new Date(draw.draw_date).toLocaleDateString()}</td>
                    <td style={{ textTransform: 'capitalize' }}>{draw.draw_type}</td>
                    <td><span className={`badge ${draw.status === 'published' ? 'badge-success' : 'badge-warning'}`}>{draw.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {draw.winning_numbers?.map((n, i) => (
                          <span key={i} style={{ width: '32px', height: '32px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(99,102,241,0.15)', color: 'var(--accent-primary)', borderRadius: '50%', fontSize: '0.8rem', fontWeight: 700 }}>
                            {n}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
            No draws have been published yet.
          </p>
        )}
      </div>
    </>
  );
}
