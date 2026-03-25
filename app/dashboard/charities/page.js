'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { charitiesAPI, authAPI } from '@/lib/api';

export default function MyCharityPage() {
  const { user, checkAuth } = useAuth();
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedCharity, setSelectedCharity] = useState(user?.profile?.charity_id || '');
  const [percentage, setPercentage] = useState(user?.profile?.charity_percentage || 10);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadCharities();
  }, []);

  useEffect(() => {
    if (user?.profile) {
      setSelectedCharity(user.profile.charity_id || '');
      setPercentage(user.profile.charity_percentage || 10);
    }
  }, [user]);

  async function loadCharities() {
    try {
      const data = await charitiesAPI.getAll();
      setCharities(data.charities || []);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setSuccess('');
    try {
      await authAPI.updateProfile({
        charity_id: selectedCharity || null,
        charity_percentage: parseInt(percentage),
      });
      await checkAuth();
      setSuccess('Charity preferences updated!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      alert('Failed to update: ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  const currentCharity = charities.find(c => c.id === selectedCharity);

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>My Charity</h1>
      <p className="subtitle">Choose a charity to support with your subscription. Minimum 10% contribution.</p>

      {success && <div className="alert alert-success">{success}</div>}

      {/* Current Selection */}
      {currentCharity && (
        <div className="card" style={{ marginBottom: '24px', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <img
            src={currentCharity.image_url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=200'}
            alt={currentCharity.name}
            style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
          />
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Currently Supporting: {currentCharity.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Contributing {percentage}% of your subscription
            </p>
          </div>
          <div className="badge badge-success">Active</div>
        </div>
      )}

      {/* Percentage Slider */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Contribution Percentage</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <input
            type="range"
            min="10"
            max="100"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value)}
            style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
            id="charity-percentage"
          />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-primary)', minWidth: '60px', textAlign: 'center' }}>
            {percentage}%
          </span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}>
          Minimum: 10%. You may voluntarily increase your contribution above the minimum.
        </p>
      </div>

      {/* Charity Selection */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Select a Charity</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {charities.map((charity) => (
            <div
              key={charity.id}
              onClick={() => setSelectedCharity(charity.id)}
              id={`select-charity-${charity.id}`}
              style={{
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                border: selectedCharity === charity.id
                  ? '2px solid var(--accent-primary)'
                  : '1px solid var(--border-subtle)',
                background: selectedCharity === charity.id
                  ? 'rgba(99, 102, 241, 0.05)'
                  : 'var(--bg-glass)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              <img
                src={charity.image_url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=300'}
                alt={charity.name}
                style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '12px' }}
              />
              <h4 style={{ fontSize: '0.95rem', marginBottom: '4px' }}>{charity.name}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                {charity.description?.slice(0, 80)}...
              </p>
            </div>
          ))}
        </div>
      </div>

      <button
        className="btn btn-primary"
        onClick={handleSave}
        disabled={saving}
        id="save-charity-btn"
      >
        {saving ? 'Saving...' : 'Save Charity Preferences'}
      </button>
    </>
  );
}
