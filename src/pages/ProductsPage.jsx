import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ProductsPage() {
  const { products, addProduct } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', unit: '', rate: '' });

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    if (!form.name.trim()) {
      alert('Please enter a product name');
      return;
    }
    addProduct({ name: form.name.trim(), unit: form.unit.trim() || 'Pcs', rate: parseFloat(form.rate) || 0 });
    setForm({ name: '', unit: '', rate: '' });
    setShowForm(false);
  }

  const labelStyle = { fontSize: 11, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>Products</h2>
        <button onClick={() => setShowForm(s => !s)} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
          + Add Product
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Product Name</label>
              <input value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="e.g. Daal" />
            </div>
            <div>
              <label style={labelStyle}>Unit</label>
              <input value={form.unit} onChange={e => handleChange('unit', e.target.value)} placeholder="Kg / Ltr / Pcs" />
            </div>
            <div>
              <label style={labelStyle}>Rate (₹)</label>
              <input type="number" value={form.rate} onChange={e => handleChange('rate', e.target.value)} placeholder="0.00" />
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
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Unit</th>
              <th style={{ padding: '8px 16px', textAlign: 'right', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Rate (₹)</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} style={{ borderTop: '0.5px solid var(--color-border-tertiary)' }}>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{i + 1}</td>
                <td style={{ padding: '10px 16px', fontWeight: 500 }}>{p.name}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{p.unit}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right' }}>₹{p.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
