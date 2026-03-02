import React, { createContext, useState, useContext } from 'react';

const ProductContext = createContext();

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within ProductContextProvider');
  }
  return context;
};

export const ProductContextProvider = ({ children }) => {
  const [productContext, setProductContext] = useState({
    category: '',
    product: '',
    location: {
      state: '',
      district: '',
      market: ''
    }
  });

  const updateContext = (updates) => {
    setProductContext(prev => ({
      ...prev,
      ...updates
    }));
  };

  const isContextComplete = () => {
    return productContext.category && 
           productContext.product && 
           productContext.location.state &&
           productContext.location.district;
  };

  const clearContext = () => {
    setProductContext({
      category: '',
      product: '',
      location: {
        state: '',
        district: '',
        market: ''
      }
    });
  };

  return (
    <ProductContext.Provider value={{
      productContext,
      updateContext,
      isContextComplete,
      clearContext
    }}>
      {children}
    </ProductContext.Provider>
  );
};
