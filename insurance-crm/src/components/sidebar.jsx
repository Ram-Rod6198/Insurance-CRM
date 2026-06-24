// Sidebar.js
import React from 'react';

function MySideBar({ filters, onFilterChange }) {
  const handleSearchChange = (e) => {
    onFilterChange('searchText', e.target.value, true);
  };

  const handleCheckboxChange = (e) => {
    const { name, value, checked } = e.target;
    
    // Map the form names to filter types
    if (name === 'status' || name === 'clientType' || name === 'insurancePlan') {
      onFilterChange(name, value, checked);
    } else if (name === 'MedicareA') {
      onFilterChange('medicareA', value, checked);
    } else if (name === 'MedicareB') {
      onFilterChange('medicareB', value, checked);
    } else if (name === 'Above65') {
      onFilterChange('above65', value, checked);
    }
  };

  const clearAllFilters = () => {
    // Reset all filters
    onFilterChange('searchText', '', true);
    // Clear all array filters
    filters.status.forEach(status => onFilterChange('status', status, false));
    filters.clientType.forEach(type => onFilterChange('clientType', type, false));
    filters.insurancePlan.forEach(plan => onFilterChange('insurancePlan', plan, false));
    // Clear all boolean filters
    onFilterChange('medicareA', '', false);
    onFilterChange('medicareB', '', false);
    onFilterChange('above65', '', false);
  };

  // Check if any filters are active
  const hasActiveFilters = filters.searchText || 
    filters.status.length > 0 || 
    filters.clientType.length > 0 || 
    filters.insurancePlan.length > 0 ||
    filters.medicareA || filters.medicareB || filters.above65;

  return (
    <div className="filterClientsBox" role="complementary" aria-label="Client Filters">
      {/* Sticky Header Section */}
      <div className="sidebar-header-sticky">
        <h1>Filter Clients by</h1>
        {/* Search Section */}
        <div className="search-section">
          <label htmlFor="clientSearch">Search Clients</label>
          <div className="search-input-container">
            <input 
              type="text" 
              id="clientSearch" 
              placeholder="Search" 
              name="clientSearch"
              value={filters.searchText}
              onChange={handleSearchChange}
              aria-label="Search Clients"
            />
            <button 
              type="button"
              className="search-btn"
              onClick={() => {/* Search button */}}
            >
              Search
            </button>
          </div>
        </div>
        {/* Clear Filters Button*/}
        <button 
          onClick={clearAllFilters} 
          className={`clear-filters-btn ${hasActiveFilters ? 'active' : 'inactive'}`}
          disabled={!hasActiveFilters}
        >
          Clear All Filters
        </button>
              </div>

      {/* Scrollable Filter Content */}
      <div className="sidebar-content-scrollable">

      {/* Status */}
      <div className="dropDownMenu" role="group" aria-labelledby="statusGroup">
        <h2 id="statusGroup">Status</h2>
        <input 
          type="checkbox" 
          id="Active1" 
          name="status" 
          value="Active" 
          checked={filters.status.includes('Active')}
          onChange={handleCheckboxChange}
          aria-label="Active Status" 
          tabIndex="0" 
        />
        <label htmlFor="Active1"> Active</label> <br />
        <input 
          type="checkbox" 
          id="Inactive" 
          name="status" 
          value="Inactive" 
          checked={filters.status.includes('Inactive')}
          onChange={handleCheckboxChange}
          aria-label="Inactive Status" 
          tabIndex="0" 
        />
        <label htmlFor="Inactive"> Inactive</label> <br />
        <input 
          type="checkbox" 
          id="Pending" 
          name="status" 
          value="Pending" 
          checked={filters.status.includes('Pending')}
          onChange={handleCheckboxChange}
          aria-label="Pending Status" 
          tabIndex="0" 
        />
        <label htmlFor="Pending"> Pending</label> <br />
      </div>

      {/* Client Type */}
      <div className="dropDownMenu" role="group" aria-labelledby="clientTypeGroup">
        <h2 id="clientTypeGroup">Client Type</h2>
        <input 
          type="checkbox" 
          id="Prospect" 
          name="clientType" 
          value="Prospect" 
          checked={filters.clientType.includes('Prospect')}
          onChange={handleCheckboxChange}
          aria-label="Prospect Type" 
          tabIndex="0" 
        />
        <label htmlFor="Prospect"> Prospect</label> <br />
        <input 
          type="checkbox" 
          id="Client" 
          name="clientType" 
          value="Client" 
          checked={filters.clientType.includes('Client')}
          onChange={handleCheckboxChange}
          aria-label="Client Type" 
          tabIndex="0" 
        />
        <label htmlFor="Client"> Client</label> <br />
      </div>

      {/* Insurance Plan */}
      <div className="dropDownMenu" role="group" aria-labelledby="insurancePlanGroup">
        <h2 id="insurancePlanGroup">Insurance Plan</h2>
        <input 
          type="checkbox" 
          id="DSNP" 
          name="insurancePlan" 
          value="Dual Special Needs" 
          checked={filters.insurancePlan.includes('Dual Special Needs')}
          onChange={handleCheckboxChange}
          aria-label="Dual Special Needs Plan" 
          tabIndex="0" 
        />
        <label htmlFor="DSNP"> Dual Special Needs</label> <br />
        <input 
          type="checkbox" 
          id="Advantage" 
          name="insurancePlan" 
          value="Medicare Advantage" 
          checked={filters.insurancePlan.includes('Medicare Advantage')}
          onChange={handleCheckboxChange}
          aria-label="Medicare Advantage Plan" 
          tabIndex="0" 
        />
        <label htmlFor="Advantage"> Medicare Advantage</label> <br />
        <input 
          type="checkbox" 
          id="Life" 
          name="insurancePlan" 
          value="Life Policy" 
          checked={filters.insurancePlan.includes('Life Policy')}
          onChange={handleCheckboxChange}
          aria-label="Life Policy" 
          tabIndex="0" 
        />
        <label htmlFor="Life"> Life Policy</label> <br />
      </div>

      {/* Eligibility */}
      <div className="dropDownMenu" role="group" aria-labelledby="eligibilityGroup">
        <h2 id="eligibilityGroup">Eligibility</h2>
        <input 
          type="checkbox" 
          id="MedicareA" 
          name="MedicareA" 
          value="MedicareA" 
          checked={filters.medicareA}
          onChange={handleCheckboxChange}
          aria-label="Medicare A Eligible" 
          tabIndex="0" 
        />
        <label htmlFor="MedicareA"> Medicare A Eligible </label> <br />
        <input 
          type="checkbox" 
          id="MedicareB" 
          name="MedicareB" 
          value="MedicareB" 
          checked={filters.medicareB}
          onChange={handleCheckboxChange}
          aria-label="Medicare B Eligible" 
          tabIndex="0" 
        />
        <label htmlFor="MedicareB"> Medicare B Eligible </label> <br />
        <input 
          type="checkbox" 
          id="Above65" 
          name="Above65" 
          value="Above65" 
          checked={filters.above65}
          onChange={handleCheckboxChange}
          aria-label="Above 65" 
          tabIndex="0" 
        />
        <label htmlFor="Above65"> Above 65 </label> <br />
      </div>
      </div>
    </div>
  );
}

export default MySideBar;
