import { useState, useRef, useEffect } from 'react';
import appointmentsData from '../data/appointments.json';

export function useAppointmentManager() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointments, setSelectedAppointments] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [importMessage, setImportMessage] = useState('');
  const [showImportMessage, setShowImportMessage] = useState(false);
  const fileInputRef = useRef(null);

  // Load appointments on component mount
  useEffect(() => {
    loadAppointmentsFromStorage();
  }, []);

  // Save appointments to localStorage whenever appointments change
  useEffect(() => {
    if (appointments.length > 0) {
      saveAppointmentsToStorage(appointments);
    }
  }, [appointments]);

  // Load appointments from localStorage or fallback to default data
  const loadAppointmentsFromStorage = () => {
    try {
      const savedAppointments = localStorage.getItem('insurance-crm-appointments');
      if (savedAppointments) {
        const parsedAppointments = JSON.parse(savedAppointments);
        if (Array.isArray(parsedAppointments) && parsedAppointments.length > 0) {
          console.log('Loaded appointments from localStorage:', parsedAppointments.length, 'appointments');
          setAppointments(parsedAppointments);
          return;
        }
      }
      
      // Fallback to default appointments.json data
      console.log('No saved appointment data found, loading default appointments.json');
      setAppointments(appointmentsData);
    } catch (error) {
      console.error('Error loading appointments from storage:', error);
      // Fallback to default data on error
      setAppointments(appointmentsData);
    }
  };

  // Save appointments to localStorage
  const saveAppointmentsToStorage = (appointmentsToSave) => {
    try {
      localStorage.setItem('insurance-crm-appointments', JSON.stringify(appointmentsToSave));
      console.log('Saved', appointmentsToSave.length, 'appointments to localStorage');
    } catch (error) {
      console.error('Error saving appointments to storage:', error);
    }
  };

  // Add new appointment
  const handleAddAppointment = (appointmentData) => {
    console.log('useAppointmentManager: Adding new appointment:', appointmentData);
    
    // Generate next ID
    const nextId = appointments.length > 0 ? Math.max(...appointments.map(apt => apt.id)) + 1 : 1;
    
    // Convert 24-hour time to 12-hour format with AM/PM
    const formatTime = (time24) => {
      if (!time24) return '10:00 AM';
      const [hours, minutes] = time24.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const hour12 = hour % 12 || 12;
      return `${hour12}:${minutes} ${ampm}`;
    };
    
    // Format the appointment data to match the expected structure
    const newAppointmentWithId = {
      id: nextId,
      clientName: appointmentData.clientName,
      purpose: appointmentData.purpose,
      date: appointmentData.followUpDate,
      time: formatTime(appointmentData.time),
      email: appointmentData.email || '',
      phone: appointmentData.phone || ''
    };
    
    setAppointments(prev => {
      const updated = [...prev, newAppointmentWithId];
      console.log('useAppointmentManager: Updated appointments list:', updated);
      return updated;
    });
    return true;
  };

  // Handle individual appointment selection
  const handleSelectAppointment = (appointmentId, isSelected) => {
    setSelectedAppointments(prev => {
      if (isSelected) {
        return [...prev, appointmentId];
      } else {
        return prev.filter(id => id !== appointmentId);
      }
    });
  };

  // Handle select all appointments
  const handleSelectAll = (selectAll) => {
    if (selectAll) {
      const allIds = appointments.map(apt => apt.id);
      setSelectedAppointments(allIds);
    } else {
      setSelectedAppointments([]);
    }
  };

  // Handle delete selected appointments
  const handleDeleteSelected = () => {
    if (selectedAppointments.length > 0) {
      setShowDeleteModal(true);
    }
  };

  const confirmDelete = () => {
    // Filter out appointments with IDs that are selected
    const newAppointments = appointments.filter(apt => !selectedAppointments.includes(apt.id));
    
    setAppointments(newAppointments);
    setSelectedAppointments([]);
    setShowDeleteModal(false);
  };

  // Handle export functionality
  const handleExport = () => {
    let appointmentsToExport;
    if (selectedAppointments.length === 0) {
      appointmentsToExport = appointments;
    } else {
      appointmentsToExport = appointments.filter(apt => selectedAppointments.includes(apt.id));
    }
    
    const dataStr = JSON.stringify(appointmentsToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `appointments_export_${new Date().toISOString().split('T')[0]}.json`;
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
            throw new Error('File must contain an array of appointments');
          }
          
          const validAppointments = importedData.filter(appointment => {
            return appointment && 
                   typeof appointment === 'object' && 
                   appointment.clientName && 
                   appointment.purpose && 
                   appointment.date;
          });
          
          if (validAppointments.length === 0) {
            throw new Error('No valid appointment data found in file.');
          }
          
          const shouldReplace = window.confirm(
            `Found ${validAppointments.length} valid appointments in the file.\n\n` +
            `Click OK to REPLACE all current appointments, or Cancel to ADD to existing appointments.`
          );
          
          if (shouldReplace) {
            setAppointments(validAppointments);
            setImportMessage(`Successfully replaced with ${validAppointments.length} appointments from file.`);
          } else {
            setAppointments(prev => [...prev, ...validAppointments]);
            setImportMessage(`Successfully added ${validAppointments.length} appointments from file.`);
          }
          
          setSelectedAppointments([]);
          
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
    appointments,
    selectedAppointments,
    showDeleteModal,
    importMessage,
    showImportMessage,
    fileInputRef,
    
    // Actions
    handleAddAppointment,
    handleSelectAppointment,
    handleSelectAll,
    handleDeleteSelected,
    confirmDelete,
    handleExport,
    handleImport,
    handleFileChange,
    setShowDeleteModal
  };
}
