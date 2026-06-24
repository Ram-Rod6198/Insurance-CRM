import { useState } from 'react';

export function useGlobalModals() {
  const [clientModalState, setClientModalState] = useState({
    showDeleteModal: false,
    selectedCount: 0,
    confirmDelete: null
  });

  const [appointmentModalState, setAppointmentModalState] = useState({
    showDeleteModal: false,
    selectedCount: 0,
    confirmDelete: null
  });

  const updateClientModal = (state) => {
    setClientModalState(prev => ({ ...prev, ...state }));
  };

  const updateAppointmentModal = (state) => {
    setAppointmentModalState(prev => ({ ...prev, ...state }));
  };

  const hideClientModal = () => {
    setClientModalState(prev => ({ ...prev, showDeleteModal: false }));
  };

  const hideAppointmentModal = () => {
    setAppointmentModalState(prev => ({ ...prev, showDeleteModal: false }));
  };

  return {
    clientModalState: {
      ...clientModalState,
      setShowDeleteModal: hideClientModal
    },
    appointmentModalState: {
      ...appointmentModalState,
      setShowDeleteModal: hideAppointmentModal
    },
    updateClientModal,
    updateAppointmentModal
  };
}
