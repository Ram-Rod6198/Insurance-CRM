import { useState } from 'react';

export function useFormManager() {
  const [newClient, setNewClient] = useState({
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

  const handleNewClientChange = (field, value) => {
    setNewClient(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setNewClient({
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
  };

  return {
    newClient,
    handleNewClientChange,
    resetForm
  };
}
