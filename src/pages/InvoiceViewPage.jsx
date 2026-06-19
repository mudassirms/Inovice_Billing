import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import InvoicePreview from '../components/InvoicePreview';

export default function InvoiceViewPage() {
  const { billNo } = useParams();
  const { getInvoiceByBillNo } = useApp();
  const navigate = useNavigate();
  const saved = getInvoiceByBillNo(billNo);

  if (!saved) {
    return (
      <div>
        <p style={{ marginBottom: 12 }}>Invoice #{billNo} was not found.</p>
        <button onClick={() => navigate('/invoices')} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
          ← Back to Invoices
        </button>
      </div>
    );
  }

  // Reshape the saved invoice record into the props InvoicePreview expects
  const previewInvoice = {
    billNo: saved.billNo,
    date: saved.date,
    customerName: saved.customer,
    cgst: saved.cgst,
    sgst: saved.sgst,
    items: saved.items,
  };

  function handlePrint() {
    window.print();
  }

  return (
    <div>
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/invoices" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontSize: 13 }}>← Back</Link>
          <h2 style={{ fontSize: 18, fontWeight: 500 }}>Invoice #{saved.billNo}</h2>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--color-text-secondary)', alignSelf: 'center', marginRight: 4 }}>
            Payment: {saved.paymentMode || 'Cash'}
          </span>
          <button onClick={handlePrint} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
            🖨️ Print
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 500 }}>
        <div id="invoice-print-area">
          <InvoicePreview invoice={previewInvoice} />
        </div>
      </div>
    </div>
  );
}
