import React from 'react';
import { useApp } from '../context/AppContext';

export default function DashboardPage() {
  const { invoices, customers } = useApp();
  const totalSales = invoices.reduce((s, i) => s + i.total, 0);

  const cardStyle = {
    background: 'var(--color-background-primary)',
    border: '0.5px solid var(--color-border-tertiary)',
    borderRadius: 'var(--border-radius-lg)',
    padding: '1.25rem',
  };

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: '1.5rem' }}>Dashboard</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: '2rem' }}>
        <div style={cardStyle}>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Total Sales</p>
          <p style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>₹{totalSales.toLocaleString('en-IN')}</p>
          <p style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginTop: 4 }}>This month</p>
        </div>
        <div style={cardStyle}>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Invoices</p>
          <p style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>{invoices.length}</p>
          <p style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginTop: 4 }}>Generated</p>
        </div>
        <div style={cardStyle}>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Customers</p>
          <p style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>{customers.length}</p>
          <p style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginTop: 4 }}>Registered</p>
        </div>
      </div>

      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
          <p style={{ fontWeight: 500, fontSize: 14 }}>Recent Invoices</p>
        </div>
        <table style={{ width: '100%', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--color-background-secondary)' }}>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Bill No.</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Customer</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Date</th>
              <th style={{ padding: '8px 16px', textAlign: 'right', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(i => (
              <tr key={i.billNo} style={{ borderTop: '0.5px solid var(--color-border-tertiary)' }}>
                <td style={{ padding: '10px 16px', fontWeight: 500 }}>#{i.billNo}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{i.customer}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{i.date}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right' }}>₹{i.total.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
