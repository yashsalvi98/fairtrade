import React from 'react';
import Header from '../components/Header';
import { useProductContext } from '../context/ProductContext';
import { mockOpportunities } from '../services/mockData';

const Opportunities = () => {
  const { productContext, isContextComplete } = useProductContext();

  const getTypeIcon = (type) => {
    switch (type) {
      case 'nearby': return '📍';
      case 'interstate': return '🚚';
      case 'export': return '🌍';
      default: return '💼';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'nearby': return 'Nearby Market';
      case 'interstate': return 'Inter-State Opportunity';
      case 'export': return 'Export Market';
      default: return 'Opportunity';
    }
  };

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <h2>Business Opportunities</h2>
          <p style={{ color: '#666' }}>
            Discover nearby markets, inter-state trading opportunities, and export possibilities.
            {isContextComplete() && ` Showing opportunities for ${productContext.product}`}
          </p>
        </div>

        {!isContextComplete() && (
          <div className="alert alert-info">
            Complete your product context selection on the Dashboard to see personalized opportunities.
          </div>
        )}

        <div className="grid">
          {mockOpportunities.map(opp => (
            <div key={opp.id} className="card" style={{ backgroundColor: '#f9fafb' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>
                {getTypeIcon(opp.type)}
              </div>
              <h3 style={{ marginTop: 0, color: '#2c5f2d' }}>{opp.title}</h3>
              <p style={{ fontSize: '13px', color: '#666', marginBottom: '10px' }}>
                {getTypeLabel(opp.type)}
              </p>
              <p style={{ marginBottom: '10px' }}>{opp.description}</p>
              
              <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #ddd' }}>
                <p style={{ marginBottom: '5px' }}>
                  <strong>Location:</strong> {opp.location}
                </p>
                {opp.distance && (
                  <p style={{ marginBottom: '5px' }}>
                    <strong>Distance:</strong> {opp.distance}
                  </p>
                )}
                <p style={{ marginBottom: '5px' }}>
                  <strong>Demand:</strong> <span style={{ 
                    color: opp.demand === 'Very High' ? '#16a34a' : 
                           opp.demand === 'High' ? '#2c5f2d' : '#f59e0b',
                    fontWeight: 'bold'
                  }}>{opp.demand}</span>
                </p>
                {opp.requirements && (
                  <p style={{ marginBottom: '5px' }}>
                    <strong>Requirements:</strong> {opp.requirements}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Tips for Exploring Opportunities</h3>
          <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            <li>Research transportation costs before committing to distant markets</li>
            <li>Verify quality requirements and certifications needed</li>
            <li>Start with nearby markets to build experience</li>
            <li>Connect with other sellers who have experience in these markets</li>
            <li>Consider seasonal demand variations</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Opportunities;
