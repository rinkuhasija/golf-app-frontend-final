'use client';
import { useState, useEffect } from 'react';
import { charitiesAPI } from '@/lib/api';

export default function AdminCharitiesPage() {
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCharity, setEditingCharity] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', image_url: '', featured: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCharities();
  }, []);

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

  function startEdit(charity) {
    setEditingCharity(charity);
    setForm({ name: charity.name, description: charity.description, image_url: charity.image_url || '', featured: charity.featured });
    setShowForm(true);
  }

  function startCreate() {
    setEditingCharity(null);
    setForm({ name: '', description: '', image_url: '', featured: false });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingCharity) {
        await charitiesAPI.update(editingCharity.id, form);
      } else {
        await charitiesAPI.create(form);
      }
      setShowForm(false);
      await loadCharities();
    } catch (err) {
      alert('Failed to save charity: ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this charity?')) return;
    try {
      await charitiesAPI.delete(id);
      await loadCharities();
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h1>Charity Management</h1>
        <button className="btn btn-primary btn-sm" onClick={startCreate} id="add-charity-btn">
          + Add Charity
        </button>
      </div>
      <p className="subtitle">Add, edit, and manage charity listings</p>

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCharity ? 'Edit Charity' : 'Add Charity'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Charity Name</label>
                <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required id="charity-name-input" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required id="charity-desc-input" />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input className="form-input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." id="charity-img-input" />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} id="charity-featured-input" />
                  Featured on homepage
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving...' : (editingCharity ? 'Update' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Charity List */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Featured</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {charities.map((charity) => (
              <tr key={charity.id}>
                <td>
                  <img
                    src={charity.image_url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=100'}
                    alt={charity.name}
                    style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{charity.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{charity.description?.slice(0, 60)}...</div>
                </td>
                <td>{charity.featured ? <span className="badge badge-success">Yes</span> : <span className="badge badge-warning">No</span>}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(charity.created_at).toLocaleDateString()}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => startEdit(charity)} id={`edit-charity-${charity.id}`}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(charity.id)} id={`delete-charity-${charity.id}`}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
