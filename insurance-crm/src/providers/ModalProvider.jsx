import React from 'react';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal.jsx';

function ModalProvider({ children }) {
  return (
    <>
      {children}
    </>
  );
}

export default ModalProvider;
