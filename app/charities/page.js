'use client';
import { useState, useEffect } from 'react';
import { charitiesAPI } from '@/lib/api';

export default function CharitiesPage() {
  const [charities, setCharities] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharities();
  }, []);

  async function loadCharities() {
    try {
      const params = search ? `search=${encodeURIComponent(search)}` : '';
      const data = await charitiesAPI.getAll(params);
      setCharities(data.charities || []);
    } catch (err) {
      // Fallback to empty
      setCharities([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    loadCharities();
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Charity Directory</h1>
          <p>Discover and support charities making a difference through golf</p>
        </div>
      </div>

      <section className="section" id="charities-directory" style={{ paddingTop: '40px' }}>
        <div className="container">
          {/* Search */}
          <form onSubmit={handleSearch} style={{ maxWidth: '500px', margin: '0 auto 48px', display: 'flex', gap: '12px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Search charities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="charity-search"
            />
            <button type="submit" className="btn btn-primary" id="charity-search-btn">
              Search
            </button>
          </form>

          {loading ? (
            <div className="loading-center"><div className="spinner"></div></div>
          ) : (
            <div className="charity-grid">
              {charities.length > 0 ? charities.map((charity) => (
                <div className="charity-card" key={charity.id} id={`charity-${charity.id}`}>
                  <img
                    src={charity.image_url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600'}
                    alt={charity.name}
                    className="charity-card-image"
                  />
                  <div className="charity-card-body">
                    {charity.featured && <span className="badge badge-info" style={{ marginBottom: '8px' }}>Featured</span>}
                    <h3>{charity.name}</h3>
                    <p>{charity.description}</p>
                    {charity.events && charity.events.length > 0 && (
                      <div style={{ marginTop: '16px' }}>
                        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                          Upcoming Events
                        </h4>
                        {charity.events.map((event, i) => (
                          <p key={i} style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            📅 {event}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )) : (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 0' }}>
                  <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                    {search ? 'No charities found matching your search.' : 'Charities will appear here once added by admin.'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
