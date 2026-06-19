import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/invoices', label: 'Invoices', icon: '🧾' },
  { to: '/invoice/new', label: 'New Bill', icon: '➕' },
  { to: '/customers', label: 'Customers', icon: '👥' },
  { to: '/products', label: 'Products', icon: '📦' },
];

export default function Layout({ children }) {
  const { setIsLoggedIn } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    setIsLoggedIn(false);
    navigate('/login');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div className="no-print" style={{ width: 200, background: '#1a1a2e', color: '#fff', padding: '1.25rem', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: 16, fontWeight: 500 }}>H M Traders</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Billing Software</div>
        </div>
        <nav style={{ flex: 1 }}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                width: '100%',
                padding: '8px 10px',
                background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                borderRadius: 'var(--border-radius-md)',
                fontSize: 13,
                marginBottom: 2,
                textDecoration: 'none',
              })}
            >
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={handleLogout} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', color: 'rgba(255,255,255,0.6)', padding: 8, borderRadius: 'var(--border-radius-md)', fontSize: 12, textAlign: 'left', width: '100%' }}>
          ⏏ Sign out
        </button>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: '1.5rem' }}>{children}</div>
      </div>
    </div>
  );
}
