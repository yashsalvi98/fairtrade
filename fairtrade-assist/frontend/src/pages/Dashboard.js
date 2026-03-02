import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useProductContext } from '../context/ProductContext';
import { productCategories, indianStates, districtsByState } from '../services/mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const { productContext, updateContext, isContextComplete } = useProductContext();
  
  const [selectedCategory, setSelectedCategory] = useState(productContext.category || '');
  const [selectedProduct, setSelectedProduct] = useState(productContext.product || '');
  const [selectedState, setSelectedState] = useState(productContext.location.state || '');
  const [selectedDistrict, setSelectedDistrict] = useState(productContext.location.district || '');
  
  const [availableProducts, setAvailableProducts] = useState([]);
  const [availableDistricts, setAvailableDistricts] = useState([]);

  useEffect(() => {
    if (selectedCategory) {
      const category = productCategories.find(c => c.id === selectedCategory);
      setAvailableProducts(category ? category.products : []);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedState) {
      setAvailableDistricts(districtsByState[selectedState] || []);
    }
  }, [selectedState]);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    setSelectedProduct('');
    updateContext({ category, product: '' });
  };

  const handleProductChange = (e) => {
    const product = e.target.value;
    setSelectedProduct(product);
    updateContext({ product });
  };

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedDistrict('');
    updateContext({ 
      location: { 
        ...productContext.location, 
        state, 
        district: '' 
      } 
    });
  };

  const handleDistrictChange = (e) => {
    const district = e.target.value;
    setSelectedDistrict(district);
    updateContext({ 
      location: { 
        ...productContext.location, 
        district 
      } 
    });
  };

  const contextComplete = selectedCategory && selectedProduct && selectedState && selectedDistrict;

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <h2>Welcome to FairTrade Assist</h2>
          <p>Select your product and location to get started with market insights and opportunities.</p>
        </div>

        <div className="card">
          <h2>🎯 Product Context Selection</h2>
          <p style={{ marginBottom: '25px', color: '#666', fontSize: '15px' }}>
            Please complete all selections to access market data and features
          </p>

          <div className="form-group">
            <label>
              <span className="step-indicator">1</span>
              Select Product Category *
            </label>
            <select value={selectedCategory} onChange={handleCategoryChange}>
              <option value="">-- Choose a category --</option>
              {productCategories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {selectedCategory && (
            <div className="form-group">
              <label>
                <span className="step-indicator">2</span>
                Select Specific Product *
              </label>
              <select value={selectedProduct} onChange={handleProductChange}>
                <option value="">-- Choose a product --</option>
                {availableProducts.map(product => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>
          )}

          {selectedProduct && (
            <>
              <div className="form-group">
                <label>
                  <span className="step-indicator">3</span>
                  Select State *
                </label>
                <select value={selectedState} onChange={handleStateChange}>
                  <option value="">-- Choose a state --</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              {selectedState && (
                <div className="form-group">
                  <label>
                    <span className="step-indicator">4</span>
                    Select District *
                  </label>
                  <select value={selectedDistrict} onChange={handleDistrictChange}>
                    <option value="">-- Choose a district --</option>
                    {availableDistricts.map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}

          {contextComplete && (
            <div className="alert alert-success">
              Context complete! You can now access all platform features.
            </div>
          )}
        </div>

        {contextComplete && (
          <div className="card">
            <h2>⚡ Quick Actions</h2>
            <div className="grid">
              <div className="quick-action-card" onClick={() => navigate('/market-data')}>
                <div className="icon-large">📊</div>
                <h3>View Market Data</h3>
                <p>Check current prices and trends</p>
              </div>
              <div className="quick-action-card" onClick={() => navigate('/fairness-analyzer')}>
                <div className="icon-large">⚖️</div>
                <h3>Analyze Fairness</h3>
                <p>Check if a bid or offer is fair</p>
              </div>
              <div className="quick-action-card" onClick={() => navigate('/ai-assistant')}>
                <div className="icon-large">🤖</div>
                <h3>Ask AI Assistant</h3>
                <p>Get personalized guidance</p>
              </div>
              <div className="quick-action-card" onClick={() => navigate('/marketplace')}>
                <div className="icon-large">🛒</div>
                <h3>Marketplace</h3>
                <p>List or discover products</p>
              </div>
              <div className="quick-action-card" onClick={() => navigate('/opportunities')}>
                <div className="icon-large">💼</div>
                <h3>Opportunities</h3>
                <p>Explore business opportunities</p>
              </div>
              <div className="quick-action-card" onClick={() => navigate('/schemes')}>
                <div className="icon-large">🏛️</div>
                <h3>Gov. Schemes</h3>
                <p>Find support programs</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
