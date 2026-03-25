'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { scoresAPI } from '@/lib/api';

export default function ScoresPage() {
  const { isSubscribed } = useAuth();
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ score: '', played_date: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadScores();
  }, []);

  async function loadScores() {
    try {
      const data = await scoresAPI.getAll();
      setScores(data.scores || []);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const scoreNum = parseInt(form.score);
      if (scoreNum < 1 || scoreNum > 45) {
        throw new Error('Score must be between 1 and 45');
      }

      if (editingId) {
        await scoresAPI.update(editingId, { score: scoreNum, played_date: form.played_date });
      } else {
        await scoresAPI.create({ score: scoreNum, played_date: form.played_date });
      }

      setForm({ score: '', played_date: '' });
      setShowForm(false);
      setEditingId(null);
      await loadScores();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(score) {
    setEditingId(score.id);
    setForm({ score: score.score.toString(), played_date: score.played_date });
    setShowForm(true);
    setError('');
  }

  async function handleDelete(id) {
    if (confirm('Delete this score?')) {
      try {
        await scoresAPI.delete(id);
        await loadScores();
      } catch (err) {
        alert('Failed to delete score');
      }
    }
  }

  if (loading) {
    return <div className="loading-center"><div className="spinner"></div></div>;
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h1>My Scores</h1>
        {isSubscribed() && scores.length < 5 && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ score: '', played_date: '' }); setError(''); }}
            id="add-score-btn"
          >
            + Add Score
          </button>
        )}
      </div>
      <p className="subtitle">
        Enter your last 5 Stableford scores (1–45). Only the latest 5 are kept.
        {scores.length >= 5 && ' Adding a new score will replace the oldest.'}
      </p>

      {!isSubscribed() && (
        <div className="alert alert-info" style={{ marginBottom: '24px' }}>
          ℹ️ An active subscription is required to add scores.
        </div>
      )}

      {/* Score Entry Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '24px' }} id="score-form">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>
            {editingId ? 'Edit Score' : 'Add New Score'}
          </h3>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '16px', alignItems: 'end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="score-input">Score (1–45)</label>
              <input
                type="number"
                id="score-input"
                className="form-input"
                min="1"
                max="45"
                placeholder="e.g. 32"
                value={form.score}
                onChange={(e) => setForm({ ...form, score: e.target.value })}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="date-input">Date Played</label>
              <input
                type="date"
                id="date-input"
                className="form-input"
                value={form.played_date}
                onChange={(e) => setForm({ ...form, played_date: e.target.value })}
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn btn-primary btn-sm" disabled={submitting} id="save-score-btn">
                {submitting ? 'Saving...' : (editingId ? 'Update' : 'Add')}
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setShowForm(false); setEditingId(null); }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {isSubscribed() && scores.length >= 5 && !showForm && (
        <button
          className="btn btn-primary btn-sm"
          style={{ marginBottom: '24px' }}
          onClick={() => { setShowForm(true); setEditingId(null); setForm({ score: '', played_date: '' }); setError(''); }}
          id="replace-score-btn"
        >
          + Add Score (replaces oldest)
        </button>
      )}

      {/* Score Display */}
      {scores.length > 0 ? (
        <>
          {/* Visual Balls */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>Your Draw Numbers</p>
            <div className="draw-numbers">
              {scores.map((s, i) => (
                <div className="draw-ball" key={i}>{s.score}</div>
              ))}
            </div>
          </div>

          {/* Score Table */}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Score</th>
                  <th>Date Played</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score, i) => (
                  <tr key={score.id}>
                    <td>{i + 1}</td>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{score.score}</span>
                    </td>
                    <td>{new Date(score.played_date).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => startEdit(score)} id={`edit-score-${score.id}`}>
                          Edit
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(score.id)} id={`delete-score-${score.id}`}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ fontSize: '3rem', marginBottom: '16px' }}>🏌️</p>
          <h3>No Scores Yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            {isSubscribed() ? 'Click "Add Score" to enter your first Stableford score.' : 'Subscribe to start entering scores.'}
          </p>
        </div>
      )}
    </>
  );
}
