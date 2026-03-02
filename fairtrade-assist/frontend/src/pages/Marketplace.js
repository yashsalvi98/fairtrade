import React, { useState } from 'react';
import Header from '../components/Header';
import { mockListings } from '../services/mockData';

const Marketplace = () => {
  const [listings] = useState(mockListings);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    description: '',
    quantity: '',
    unit: 'kg',
    contactName: '',
    contactPhone: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Product listing created! (Demo mode - not saved)');
    setShowCreateForm(false);
    setFormData({
      productName: '',
      category: '',
      description: '',
      quantity: '',
      unit: 'kg',
      contactName: '',
      contactPhone: ''
    });
  };

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Product Marketplace</h2>
            <button 
              className="button"
              onClick={() => setShowCreateForm(!showCreateForm)}
            >
              {showCreateForm ? 'Cancel' : '+ Create Listing'}
            </button>
          </div>
          <p style={{ color: '#666', marginTop: '10px' }}>
            Discover products from sellers or list your own. Direct contact only - no payment processing.
          </p>
        </div>

        {showCreateForm && (
          <div className="card">
            <h3>Create Product Listing</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Grains">Grains & Cereals</option>
                  <option value="Spices">Spices</option>
                  <option value="Handicrafts">Handicrafts</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '15px' }}>
                <div className="form-group">
                  <label>Quantity *</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Unit *</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                  >
                    <option value="kg">kg</option>
                    <option value="quintal">quintal</option>
                    <option value="ton">ton</option>
                    <option value="piece">piece</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Contact Name *</label>
                <input
                  type="text"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Phone *</label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleInputChange}
                  placeholder="+91-XXXXXXXXXX"
                  required
                />
              </div>

              <button type="submit" className="button">
                Create Listing
              </button>
            </form>
          </div>
        )}

        <div className="card">
          <h3>Available Listings</h3>
          <div className="grid">
            {listings.map(listing => (
              <div key={listing.id} className="card" style={{ backgroundColor: '#f9fafb' }}>
                <h4 style={{ marginTop: 0, color: '#2c5f2d' }}>{listing.productName}</h4>
                <p style={{ fontSize: '13px', color: '#666', marginBottom: '10px' }}>
                  {listing.category}
                </p>
                <p style={{ marginBottom: '10px' }}>{listing.description}</p>
                <p style={{ fontWeight: 'bold' }}>
                  Quantity: {listing.quantity} {listing.unit}
                </p>
                <p style={{ fontSize: '13px', color: '#666' }}>
                  📍 {listing.location.district}, {listing.location.state}
                </p>
                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e0f2fe', borderRadius: '5px' }}>
                  <strong>Contact:</strong><br />
                  {listing.contactInfo.name}<br />
                  {listing.contactInfo.phone}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="alert alert-warning">
          <strong>Important:</strong> This platform does not process payments. Please contact sellers directly 
          to discuss terms and arrange transactions independently.
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
