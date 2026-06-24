import React from 'react';
import { AddClientForm } from './AddClientForm';

function AddClientView({ newClient, onNewClientChange, onAddClient }) {
  return (
    <main role="main" aria-label="Add Client Main Content">
      <section className="flexContainer">
        <div className="client-content-wrapper add-client-page" role="region" aria-label="Add New Client">
          <div className="page-header">
            <h1>Add New Client</h1>
            <p>Fill out the form below to add a new client to the system.</p>
          </div>
          
          <div className="add-client-form-container">
            <AddClientForm 
              newClient={newClient}
              onNewClientChange={onNewClientChange}
              onAddClient={onAddClient}
            />
          </div>

          <div className="client-form-help">
            <h2>Help & Guidelines</h2>
            <ul>
              <li><strong>Required fields:</strong> First Name, Last Name, Email, Phone Number, and Age</li>
              <li><strong>Email format:</strong> Please use a valid email address format</li>
              <li><strong>Phone format:</strong> Use 10-digit format without spaces or dashes</li>
              <li><strong>Medicare Numbers:</strong> These can be added later if not available</li>
              <li><strong>Follow-up Date:</strong> Set a future date for client contact</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AddClientView;
