import React, { useState } from 'react';
import Header from '../components/Header';
import { mockSchemes } from '../services/mockData';

const Schemes = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Financial Support', 'MSME Support', 'Infrastructure', 'Training'];

  const filteredSchemes = selectedCategory === 'all' 
    ? mockSchemes 
    : mockSchemes.filter(scheme => scheme.category === selectedCategory);

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <h2>Government Schemes</h2>
          <p style={{ color: '#666' }}>
            Discover government support programs, subsidies, and assistance available for small producers and MSMEs.
          </p>

          <div style={{ marginTop: '20px' }}>
            <label style={{ marginRight: '10px', fontWeight: '500' }}>Filter by Category:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid">
          {filteredSchemes.map(scheme => (
            <div key={scheme.id} className="card" style={{ backgroundColor: '#f9fafb' }}>
              <div style={{ 
                display: 'inline-block', 
                padding: '5px 10px', 
                backgroundColor: '#2c5f2d', 
                color: 'white', 
                borderRadius: '5px', 
                fontSize: '12px',
                marginBottom: '10px'
              }}>
                {scheme.category}
              </div>
              
              <h3 style={{ marginTop: '10px', color: '#2c5f2d' }}>{scheme.name}</h3>
              <p style={{ marginBottom: '15px' }}>{scheme.description}</p>
              
              <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #ddd' }}>
                <p style={{ marginBottom: '10px' }}>
                  <strong>Eligibility:</strong><br />
                  {scheme.eligibility}
                </p>
                <p style={{ marginBottom: '10px' }}>
                  <strong>How to Apply:</strong><br />
                  {scheme.applicationProcess}
                </p>
                <a 
                  href={scheme.officialLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ 
                    color: '#2c5f2d', 
                    textDecoration: 'none', 
                    fontWeight: '500',
                    display: 'inline-block',
                    marginTop: '10px'
                  }}
                >
                  Visit Official Website →
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="alert alert-info">
            No schemes found in this category. Try selecting a different category.
          </div>
        )}

        <div className="card">
          <h3>How to Apply for Schemes</h3>
          <ol style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            <li>Review eligibility criteria carefully</li>
            <li>Gather required documents (Aadhar, business registration, bank details, etc.)</li>
            <li>Visit the official website or nearest government office</li>
            <li>Fill out the application form completely and accurately</li>
            <li>Submit documents and follow up on application status</li>
          </ol>
        </div>

        <div className="alert alert-warning">
          <strong>Note:</strong> Scheme information is updated regularly, but always verify current details 
          on official government websites before applying.
        </div>
      </div>
    </div>
  );
};

export default Schemes;
