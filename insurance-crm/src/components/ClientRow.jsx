import React from "react";

export function ClientRow({ clientData, isSelected, onSelectClient, clientIndex }) {
    const handleCheckboxChange = (e) => {
        console.log('Checkbox changed for client index:', clientIndex, 'checked:', e.target.checked);
        onSelectClient(clientIndex, e.target.checked);
    };

    return (
        <div className="flexBoxClient" role="row">
            <div className="firstClientCell" role="cell">
                <input 
                    type="checkbox" 
                    name="select-client" 
                    value={`client-id-${clientIndex}`}
                    checked={isSelected}
                    onChange={handleCheckboxChange}
                    aria-label={`Select ${clientData.firstName} ${clientData.lastName}`} 
                    tabIndex="0" 
                />
            </div>
            <div className="clientCell" role="cell">{clientData.firstName} {clientData.lastName}</div>
            <div className="clientCell" role="cell">{clientData.firstName}</div>
            <div className="clientCell" role="cell">{clientData.lastName}</div>
            <div className="clientCell email" role="cell">{clientData.email}</div>
            <div className="clientCell" role="cell">{clientData.phone}</div>
            <div className="clientCell" role="cell">{clientData.medicareA}</div>
            <div className="clientCell" role="cell">{clientData.medicareB}</div>
            <div className="clientCell age" role="cell">{clientData.age}</div>
            <div className="clientCell" role="cell">{clientData.followUp}</div>
        </div>
    );
}
