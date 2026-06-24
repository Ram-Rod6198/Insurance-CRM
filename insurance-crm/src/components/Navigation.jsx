import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  return (
    <nav role="navigation" aria-label="Main Navigation">
      <div className="topnav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'active' : ''} 
          tabIndex="0"
          aria-current={location.pathname === '/' ? 'page' : undefined}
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
        <Link 
          to="/add-client" 
          className={location.pathname === '/add-client' ? 'active' : ''} 
          tabIndex="0"
          aria-current={location.pathname === '/add-client' ? 'page' : undefined}
        >
          Add Client
        </Link>
      </div>
    </nav>
  );
}

export default Navigation;
