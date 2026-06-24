import React from 'react';
import { TableHeader } from './ClientTableHeader.jsx';
import { ClientRow } from './ClientRow.jsx';

export function ClientsTable({ clients = [], selectedClients, onSelectClient, onSelectAll }){
    
    const handleSelectAll = (e) => {
        onSelectAll(e.target.checked);
    };

    const allSelected = clients.length > 0 && selectedClients.length === clients.length;
    const someSelected = selectedClients.length > 0 && selectedClients.length < clients.length;
    
    return (
        <section className="clientBox" role="table" aria-label="Client Table">
            <div className="flexBoxHeader" role="row">
                <div className="firstClientCell mainHeader" role="columnheader">
                    <input 
                        type="checkbox" 
                        name="selectAllClient" 
                        value="allClients" 
                        checked={allSelected}
                        ref={input => {
                            if (input) input.indeterminate = someSelected;
                        }}
                        onChange={handleSelectAll}
                        aria-label="Select All Clients" 
                        tabIndex="0" 
                    />
                </div>
                <div className="clientCell mainHeader" role="columnheader">First</div>
                <div className="clientCell mainHeader" role="columnheader">Last</div>
                <div className="clientCell email mainHeader" role="columnheader">Email</div>
                <div className="clientCell mainHeader" role="columnheader">Phone Number</div>
                <div className="clientCell mainHeader" role="columnheader">Medicare A #</div>
                <div className="clientCell mainHeader" role="columnheader">Medicare B #</div>
                <div className="clientCell age mainHeader" role="columnheader">Age</div>
                <div className="clientCell mainHeader" role="columnheader">Follow-Up</div>
            </div>
            <div className="clientRows" role="rowgroup">
                {clients.map((client, index) => (
                    <ClientRow 
                        key={index} 
                        clientData={client} 
                        clientIndex={index}
                        isSelected={selectedClients.includes(index)}
                        onSelectClient={onSelectClient}
                    />
                ))}
            </div>
        </section>
    );
}