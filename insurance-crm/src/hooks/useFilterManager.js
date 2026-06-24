import { useState } from 'react';

export function useFilterManager() {
  const [filters, setFilters] = useState({
    searchText: '',
    status: [],
    clientType: [],
    insurancePlan: [],
    medicareA: false,
    medicareB: false,
    above65: false
  });

  // Handle filter changes
  const handleFilterChange = (filterType, value, checked) => {
    setFilters(prev => {
      if (filterType === 'searchText') {
        return { ...prev, searchText: value };
      }
      
      if (filterType === 'status' || filterType === 'clientType' || filterType === 'insurancePlan') {
        const currentArray = prev[filterType];
        if (checked) {
          return { ...prev, [filterType]: [...currentArray, value] };
        } else {
          return { ...prev, [filterType]: currentArray.filter(item => item !== value) };
        }
      }
      
      // For boolean filters
      return { ...prev, [filterType]: checked };
    });
  };

  // Filter clients based on current filters
  const getFilteredClients = (clients) => {
    return clients.filter(client => {
      // Search text filter
      if (filters.searchText) {
        const searchLower = filters.searchText.toLowerCase();
        const fullName = `${client.firstName} ${client.lastName}`.toLowerCase();
        if (!fullName.includes(searchLower) && 
            !client.email.toLowerCase().includes(searchLower) &&
            !client.phone.includes(searchLower)) {
          return false;
        }
      }

      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(client.status)) {
        return false;
      }

      // Client type filter
      if (filters.clientType.length > 0 && !filters.clientType.includes(client.clientType)) {
        return false;
      }

      // Insurance plan filter
      if (filters.insurancePlan.length > 0 && !filters.insurancePlan.includes(client.insurancePlan)) {
        return false;
      }

      // Medicare A filter
      if (filters.medicareA && (!client.medicareA || client.medicareA.trim() === '')) {
        return false;
      }

      // Medicare B filter
      if (filters.medicareB && (!client.medicareB || client.medicareB.trim() === '')) {
        return false;
      }

      // Above 65 filter
      if (filters.above65 && client.age <= 65) {
        return false;
      }

      return true;
    });
  };

  return {
    filters,
    handleFilterChange,
    getFilteredClients
  };
}
