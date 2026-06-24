import React from 'react';

export function DeleteConfirmationModal({ isOpen, onClose, onConfirm, selectedCount, itemType = 'client' }) {
    if (!isOpen) return null;

    const itemName = itemType === 'appointment' ? 'appointment' : 'client';
    const itemNamePlural = itemType === 'appointment' ? 'appointments' : 'clients';

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Confirm Delete</h3>
                <p>
                    Are you sure you want to delete {selectedCount} selected {selectedCount !== 1 ? itemNamePlural : itemName}?
                    This action cannot be undone.
                </p>
                <div className="modal-actions">
                    <button 
                        onClick={onClose}
                        className="modal-button cancel"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={onConfirm}
                        className="modal-button delete"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
