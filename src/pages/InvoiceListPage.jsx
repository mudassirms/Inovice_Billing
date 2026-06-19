import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function InvoiceListPage() {
  const { invoices } = useApp();
  const navigate = useNavigate();

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>Invoices</h2>
        <button onClick={() => navigate('/invoice/new')} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
          + New Bill
        </button>
      </div>
      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
        <table style={{ width: '100%', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--color-background-secondary)' }}>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Bill No.</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Customer</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Items</th>
              <th style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Date</th>
              <th style={{ padding: '8px 16px', textAlign: 'right', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(i => (
              <tr
                key={i.billNo}
                onClick={() => navigate(`/invoice/${i.billNo}`)}
                style={{ borderTop: '0.5px solid var(--color-border-tertiary)', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-background-secondary)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '10px 16px', fontWeight: 500 }}>#{i.billNo}</td>
                <td style={{ padding: '10px 16px' }}>{i.customer}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{i.items.map(x => x.desc).join(', ')}</td>
                <td style={{ padding: '10px 16px', color: 'var(--color-text-secondary)' }}>{i.date}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontWeight: 500 }}>₹{i.total.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
