import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ClientsContainer from '../containers/ClientsContainer.jsx';
import AppointmentsContainer from '../containers/AppointmentsContainer.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ClientsContainer />} />
      <Route path="/clients" element={<ClientsContainer />} />
      <Route path="/appointments" element={<AppointmentsContainer />} />
    </Routes>
  );
}

export default AppRoutes;
