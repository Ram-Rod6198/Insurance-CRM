import React, { useState } from 'react';

export function AddClientForm({ onAddClient }) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        medicareA: '',
        medicareB: '',
        age: '',
        status: 'Active',
        clientType: 'Prospect',
        insurancePlan: 'Medicare Advantage'
    });

    const [errors, setErrors] = useState({});
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.age || formData.age < 1) newErrors.age = 'Valid age is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted with data:', formData);
        
        if (validateForm()) {
            console.log('Form validation passed, adding client...');
            // Add the new client
            onAddClient({
                ...formData,
                age: parseInt(formData.age)
            });
            
            // Reset form
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                medicareA: '',
                medicareB: '',
                age: '',
                status: 'Active',
                clientType: 'Prospect',
                insurancePlan: 'Medicare Advantage'
            });
            
            // Show success message
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        } else {
            console.log('Form validation failed:', errors);
        }
    };

    return (
        <div className="addClientRow" role="region" aria-label="Add New Client">
            {showSuccess && (
                <div className="success-message">
                    Client added successfully!
                </div>
            )}
            
            {/* Single Form with all fields */}
            <form className="flexBoxClient addClientForm" aria-label="Add Client Form" onSubmit={handleSubmit}>
                
                {/* Add Client Button - First in normal view, moved to end on mobile via CSS order */}
                <div className="newClientCell addClientMainButtonCell">
                    <button type="submit" className="addClientMainButton" tabIndex="0">
                        Add Client
                    </button>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel" htmlFor="firstName">First Name *</label>
                        <input 
                            type="text" 
                            placeholder="First" 
                            name="firstName" 
                            id="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className={`addClientInputField ${errors.firstName ? 'error' : ''}`}
                            aria-label="First Name"
                        />
                        {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="lastName">Last Name *</label>
                        <input 
                            type="text" 
                            placeholder="Last" 
                            name="lastName" 
                            id="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className={`addClientInputField ${errors.lastName ? 'error' : ''}`}
                            aria-label="Last Name"
                        />
                        {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                    </div>
                </div>

                <div className="newClientCell email">
                    <div className="clientCell email" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="email">Email *</label>
                        <input 
                            type="email" 
                            placeholder="Email" 
                            name="email" 
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`addClientInputField ${errors.email ? 'error' : ''}`}
                            aria-label="Email"
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="phone">Phone *</label>
                        <input 
                            type="tel" 
                            placeholder="Phone Number" 
                            name="phone" 
                            id="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`addClientInputField ${errors.phone ? 'error' : ''}`}
                            aria-label="Phone Number"
                        />
                        {errors.phone && <span className="error-text">{errors.phone}</span>}
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="medicareA">Medicare A #</label>
                        <input 
                            type="text" 
                            placeholder="Medicare A #" 
                            name="medicareA" 
                            id="medicareA"
                            value={formData.medicareA}
                            onChange={handleChange}
                            className="addClientInputField"
                            aria-label="Medicare A Number"
                        />
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="medicareB">Medicare B #</label>
                        <input 
                            type="text" 
                            placeholder="Medicare B #" 
                            name="medicareB" 
                            id="medicareB"
                            value={formData.medicareB}
                            onChange={handleChange}
                            className="addClientInputField"
                            aria-label="Medicare B Number"
                        />
                    </div>
                </div>

                <div className="newClientCell age">
                    <div className="clientCell age" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="age">Age *</label>
                        <input 
                            type="number" 
                            placeholder="Age" 
                            name="age" 
                            id="age"
                            value={formData.age}
                            onChange={handleChange}
                            className={`addClientInputField ${errors.age ? 'error' : ''}`}
                            aria-label="Age"
                            min="1"
                            max="120"
                        />
                        {errors.age && <span className="error-text">{errors.age}</span>}
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="status">Status</label>
                        <select 
                            name="status" 
                            id="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="addClientInputField"
                            aria-label="Status"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Pending">Pending</option>
                        </select>
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="clientType">Client Type</label>
                        <select 
                            name="clientType" 
                            id="clientType"
                            value={formData.clientType}
                            onChange={handleChange}
                            className="addClientInputField"
                            aria-label="Client Type"
                        >
                            <option value="Prospect">Prospect</option>
                            <option value="Client">Client</option>
                        </select>
                    </div>
                </div>

                <div className="newClientCell">
                    <div className="clientCell" role="cell">
                        <label className="addClientLabel buttonLabel" htmlFor="insurancePlan">Insurance Plan</label>
                        <select 
                            name="insurancePlan" 
                            id="insurancePlan"
                            value={formData.insurancePlan}
                            onChange={handleChange}
                            className="addClientInputField"
                            aria-label="Insurance Plan"
                        >
                            <option value="Dual Special Needs">Dual Special Needs</option>
                            <option value="Medicare Advantage">Medicare Advantage</option>
                            <option value="Life Policy">Life Policy</option>
                        </select>
                    </div>
                </div>

            </form>
        </div>
    );
}
