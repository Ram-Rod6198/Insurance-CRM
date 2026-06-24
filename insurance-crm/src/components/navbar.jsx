// Navbar.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function MyNavBar() {
  const location = useLocation();
  
  return (
    <nav role="navigation" aria-label="Main Navigation">
        <div className="topnav">
            <Link 
              to="/clients"
              className={location.pathname === '/' || location.pathname === '/clients' ? 'active' : ''} 
              tabIndex="0"
              aria-current={location.pathname === '/' || location.pathname === '/clients' ? 'page' : undefined}
            >
              Clients
            </Link>
            <Link 
              to="/appointments"
              className={location.pathname === '/appointments' ? 'active' : ''} 
              tabIndex="0"
              aria-current={location.pathname === '/appointments' ? 'page' : undefined}
            >
              Appointments
            </Link>
        </div>
    </nav>
  );
}

export default MyNavBar;