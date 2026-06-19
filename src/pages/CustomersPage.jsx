import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function CustomersPage() {
  const { customers, addCustomer } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', place: '', phone: '', gst: '' });

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    if (!form.name.trim()) {
      alert('Please enter a name');
      return;
    }
    addCustomer({ name: form.name.trim(), place: form.place.trim(), phone: form.phone.trim(), gst: form.gst.trim() });
    setForm({ name: '', place: '', phone: '', gst: '' });
    setShowForm(false);
  }

  const labelStyle = { fontSize: 11, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>Customers</h2>
        <button onClick={() => setShowForm(s => !s)} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
          + Add Customer
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Name</label>
              <input value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="Customer name" />
            </div>
            <div>
              <label style={labelStyle}>Place</label>
              <input value={form.place} onChange={e => handleChange('place', e.target.value)} placeholder="City/Town" />
            </div>
            <div>
              <label style={labelStyle}>Phone</label>
              <input value={form.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="10-digit number" />
            </div>
            <div>
              <label style={labelStyle}>GST No. (optional)</label>
              <input value={form.gst} onChange={e => handleChange('gst', e.target.value)} placeholder="29XXXXX..." />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={handleSave} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>Save</button>
            <button onClick={() => setShowForm(false)} style={{ background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', border: '0.5px solid var(--color-border-secondary)', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
        <table style={{ width: '100%', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--color-background-secondary)' }}>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>#</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Name</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Place</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Phone</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>GST</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={c.id} style={{ borderTop: '0.5px solid var(--color-border-tertiary)' }}>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{i + 1}</td>
                <td style={{ padding: '10px 16px', fontWeight: 500 }}>{c.name}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{c.place}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{c.phone}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{c.gst || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
