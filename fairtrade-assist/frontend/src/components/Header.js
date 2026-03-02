import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { productContext } = useProductContext();

  const navItems = [
    { path: '/', label: 'Dashboard' },
    { path: '/market-data', label: 'Market Data' },
    { path: '/fairness-analyzer', label: 'Fairness Check' },
    { path: '/marketplace', label: 'Marketplace' },
    { path: '/opportunities', label: 'Opportunities' },
    { path: '/schemes', label: 'Schemes' },
    { path: '/ai-assistant', label: 'Ask AI' }
  ];

  return (
    <div className="header">
      <div className="container">
        <h1>🌾 FairTrade Assist</h1>
        <p>Empowering small producers with market intelligence</p>
        
        {productContext.product && (
          <div className="context-badge">
            📍 {productContext.product} | {productContext.location.district}, {productContext.location.state}
          </div>
        )}
        
        <div className="nav-buttons">
          {navItems.map(item => (
            <button
              key={item.path}
              className={`nav-button ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;
