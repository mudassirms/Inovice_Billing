import React from 'react';
import { numToWords } from '../utils/numToWords';

export default function InvoicePreview({ invoice }) {
  const subtotal = invoice.items.reduce((s, i) => s + (parseFloat(i.amount) || 0), 0);
  const cgstAmt = subtotal * (parseFloat(invoice.cgst) || 0) / 100;
  const sgstAmt = subtotal * (parseFloat(invoice.sgst) || 0) / 100;
  const total = subtotal + cgstAmt + sgstAmt;

  const cell = { border: '1px solid #333', padding: '4px' };

  return (
    <div>
      <p style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 8, textAlign: 'center', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        Invoice Preview
      </p>
      <div style={{ background: '#FEFBE8', border: '2px solid #1a1a2e', padding: 16, fontFamily: 'serif', fontSize: 13 }}>
        <div style={{ borderBottom: '1px solid #333', paddingBottom: 8, marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#333' }}>
            <span>GST : 29FPIPB1194E1ZX</span>
            <span>Cell : 08331-235654</span>
          </div>
          <div style={{ textAlign: 'center', margin: '6px 0' }}>
            <div style={{ fontSize: 20, fontWeight: 'bold', letterSpacing: 1 }}>H M TRADERS</div>
            <div style={{ fontSize: 10, marginTop: 2 }}>Opp. Omkar Clinic, Near Quba Masjid, KUDACHI - 591311.</div>
            <div style={{ fontSize: 10 }}>TAL : Raibag, Dist : Belagavi</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
            <div style={{ fontSize: 12 }}>Bill No. <strong style={{ fontSize: 16, color: '#cc0000' }}>{invoice.billNo || '—'}</strong></div>
            <div style={{ border: '2px solid #333', padding: '2px 10px', fontSize: 11, fontWeight: 'bold' }}>CASH / CREDIT MEMO</div>
            <div style={{ fontSize: 11 }}>Date: {invoice.date || new Date().toLocaleDateString('en-IN')}</div>
          </div>
        </div>

        <div style={{ marginBottom: 8, fontSize: 12, borderBottom: '1px solid #999', paddingBottom: 6 }}>
          <span style={{ fontWeight: 'bold' }}>To:</span> {invoice.customerName || '_____________________________'}
        </div>

        <table style={{ width: '100%', border: '1px solid #333', borderCollapse: 'collapse', fontSize: 11 }}>
          <thead>
            <tr style={{ background: '#e8e0b0' }}>
              <th style={{ ...cell, width: 28 }}>Sr.<br />No.</th>
              <th style={{ ...cell, textAlign: 'left' }}>Description</th>
              <th style={{ ...cell, width: 60 }}>Qty</th>
              <th style={{ ...cell, width: 40 }}>Rate</th>
              <th style={{ ...cell, width: 60 }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, i) => (
              <tr key={i}>
                <td style={{ ...cell, padding: '4px 2px', textAlign: 'center' }}>{i + 1}</td>
                <td style={cell}>{item.desc || ''}</td>
                <td style={{ ...cell, textAlign: 'center' }}>{item.qty ? item.qty + (item.unit ? ' ' + item.unit : '') : ''}</td>
                <td style={{ ...cell, textAlign: 'center' }}>{item.rate || ''}</td>
                <td style={{ ...cell, textAlign: 'right' }}>{item.amount ? item.amount.toLocaleString('en-IN') : ''}</td>
              </tr>
            ))}
            <tr style={{ height: 30 }}><td style={cell} colSpan={5}></td></tr>
            <tr>
              <td colSpan={3} style={{ border: 0 }}></td>
              <td style={{ ...cell, padding: '3px 4px', fontSize: 10 }}>SGST {invoice.sgst ? invoice.sgst + '%' : '—'}</td>
              <td style={{ ...cell, padding: '3px 4px', textAlign: 'right', fontSize: 10 }}>{sgstAmt ? '₹' + sgstAmt.toFixed(2) : 'Nill'}</td>
            </tr>
            <tr>
              <td colSpan={3} style={{ border: 0 }}></td>
              <td style={{ ...cell, padding: '3px 4px', fontSize: 10 }}>CGST {invoice.cgst ? invoice.cgst + '%' : '—'}</td>
              <td style={{ ...cell, padding: '3px 4px', textAlign: 'right', fontSize: 10 }}>{cgstAmt ? '₹' + cgstAmt.toFixed(2) : 'Nill'}</td>
            </tr>
            <tr style={{ background: '#e8e0b0' }}>
              <td colSpan={3} style={{ border: 0 }}></td>
              <td style={{ ...cell, fontWeight: 'bold' }}>Total</td>
              <td style={{ ...cell, textAlign: 'right', fontWeight: 'bold' }}>₹{total.toLocaleString('en-IN')}</td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginTop: 8, borderTop: '1px solid #333', paddingTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: '#555' }}>Rs. in Words</div>
            <div style={{ fontSize: 11, fontStyle: 'italic' }}>{total ? numToWords(total) : '—'}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: '#555' }}>For, H. M. Traders</div>
            <div style={{ height: 28 }}></div>
            <div style={{ fontSize: 10, borderTop: '1px solid #333', paddingTop: 2 }}>Authorised Signatory</div>
          </div>
        </div>
      </div>
    </div>
  );
}
