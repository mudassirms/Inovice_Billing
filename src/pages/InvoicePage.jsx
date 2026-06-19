import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import InvoicePreview from '../components/InvoicePreview';

const UNIT_OPTIONS = ['Kg', 'Ltr', 'Pcs', 'Box', 'Bag'];

export default function InvoicePage() {
  const { invoice, setInvoice, customers, saveInvoice } = useApp();
  const navigate = useNavigate();

  function updateField(field, value) {
    setInvoice(prev => ({ ...prev, [field]: value }));
  }

  function updateDate(value) {
    const d = value ? new Date(value) : new Date();
    updateField('date', d.toLocaleDateString('en-IN'));
  }

  function updateItem(idx, field, value) {
    setInvoice(prev => {
      const items = prev.items.map((item, i) => {
        if (i !== idx) return item;
        const updated = { ...item, [field]: value };
        const q = parseFloat(updated.qty) || 0;
        const r = parseFloat(updated.rate) || 0;
        updated.amount = q * r;
        return updated;
      });
      return { ...prev, items };
    });
  }

  function addItem() {
    setInvoice(prev => ({ ...prev, items: [...prev.items, { desc: '', qty: '', unit: '', rate: '', amount: 0 }] }));
  }

  function removeItem(idx) {
    setInvoice(prev => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((_, i) => i !== idx) };
    });
  }

  function handleSave() {
    if (!invoice.customerName) {
      alert('Please enter customer name');
      return;
    }
    const billNo = saveInvoice();
    navigate(`/invoice/${billNo}`);
  }

  function handlePrint() {
    if (!invoice.customerName) {
      alert('Please enter customer name before printing');
      return;
    }
    window.print();
  }

  const labelStyle = { fontSize: 11, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 };
  const cardStyle = { background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 'var(--border-radius-lg)', padding: '1.25rem', marginBottom: '1rem' };
  const sectionTitle = { fontSize: 12, fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>New Invoice</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={handlePrint} style={{ background: 'var(--color-background-primary)', color: 'var(--color-text-primary)', border: '0.5px solid var(--color-border-secondary)', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
            🖨️ Print
          </button>
          <button onClick={handleSave} style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '8px 16px', fontSize: 13 }}>
            💾 Submit / Save Bill
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* LEFT: FORM */}
        <div>
          <div style={cardStyle}>
            <p style={sectionTitle}>Bill Details</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
              <div>
                <label style={labelStyle}>Bill No.</label>
                <input value={invoice.billNo} onChange={e => updateField('billNo', e.target.value)} placeholder="360" />
              </div>
              <div>
                <label style={labelStyle}>Date</label>
                <input type="date" defaultValue={new Date().toISOString().slice(0, 10)} onChange={e => updateDate(e.target.value)} />
              </div>
            </div>
            <div style={{ marginBottom: 10 }}>
              <label style={labelStyle}>Customer Name</label>
              <input
                list="custList"
                value={invoice.customerName}
                onChange={e => updateField('customerName', e.target.value.split(' - ')[0])}
                placeholder="Type or select customer"
              />
              <datalist id="custList">
                {customers.map(c => <option key={c.id} value={`${c.name} - ${c.place}`} />)}
              </datalist>
            </div>
            <div>
              <label style={labelStyle}>Payment Mode</label>
              <select value={invoice.paymentMode} onChange={e => updateField('paymentMode', e.target.value)} style={{ padding: '8px 10px', fontSize: 14 }}>
                <option value="Cash">Cash</option>
                <option value="Credit">Credit</option>
                <option value="UPI">UPI</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
          </div>

          <div style={cardStyle}>
            <p style={sectionTitle}>Items</p>
            <table style={{ width: '100%', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--color-background-secondary)' }}>
                  <th style={{ padding: '6px 4px', textAlign: 'center', fontWeight: 500, fontSize: 11, color: 'var(--color-text-secondary)' }}>Sr</th>
                  <th style={{ padding: '6px 4px', textAlign: 'left', fontWeight: 500, fontSize: 11, color: 'var(--color-text-secondary)' }}>Description</th>
                  <th style={{ padding: '6px 4px', textAlign: 'left', fontWeight: 500, fontSize: 11, color: 'var(--color-text-secondary)' }}>Qty</th>
                  <th style={{ padding: '6px 4px', textAlign: 'left', fontWeight: 500, fontSize: 11, color: 'var(--color-text-secondary)' }}>Unit</th>
                  <th style={{ padding: '6px 4px', textAlign: 'left', fontWeight: 500, fontSize: 11, color: 'var(--color-text-secondary)' }}>Rate</th>
                  <th style={{ padding: '6px 4px', textAlign: 'right', fontWeight: 500, fontSize: 11, color: 'var(--color-text-secondary)' }}>Amt</th>
                  <th style={{ padding: '6px 4px' }}></th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ padding: 4, color: 'var(--color-text-secondary)', textAlign: 'center', fontSize: 12 }}>{idx + 1}</td>
                    <td style={{ padding: 4 }}>
                      <input value={item.desc} onChange={e => updateItem(idx, 'desc', e.target.value)} placeholder="Description" style={{ fontSize: 12 }} />
                    </td>
                    <td style={{ padding: 4 }}>
                      <input value={item.qty} onChange={e => updateItem(idx, 'qty', e.target.value)} placeholder="Qty" style={{ fontSize: 12 }} />
                    </td>
                    <td style={{ padding: 4 }}>
                      <select value={item.unit} onChange={e => updateItem(idx, 'unit', e.target.value)} style={{ fontSize: 12, padding: 6 }}>
                        <option value="">Unit</option>
                        {UNIT_OPTIONS.map(u => <option key={u} value={u}>{u}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: 4 }}>
                      <input type="number" value={item.rate} onChange={e => updateItem(idx, 'rate', e.target.value)} placeholder="Rate" style={{ fontSize: 12 }} />
                    </td>
                    <td style={{ padding: 4, textAlign: 'right', fontSize: 13, fontWeight: 500, minWidth: 70 }}>₹{(item.amount || 0).toLocaleString('en-IN')}</td>
                    <td style={{ padding: 4, textAlign: 'center' }}>
                      <button onClick={() => removeItem(idx)} style={{ background: 'none', border: 'none', color: 'var(--color-text-tertiary)', cursor: 'pointer', fontSize: 14, padding: '2px 4px' }}>✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={addItem} style={{ marginTop: 10, background: 'var(--color-background-secondary)', border: '0.5px dashed var(--color-border-secondary)', borderRadius: 'var(--border-radius-md)', padding: '7px 12px', fontSize: 12, color: 'var(--color-text-secondary)', width: '100%' }}>
              + Add item
            </button>
          </div>

          <div style={cardStyle}>
            <p style={sectionTitle}>GST (optional)</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={labelStyle}>CGST %</label>
                <input type="number" step="0.5" value={invoice.cgst} onChange={e => updateField('cgst', e.target.value)} placeholder="e.g. 2.5" />
              </div>
              <div>
                <label style={labelStyle}>SGST %</label>
                <input type="number" step="0.5" value={invoice.sgst} onChange={e => updateField('sgst', e.target.value)} placeholder="e.g. 2.5" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: PREVIEW */}
        <div>
          <div id="invoice-print-area">
            <InvoicePreview invoice={invoice} />
          </div>
          <div className="no-print" style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={handlePrint} style={{ flex: 1, background: 'var(--color-background-primary)', color: 'var(--color-text-primary)', border: '0.5px solid var(--color-border-secondary)', borderRadius: 'var(--border-radius-md)', padding: '10px', fontSize: 13 }}>
              🖨️ Print Invoice
            </button>
            <button onClick={handleSave} style={{ flex: 1, background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 'var(--border-radius-md)', padding: '10px', fontSize: 13 }}>
              ✅ Submit Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
