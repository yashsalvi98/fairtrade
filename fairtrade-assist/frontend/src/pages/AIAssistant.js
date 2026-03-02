import React, { useState } from 'react';
import Header from '../components/Header';
import { useProductContext } from '../context/ProductContext';
import { askAI } from '../services/api';

const AIAssistant = () => {
  const { productContext, isContextComplete } = useProductContext();
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userMessage = { role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setLoading(true);

    try {
      const response = await askAI(question, productContext);
      const aiMessage = { role: 'assistant', content: response.answer };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { 
        role: 'assistant', 
        content: `I apologize, but I encountered an error: ${error.message}. Please try again or rephrase your question.` 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const suggestedQuestions = [
    'What factors affect market prices?',
    'How can I get better prices for my products?',
    'What are the current market trends?',
    'How do I negotiate with buyers?',
    'What government schemes are available for me?'
  ];

  return (
    <div>
      <Header />
      <div className="container">
        <div className="card">
          <h2>🤖 AI Assistant</h2>
          <p style={{ color: '#666' }}>
            Ask questions about market trends, pricing, opportunities, and more.
            {isContextComplete() && ` Context: ${productContext.product} in ${productContext.location.district}`}
          </p>

          {messages.length === 0 && (
            <div style={{ marginTop: '20px' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '10px' }}>Suggested Questions:</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {suggestedQuestions.map((q, index) => (
                  <button
                    key={index}
                    className="button button-secondary"
                    onClick={() => setQuestion(q)}
                    style={{ textAlign: 'left', padding: '10px 15px' }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: '20px', maxHeight: '400px', overflowY: 'auto' }}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  padding: '15px',
                  marginBottom: '10px',
                  borderRadius: '8px',
                  backgroundColor: msg.role === 'user' ? '#e0f2fe' : '#f0fdf4',
                  marginLeft: msg.role === 'user' ? '20%' : '0',
                  marginRight: msg.role === 'user' ? '0' : '20%'
                }}
              >
                <strong style={{ color: msg.role === 'user' ? '#0369a1' : '#2c5f2d' }}>
                  {msg.role === 'user' ? 'You' : 'AI Assistant'}:
                </strong>
                <p style={{ margin: '5px 0 0 0', whiteSpace: 'pre-wrap' }}>{msg.content}</p>
              </div>
            ))}
            {loading && (
              <div className="loading" style={{ textAlign: 'left' }}>
                AI is thinking...
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
            <div className="form-group">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask your question here..."
                rows="3"
                disabled={loading}
              />
            </div>
            <button type="submit" className="button" disabled={loading || !question.trim()}>
              {loading ? 'Sending...' : 'Ask AI'}
            </button>
          </form>

          <div className="alert alert-info" style={{ marginTop: '20px' }}>
            <strong>Note:</strong> The AI assistant provides guidance and information to support your decisions. 
            Always verify important information and consult with local experts when needed.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
