import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useProductContext } from '../context/ProductContext';
import { getMarketData } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MarketData = () => {
  const { productContext, isContextComplete } = useProductContext();
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isContextComplete()) {
      fetchMarketData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productContext]);

  const fetchMarketData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMarketData(productContext);
      setMarketData(data);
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

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <h2>Market Data for {productContext.product}</h2>
          <p style={{ color: '#666' }}>
            Location: {productContext.location.district}, {productContext.location.state}
          </p>

          {loading && <div className="loading">Loading market data...</div>}
          
          {error && (
            <div className="alert alert-error">
              Error: {error}
            </div>
          )}

          {marketData && (
            <>
              <div className="grid">
                <div className="card" style={{ backgroundColor: '#f0f9ff' }}>
                  <h3 style={{ marginTop: 0 }}>Minimum Price</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c5f2d', margin: '10px 0' }}>
                    ₹{marketData.currentPrice.min}
                  </p>
                  <p style={{ fontSize: '14px', color: '#666' }}>{marketData.unit}</p>
                </div>

                <div className="card" style={{ backgroundColor: '#f0fdf4' }}>
                  <h3 style={{ marginTop: 0 }}>Modal Price</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c5f2d', margin: '10px 0' }}>
                    ₹{marketData.currentPrice.modal}
                  </p>
                  <p style={{ fontSize: '14px', color: '#666' }}>{marketData.unit}</p>
                </div>

                <div className="card" style={{ backgroundColor: '#fef3c7' }}>
                  <h3 style={{ marginTop: 0 }}>Maximum Price</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c5f2d', margin: '10px 0' }}>
                    ₹{marketData.currentPrice.max}
                  </p>
                  <p style={{ fontSize: '14px', color: '#666' }}>{marketData.unit}</p>
                </div>
              </div>

              <div className="card">
                <h3>Price Trends (Last 30 Days)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={marketData.historicalTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="price" stroke="#2c5f2d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="alert alert-info">
                <strong>Data Source:</strong> {marketData.source}<br />
                <strong>Last Updated:</strong> {new Date(marketData.lastUpdated).toLocaleString()}<br />
                <strong>Confidence Level:</strong> {(marketData.confidence * 100).toFixed(0)}%
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketData;
