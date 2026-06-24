import React from 'react';
import ClientsView from '../components/ClientsView.jsx';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal.jsx';
import { useClientManager } from '../hooks/useClientManager';
import { useFilterManager } from '../hooks/useFilterManager';
import { useFormManager } from '../hooks/useFormManager';

function ClientsContainer() {
  const {
    clients,
    selectedClients,
    showDeleteModal,
    setShowDeleteModal,
    importMessage,
    showImportMessage,
    fileInputRef,
    handleAddClient: addClientToManager,
    handleSelectClient,
    handleSelectAll,
    handleDeleteSelected,
    confirmDelete,
    handleExport,
    handleImport,
    handleFileChange
  } = useClientManager();

  const { 
    filters,
    handleFilterChange,
    getFilteredClients
  } = useFilterManager();

  const { 
    newClient, 
    handleNewClientChange, 
    resetForm 
  } = useFormManager();

  // Get filtered clients
  const filteredClients = getFilteredClients(clients);

  // Enhanced add client that uses form manager
  const handleAddClient = (clientData = newClient) => {
    console.log('ClientsContainer handleAddClient called with:', clientData);
    
    // Call the actual hook function to add client to state
    addClientToManager(clientData);
    
    // Reset form if using the default newClient state
    if (clientData === newClient) {
      resetForm();
    }
  };

  return (
    <>
      <ClientsView 
        clients={filteredClients}
        allClients={clients}
        selectedClients={selectedClients}
        onSelectClient={handleSelectClient}
        onSelectAll={handleSelectAll}
        onDeleteSelected={handleDeleteSelected}
        onAddClient={handleAddClient}
        onExport={handleExport}
        onImport={handleImport}
        onFileChange={handleFileChange}
        filters={filters}
        onFilterChange={handleFilterChange}
        newClient={newClient}
        onNewClientChange={handleNewClientChange}
        fileInputRef={fileInputRef}
        showImportMessage={showImportMessage}
        importMessage={importMessage}
      />
      
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        selectedCount={selectedClients.length}
        itemType="client"
      />
    </>
  );
}

export default ClientsContainer;
