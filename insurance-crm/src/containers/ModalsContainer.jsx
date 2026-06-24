import React from 'react';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal.jsx';

function ModalsContainer({ 
  clientModalProps, 
  appointmentModalProps 
}) {
  return (
    <>
      {/* Client Delete Modal */}
      <DeleteConfirmationModal
        isOpen={clientModalProps.showDeleteModal}
        onClose={() => clientModalProps.setShowDeleteModal(false)}
        onConfirm={clientModalProps.confirmDelete}
        selectedCount={clientModalProps.selectedCount}
        itemType="client"
      />
      
      {/* Appointment Delete Modal */}
      <DeleteConfirmationModal
        isOpen={appointmentModalProps.showDeleteModal}
        onClose={() => appointmentModalProps.setShowDeleteModal(false)}
        onConfirm={appointmentModalProps.confirmDelete}
        selectedCount={appointmentModalProps.selectedCount}
        itemType="appointment"
      />
    </>
  );
}

export default ModalsContainer;
