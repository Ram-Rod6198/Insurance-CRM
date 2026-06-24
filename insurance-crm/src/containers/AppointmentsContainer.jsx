import React from 'react';
import Appointments from '../components/Appointments.jsx';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal.jsx';
import { useAppointmentManager } from '../hooks/useAppointmentManager';
import { useClientManager } from '../hooks/useClientManager';

function AppointmentsContainer() {
  // Get clients for the appointment dropdown
  const { clients } = useClientManager();

  const {
    appointments,
    selectedAppointments,
    showDeleteModal,
    setShowDeleteModal,
    importMessage,
    showImportMessage,
    fileInputRef,
    handleAddAppointment,
    handleSelectAppointment,
    handleSelectAll,
    handleDeleteSelected,
    confirmDelete,
    handleExport,
    handleImport,
    handleFileChange
  } = useAppointmentManager();

  return (
    <>
      <Appointments 
        clients={clients}
        appointments={appointments}
        selectedAppointments={selectedAppointments}
        onSelectAppointment={handleSelectAppointment}
        onSelectAll={handleSelectAll}
        onAddAppointment={handleAddAppointment}
        onDeleteSelected={handleDeleteSelected}
        onExport={handleExport}
        onImport={handleImport}
        onFileChange={handleFileChange}
        fileInputRef={fileInputRef}
        showImportMessage={showImportMessage}
        importMessage={importMessage}
      />
      
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        selectedCount={selectedAppointments.length}
        itemType="appointment"
      />
    </>
  );
}

export default AppointmentsContainer;
