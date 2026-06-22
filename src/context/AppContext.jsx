import { createContext, useContext, useState, useRef } from 'react';

const AppContext = createContext(null);

const initialCustomers = [
  { id: 1, name: 'Junnediya Urdu Primary School', place: 'Kudachi', phone: '9876543210', gst: '' },
  { id: 2, name: 'Junnediya Kannada Primary School', place: 'Kudachi', phone: '9876543211', gst: '' },
  { id: 3, name: 'HM Abdul Kalam Urdu High School', place: 'Gokak', phone: '9845001234', gst: '' },
  { id: 4, name: 'Al-Ameen Educational Society', place: 'Belagavi', phone: '9900112233', gst: '29AABCA1234B1Z5' },
  { id: 5, name: 'Govt. Composite PU College', place: 'Raibag', phone: '9741122334', gst: '' },
];

const initialProducts = [
  { id: 1, name: 'Daal (Toor)', unit: 'Kg', rate: 110 },
  { id: 2, name: 'Rice (Sona Masoori)', unit: 'Kg', rate: 60 },
  { id: 3, name: 'Sugar', unit: 'Kg', rate: 45 },
  { id: 4, name: 'Wheat Flour (Atta)', unit: 'Kg', rate: 38 },
  { id: 5, name: 'Sunflower Oil', unit: 'Ltr', rate: 145 },
  { id: 6, name: 'Salt', unit: 'Kg', rate: 18 },
  { id: 7, name: 'Chana Dal', unit: 'Kg', rate: 95 },
  { id: 8, name: 'Moong Dal', unit: 'Kg', rate: 120 },
];

const initialInvoices = [
  {
    billNo: 359,
    customer: 'HM Abdul Kalam Urdu High School',
    total: 19800,
    date: '28/02/2026',
    paymentMode: 'Cash',
    items: [{ desc: 'Daal', qty: '180', unit: 'Kg', rate: 110, amount: 19800, cgst: '', sgst: '' }],
  },
  {
    billNo: 358,
    customer: 'Junnediya Urdu Primary School',
    total: 12600,
    date: '20/02/2026',
    paymentMode: 'Cash',
    items: [{ desc: 'Rice', qty: '210', unit: 'Kg', rate: 60, amount: 12600, cgst: '', sgst: '' }],
  },
  {
    billNo: 357,
    customer: 'Al-Ameen Educational Society',
    total: 9000,
    date: '15/02/2026',
    paymentMode: 'Cash',
    items: [{ desc: 'Sugar', qty: '200', unit: 'Kg', rate: 45, amount: 9000, cgst: '', sgst: '' }],
  },
];

function blankInvoice(billNo) {
  return {
    billNo: String(billNo),
    date: new Date().toLocaleDateString('en-IN'),
    customerName: '',
    customerPlace: '',
    // GST is now per-item; no invoice-level cgst/sgst
    items: [{ desc: '', qty: '', unit: '', rate: '', amount: 0, cgst: '', sgst: '' }],
    paymentMode: 'Cash',
  };
}

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [customers, setCustomers] = useState(initialCustomers);
  const [products, setProducts] = useState(initialProducts);
  const [invoices, setInvoices] = useState(initialInvoices);
  const nextBillNoRef = useRef(361);
  const [invoice, setInvoice] = useState(blankInvoice(360));

  function addCustomer(c) {
    setCustomers(prev => [...prev, { id: prev.length + 1, ...c }]);
  }

  function addProduct(p) {
    setProducts(prev => [...prev, { id: prev.length + 1, ...p }]);
  }

  function saveInvoice() {
    // Calculate total including per-item GST
    const total = invoice.items.reduce((sum, item) => {
      const base = parseFloat(item.amount) || 0;
      const cgstAmt = base * (parseFloat(item.cgst) || 0) / 100;
      const sgstAmt = base * (parseFloat(item.sgst) || 0) / 100;
      return sum + base + cgstAmt + sgstAmt;
    }, 0);

    const billNo = parseInt(invoice.billNo) || nextBillNoRef.current++;
    if (billNo >= nextBillNoRef.current) nextBillNoRef.current = billNo + 1;

    setInvoices(prev => [{
      billNo,
      customer: invoice.customerName,
      total,
      date: invoice.date,
      paymentMode: invoice.paymentMode,
      items: invoice.items.map(i => ({
        desc: i.desc,
        qty: i.qty,
        unit: i.unit,
        rate: parseFloat(i.rate),
        amount: i.amount,
        cgst: i.cgst,
        sgst: i.sgst,
      })),
    }, ...prev]);

    setInvoice(blankInvoice(nextBillNoRef.current++));
    return billNo;
  }

  function resetInvoiceForm() {
    setInvoice(blankInvoice(nextBillNoRef.current));
  }

  function getInvoiceByBillNo(billNo) {
    return invoices.find(inv => String(inv.billNo) === String(billNo)) || null;
  }

  const value = {
    isLoggedIn, setIsLoggedIn,
    customers, addCustomer,
    products, addProduct,
    invoices,
    invoice, setInvoice,
    saveInvoice, resetInvoiceForm,
    getInvoiceByBillNo,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}