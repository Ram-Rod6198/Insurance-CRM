import React, { useState } from 'react';
import { ResizableAppointmentsTable } from './ResizableAppointmentsTable';

function Appointments({ 
  clients = [], 
  appointments = [],
  selectedAppointments = [],
  onSelectAppointment,
  onSelectAll,
  onAddAppointment,
  onDeleteSelected,
  onExport,
  onImport,
  fileInputRef,
  showImportMessage,
  importMessage,
  onFileChange
}) {
  const [newAppointment, setNewAppointment] = useState({
    clientName: '',
    purpose: '',
    followUpDate: '',
    time: '10:00'
  });

  // Get client details for the appointment form
  const getClientDetails = (clientFormattedName) => {
    const client = clients.find(c => 
      `${c.firstName}-${c.lastName}`.toLowerCase().replace(/\s+/g, '-') === clientFormattedName
    );
    return client || {};
  };

  const handleSelectAppointmentLocal = (appointmentId, isSelected) => {
    // Pass the ID directly to the parent component
    if (onSelectAppointment) {
      onSelectAppointment(appointmentId, isSelected);
    }
  };

  const handleSelectAllLocal = (isSelected) => {
    if (onSelectAll) {
      onSelectAll(isSelected);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAppointment(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddAppointmentLocal = (e) => {
    e.preventDefault();
    
    if (!newAppointment.clientName || !newAppointment.purpose || !newAppointment.followUpDate) {
      alert('Please fill in all required fields (Client Name, Purpose, and Follow-Up Date)');
      return;
    }

    // Get client details to include email and phone
    const clientDetails = getClientDetails(newAppointment.clientName);
    
    // Create appointment with client details
    const appointmentWithClientInfo = {
      ...newAppointment,
      clientName: `${clientDetails.firstName || ''} ${clientDetails.lastName || ''}`.trim() || newAppointment.clientName,
      email: clientDetails.email || '',
      phone: clientDetails.phone || ''
    };
    
    console.log('Adding appointment:', appointmentWithClientInfo);
    
    // Call the parent function to add the appointment
    if (onAddAppointment) {
      onAddAppointment(appointmentWithClientInfo);
    }
    
    // Reset form
    setNewAppointment({
      clientName: '',
      purpose: '',
      followUpDate: '',
      time: '10:00'
    });
  };

  return (
    <main role="main" aria-label="Appointments Main Content">
      <section className="flexContainer">
        <div className="client-content-wrapper" role="region" aria-label="Appointments Table and Actions">
          <div className="clientActionsBar" role="toolbar" aria-label="Appointment Actions">
            <button 
              tabIndex="0" 
              disabled={selectedAppointments.length === 0}
              onClick={onDeleteSelected}
              className={selectedAppointments.length === 0 ? 'button-disabled' : 'button-enabled'}
            >
              Delete Selected ({selectedAppointments.length})
            </button>
            <button tabIndex="0" onClick={onExport}>Export</button>
            <button tabIndex="0" onClick={onImport}>Import</button>
          </div>
          
          {/* Hidden file input for import */}
          {fileInputRef && (
            <input
              type="file"
              ref={fileInputRef}
              onChange={onFileChange}
              accept=".json"
              className="hidden"
            />
          )}
          
          {/* Import message */}
          {showImportMessage && (
            <div className={`import-message ${importMessage.includes('failed') || importMessage.includes('Error') ? 'error' : 'success'}`}>
              {importMessage}
            </div>
          )}
          
          <ResizableAppointmentsTable 
            appointments={appointments}
            selectedAppointments={selectedAppointments}
            onSelectAppointment={handleSelectAppointmentLocal}
            onSelectAll={handleSelectAllLocal}
          />

          <div className="addClientFollowUp" role="region" aria-label="Add Appointment Follow Up">
            <form className="flexBoxClient" onSubmit={handleAddAppointmentLocal} aria-label="Add Follow Up Form">
              <div className="newClientCell addClientMainButtonCell">
                <button 
                  id="addFollowUpButton" 
                  className="addClientMainButton" 
                  type="submit"
                  tabIndex="0"
                >
                  Add Follow Up
                </button>
              </div>
              <div className="newClientCell">
                <label className="addClientLabel buttonLabel" htmlFor="clientNameDropdown">Client Name</label>
                <select 
                  id="clientNameDropdown" 
                  name="clientName" 
                  value={newAppointment.clientName}
                  onChange={handleInputChange}
                  className="addClientInputField"
                  aria-label="Client Name"
                >
                  <option value="">Select a client...</option>
                  {clients.map((client, index) => (
                    <option 
                      key={index} 
                      value={`${client.firstName}-${client.lastName}`.toLowerCase().replace(/\s+/g, '-')}
                    >
                      {client.firstName} {client.lastName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="newClientCell">
                <label className="addClientLabel buttonLabel" htmlFor="purpose">Purpose</label>
                <input 
                  type="text" 
                  placeholder="Purpose" 
                  name="purpose" 
                  id="purpose"
                  value={newAppointment.purpose}
                  onChange={handleInputChange}
                  className="addClientInputField" 
                  aria-label="Purpose"
                />
              </div>
              <div className="newClientCell">
                <label className="addClientLabel buttonLabel" htmlFor="time">Time</label>
                <input 
                  type="time" 
                  name="time" 
                  id="time"
                  value={newAppointment.time || '10:00'}
                  onChange={handleInputChange}
                  className="addClientInputField" 
                  aria-label="Appointment Time"
                />
              </div>
              <div className="newClientCell">
                <label className="addClientLabel buttonLabel" htmlFor="followUpDate2">Follow-Up Date</label>
                <input 
                  type="date" 
                  name="followUpDate" 
                  id="followUpDate2" 
                  value={newAppointment.followUpDate}
                  onChange={handleInputChange}
                  className="addClientInputField"
                  aria-label="Follow-Up Date"
                  required
                />
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Appointments;
