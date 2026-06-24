import React from 'react';
import { ResizableClientTable } from './ResizableClientTable';
import MySideBar from './sidebar';
import { AddClientForm } from './AddClientForm';

function ClientsView({ 
  clients, 
  allClients, 
  selectedClients, 
  onSelectClient, 
  onSelectAll, 
  filters, 
  onFilterChange,
  newClient,
  onNewClientChange,
  onAddClient,
  onDeleteSelected,
  onExport,
  onImport,
  fileInputRef,
  showImportMessage,
  importMessage,
  onFileChange
}) {
  return (
    <main role="main" aria-label="Clients Main Content">
      <section className="flexContainer">
        <MySideBar filters={filters} onFilterChange={onFilterChange} />
        <div className="client-content-wrapper" role="region" aria-label="Client Table and Actions">
          <div className="clientActionsBar" role="toolbar" aria-label="Client Actions">
            <button 
              tabIndex="0"
              onClick={onDeleteSelected}
              disabled={selectedClients.length === 0}
              className={selectedClients.length === 0 ? 'button-disabled' : 'button-enabled'}
            >
              Delete Selected ({selectedClients.length})
            </button>
            <button tabIndex="0" onClick={onExport}>Export</button>
            <button tabIndex="0" onClick={onImport}>Import</button>
          </div>
          
          {/* Hidden file input for import */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            accept=".json"
            className="hidden"
          />
          
          {/* Import message */}
          {showImportMessage && (
            <div className={`import-message ${importMessage.includes('failed') || importMessage.includes('Error') ? 'error' : 'success'}`}>
              {importMessage}
            </div>
          )}
          
          <ResizableClientTable 
            clients={clients}
            allClients={allClients}
            selectedClients={selectedClients}
            onSelectClient={onSelectClient}
            onSelectAll={onSelectAll}
          />
          <AddClientForm 
            newClient={newClient}
            onNewClientChange={onNewClientChange}
            onAddClient={onAddClient}
          />
        </div>
      </section>
    </main>
  );
}

export default ClientsView;
