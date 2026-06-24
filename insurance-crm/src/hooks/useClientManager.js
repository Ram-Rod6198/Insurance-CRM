import { useState, useRef, useEffect } from 'react';
import clientsData from '../data/clients.json';

export function useClientManager() {
  const [clients, setClients] = useState([]);
  const [selectedClients, setSelectedClients] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [importMessage, setImportMessage] = useState('');
  const [showImportMessage, setShowImportMessage] = useState(false);
  const fileInputRef = useRef(null);

  // Load clients on component mount
  useEffect(() => {
    loadClientsFromStorage();
  }, []);

  // Save clients to localStorage whenever clients change
  useEffect(() => {
    if (clients.length > 0) {
      saveClientsToStorage(clients);
    }
  }, [clients]);

  // Load clients from localStorage or fallback to default data
  const loadClientsFromStorage = () => {
    try {
      const savedClients = localStorage.getItem('insurance-crm-clients');
      if (savedClients) {
        const parsedClients = JSON.parse(savedClients);
        if (Array.isArray(parsedClients) && parsedClients.length > 0) {
          console.log('Loaded clients from localStorage:', parsedClients.length, 'clients');
          setClients(parsedClients);
          return;
        }
      }
      
      // Fallback to default clients.json data
      console.log('No saved data found, loading default clients.json');
      setClients(clientsData);
    } catch (error) {
      console.error('Error loading clients from storage:', error);
      // Fallback to default data on error
      setClients(clientsData);
    }
  };

  // Save clients to localStorage
  const saveClientsToStorage = (clientsToSave) => {
    try {
      localStorage.setItem('insurance-crm-clients', JSON.stringify(clientsToSave));
      console.log('Saved', clientsToSave.length, 'clients to localStorage');
    } catch (error) {
      console.error('Error saving clients to storage:', error);
    }
  };

  // Add new client
  const handleAddClient = (clientData) => {
    console.log('useClientManager: Adding new client:', clientData);
    const newClientWithId = {
      ...clientData,
      id: clients.length + 1
    };
    setClients(prev => {
      const updated = [...prev, newClientWithId];
      console.log('useClientManager: Updated clients list:', updated);
      return updated;
    });
    return true;
  };

  // Handle individual client selection
  const handleSelectClient = (clientIndex, isSelected) => {
    setSelectedClients(prev => {
      if (isSelected) {
        return [...prev, clientIndex];
      } else {
        return prev.filter(index => index !== clientIndex);
      }
    });
  };

  // Handle select all clients
  const handleSelectAll = (selectAll, filteredIndices = null) => {
    console.log('useClientManager: handleSelectAll called with:', { selectAll, filteredIndices });
    if (selectAll) {
      if (filteredIndices) {
        // Select only the filtered clients
        console.log('useClientManager: Selecting filtered clients:', filteredIndices);
        setSelectedClients(filteredIndices);
      } else {
        // Fallback: select all clients
        const allIndices = clients.map((_, index) => index);
        console.log('useClientManager: Selecting all clients:', allIndices);
        setSelectedClients(allIndices);
      }
    } else {
      console.log('useClientManager: Deselecting all clients');
      setSelectedClients([]);
    }
  };

  // Handle delete selected clients
  const handleDeleteSelected = () => {
    if (selectedClients.length > 0) {
      setShowDeleteModal(true);
    }
  };

  const confirmDelete = () => {
    const sortedIndices = [...selectedClients].sort((a, b) => b - a);
    let newClients = [...clients];
    
    sortedIndices.forEach(index => {
      newClients.splice(index, 1);
    });
    
    setClients(newClients);
    setSelectedClients([]);
    setShowDeleteModal(false);
  };

  // Handle export functionality
  const handleExport = () => {
    let clientsToExport;
    if (selectedClients.length === 0) {
      clientsToExport = clients;
    } else {
      clientsToExport = selectedClients.map(index => clients[index]);
    }
    
    const dataStr = JSON.stringify(clientsToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `clients_export_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Handle import functionality
  const handleImport = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.name.toLowerCase().endsWith('.json')) {
        setImportMessage('Please select a JSON file.');
        setShowImportMessage(true);
        setTimeout(() => setShowImportMessage(false), 3000);
        return;
      }

      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          
          if (!Array.isArray(importedData)) {
            throw new Error('File must contain an array of clients');
          }
          
          const validClients = importedData.filter(client => {
            return client && 
                   typeof client === 'object' && 
                   client.firstName && 
                   client.lastName && 
                   client.email;
          });
          
          if (validClients.length === 0) {
            throw new Error('No valid client data found in file.');
          }
          
          const shouldReplace = window.confirm(
            `Found ${validClients.length} valid clients in the file.\n\n` +
            `Click OK to REPLACE all current clients, or Cancel to ADD to existing clients.`
          );
          
          if (shouldReplace) {
            setClients(validClients);
            setImportMessage(`Successfully replaced with ${validClients.length} clients from file.`);
          } else {
            setClients(prev => [...prev, ...validClients]);
            setImportMessage(`Successfully added ${validClients.length} clients from file.`);
          }
          
          setSelectedClients([]);
          
        } catch (error) {
          setImportMessage(`Import failed: ${error.message}`);
        }
        
        setShowImportMessage(true);
        setTimeout(() => setShowImportMessage(false), 5000);
      };
      
      reader.onerror = () => {
        setImportMessage('Error reading file.');
        setShowImportMessage(true);
        setTimeout(() => setShowImportMessage(false), 3000);
      };
      
      reader.readAsText(file);
    }
    
    event.target.value = '';
  };

  return {
    // State
    clients,
    selectedClients,
    showDeleteModal,
    importMessage,
    showImportMessage,
    fileInputRef,
    
    // Actions
    handleAddClient,
    handleSelectClient,
    handleSelectAll,
    handleDeleteSelected,
    confirmDelete,
    handleExport,
    handleImport,
    handleFileChange,
    setShowDeleteModal
  };
}
