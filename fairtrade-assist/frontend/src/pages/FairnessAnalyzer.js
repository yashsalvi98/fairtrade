import React, { useState } from 'react';
import Header from '../components/Header';
import { useProductContext } from '../context/ProductContext';
import { analyzeFairness } from '../services/api';

const FairnessAnalyzer = () => {
  const { productContext, isContextComplete } = useProductContext();
  const [price, setPrice] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!price || isNaN(price) || parseFloat(price) <= 0) {
      setError('Please enter a valid price');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await analyzeFairness(productContext, parseFloat(price));
      setAnalysis(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isContextComplete()) {
    return (
      <div>
        <Header />
        <div className="container">
          <div className="alert alert-warning">
            Please complete product context selection on the Dashboard first.
          </div>
        </div>
      </div>
    );
  }

  const getVerdictColor = (verdict) => {
    switch (verdict) {
      case 'fair': return '#2c5f2d';
      case 'above_market': return '#f59e0b';
      case 'below_market': return '#dc2626';
      default: return '#666';
    }
  };

  const getVerdictLabel = (verdict) => {
    switch (verdict) {
      case 'fair': return '✓ Fair Price';
      case 'above_market': return '↑ Above Market';
      case 'below_market': return '↓ Below Market';
      default: return 'Unknown';
    }
  };

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <h2>Fairness Analyzer</h2>
          <p style={{ color: '#666' }}>
            Analyzing for: {productContext.product} in {productContext.location.district}, {productContext.location.state}
          </p>

          <form onSubmit={handleAnalyze}>
            <div className="form-group">
              <label>Enter Bid/Offer Price (₹ per quintal)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price amount"
                step="0.01"
              />
            </div>

            <button type="submit" className="button" disabled={loading}>
              {loading ? 'Analyzing...' : 'Analyze Fairness'}
            </button>
          </form>

          {error && (
            <div className="alert alert-error" style={{ marginTop: '20px' }}>
              {error}
            </div>
          )}

          {analysis && (
            <div style={{ marginTop: '30px' }}>
              <div className="card" style={{ backgroundColor: '#f9fafb', border: '2px solid ' + getVerdictColor(analysis.verdict) }}>
                <h3 style={{ color: getVerdictColor(analysis.verdict), marginTop: 0 }}>
                  {getVerdictLabel(analysis.verdict)}
                </h3>
                <p style={{ fontSize: '18px', margin: '15px 0' }}>
                  {analysis.explanation}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '20px' }}>
                  <div>
                    <strong>Your Price:</strong><br />
                    ₹{analysis.inputPrice}
                  </div>
                  <div>
                    <strong>Market Modal:</strong><br />
                    ₹{analysis.marketPrice.modal}
                  </div>
                  <div>
                    <strong>Deviation:</strong><br />
                    {analysis.deviation}%
                  </div>
                  <div>
                    <strong>Confidence:</strong><br />
                    {(analysis.confidence * 100).toFixed(0)}%
                  </div>
                </div>
              </div>

              {analysis.negotiationTips && (
                <div className="card" style={{ backgroundColor: '#fef3c7' }}>
                  <h3 style={{ marginTop: 0 }}>💡 Negotiation Tips</h3>
                  <ul style={{ marginLeft: '20px' }}>
                    {analysis.negotiationTips.map((tip, index) => (
                      <li key={index} style={{ marginBottom: '8px' }}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="alert alert-info">
                <strong>Regional Factors Considered:</strong><br />
                {analysis.regionalFactors.join(', ')}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FairnessAnalyzer;
