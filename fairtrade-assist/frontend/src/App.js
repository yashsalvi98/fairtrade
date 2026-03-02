import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Dashboard';
import MarketData from './pages/MarketData';
import FairnessAnalyzer from './pages/FairnessAnalyzer';
import Marketplace from './pages/Marketplace';
import Opportunities from './pages/Opportunities';
import Schemes from './pages/Schemes';
import AIAssistant from './pages/AIAssistant';
import { ProductContextProvider } from './context/ProductContext';

function App() {
  return (
    <ProductContextProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/market-data" element={<MarketData />} />
            <Route path="/fairness-analyzer" element={<FairnessAnalyzer />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </ProductContextProvider>
  );
}

export default App;
