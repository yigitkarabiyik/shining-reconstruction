import React, { createContext, useContext, useState } from 'react';

const LeadContext = createContext();

export const LeadProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contextProduct, setContextProduct] = useState(null);

  const openLeadModal = (productTitle = null) => {
    setContextProduct(productTitle);
    setIsModalOpen(true);
  };

  const closeLeadModal = () => {
    setIsModalOpen(false);
    setContextProduct(null);
  };

  return (
    <LeadContext.Provider value={{ isModalOpen, contextProduct, openLeadModal, closeLeadModal }}>
      {children}
    </LeadContext.Provider>
  );
};

export const useLead = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLead must be used within a LeadProvider');
  }
  return context;
};
