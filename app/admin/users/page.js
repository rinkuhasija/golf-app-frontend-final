'use client';
import { useState, useEffect } from 'react';
import { adminAPI } from '@/lib/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await adminAPI.getUsers();
      setUsers(data.users || []);
    } catch (err) {
      // empty
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateUser() {
    setSaving(true);
    try {
      await adminAPI.updateUser(editingUser.id, {
        full_name: editingUser.full_name,
        role: editingUser.role,
        subscription_status: editingUser.subscription_status,
      });
      setEditingUser(null);
      await loadUsers();
    } catch (err) {
      alert('Failed to update user: ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <>
      <h1>User Management</h1>
      <p className="subtitle">View and manage all registered users</p>

      {/* Edit Modal */}
      {editingUser && (
        <div className="modal-overlay" onClick={() => setEditingUser(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit User</h2>
            <div className="form-group">
              <label>Full Name</label>
              <input className="form-input" value={editingUser.full_name || ''} onChange={(e) => setEditingUser({ ...editingUser, full_name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select className="form-input" value={editingUser.role} onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="form-group">
              <label>Subscription Status</label>
              <select className="form-input" value={editingUser.subscription_status} onChange={(e) => setEditingUser({ ...editingUser, subscription_status: e.target.value })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="cancelled">Cancelled</option>
                <option value="lapsed">Lapsed</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => setEditingUser(null)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleUpdateUser} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Subscription</th>
              <th>Charity %</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ fontWeight: 600 }}>{user.full_name}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{user.email}</td>
                <td><span className={`badge ${user.role === 'admin' ? 'badge-danger' : 'badge-info'}`}>{user.role}</span></td>
                <td><span className={`badge ${user.subscription_status === 'active' ? 'badge-success' : 'badge-warning'}`}>{user.subscription_status}</span></td>
                <td>{user.charity_percentage}%</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingUser({ ...user })} id={`edit-user-${user.id}`}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
