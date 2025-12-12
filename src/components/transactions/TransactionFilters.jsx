import React, { useState } from 'react';
import './TransactionFilters.css';

const TransactionFilters = ({ filters = {}, onFilterChange }) => {
  // Initialize with default values if filters is undefined
  const defaultFilters = {
    riskLevel: 'all',
    status: 'all',
    timeRange: '7d',
    search: '',
    minAmount: '',
    maxAmount: '',
    country: 'all'
  };

  // Merge provided filters with defaults
  const initialFilters = { ...defaultFilters, ...filters };
  const [localFilters, setLocalFilters] = useState(initialFilters);

  const riskLevels = [
    { value: 'all', label: 'All Risk Levels' },
    { value: 'low', label: 'Low Risk' },
    { value: 'medium', label: 'Medium Risk' },
    { value: 'high', label: 'High Risk' }
  ];

  const statuses = [
    { value: 'all', label: 'All Statuses' },
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
    { value: 'failed', label: 'Failed' },
    { value: 'reversed', label: 'Reversed' }
  ];

  const timeRanges = [
    { value: '24h', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const handleSearch = (e) => {
    handleFilterChange('search', e.target.value);
  };

  const handleReset = () => {
    const resetFilters = { ...defaultFilters };
    setLocalFilters(resetFilters);
    if (onFilterChange) {
      onFilterChange(resetFilters);
    }
  };

  // Helper function to safely get filter value
  const getFilterValue = (key) => {
    return localFilters[key] || defaultFilters[key] || '';
  };

  return (
    <div className="transaction-filters">
      <div className="filters-header">
        <h3>Filter Transactions</h3>
        <button className="reset-btn" onClick={handleReset}>
          Reset Filters
        </button>
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label>Risk Level</label>
          <div className="filter-options">
            {riskLevels.map((level) => (
              <button
                key={level.value}
                className={`filter-option ${getFilterValue('riskLevel') === level.value ? 'active' : ''}`}
                onClick={() => handleFilterChange('riskLevel', level.value)}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Status</label>
          <div className="filter-options">
            {statuses.map((status) => (
              <button
                key={status.value}
                className={`filter-option ${getFilterValue('status') === status.value ? 'active' : ''}`}
                onClick={() => handleFilterChange('status', status.value)}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Time Range</label>
          <div className="filter-options">
            {timeRanges.map((range) => (
              <button
                key={range.value}
                className={`filter-option ${getFilterValue('timeRange') === range.value ? 'active' : ''}`}
                onClick={() => handleFilterChange('timeRange', range.value)}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search by merchant, customer, or ID..."
            value={getFilterValue('search')}
            onChange={handleSearch}
            className="search-input"
          />
        </div>

        <div className="filter-group amount-filter">
          <label>Amount Range</label>
          <div className="amount-inputs">
            <input
              type="number"
              placeholder="Min amount"
              value={getFilterValue('minAmount')}
              onChange={(e) => handleFilterChange('minAmount', e.target.value)}
              className="amount-input"
            />
            <span className="amount-separator">to</span>
            <input
              type="number"
              placeholder="Max amount"
              value={getFilterValue('maxAmount')}
              onChange={(e) => handleFilterChange('maxAmount', e.target.value)}
              className="amount-input"
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Country</label>
          <select
            value={getFilterValue('country')}
            onChange={(e) => handleFilterChange('country', e.target.value)}
            className="country-select"
          >
            <option value="all">All Countries</option>
            <option value="US">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="DE">Germany</option>
            <option value="FR">France</option>
            <option value="JP">Japan</option>
            <option value="CA">Canada</option>
            <option value="AU">Australia</option>
          </select>
        </div>
      </div>

      {/* Active Filters Section - FIXED VERSION */}
      <div className="active-filters">
        {Object.entries(localFilters).map(([key, value]) => {
          // Skip empty values or default values
          if (!value || value === 'all' || value === '7d' || value === '') return null;
          
          let label = '';
          
          // Format the label based on filter type
          switch (key) {
            case 'riskLevel':
              if (value !== 'all') {
                label = `${value.charAt(0).toUpperCase() + value.slice(1)} Risk`;
              }
              break;
            case 'status':
              if (value !== 'all') {
                label = value.charAt(0).toUpperCase() + value.slice(1);
              }
              break;
            case 'country':
              if (value !== 'all') {
                label = `Country: ${value}`;
              }
              break;
            case 'minAmount':
              if (value) {
                label = `Min: $${value}`;
              }
              break;
            case 'maxAmount':
              if (value) {
                label = `Max: $${value}`;
              }
              break;
            case 'search':
              if (value) {
                label = `Search: "${value}"`;
              }
              break;
            case 'timeRange':
              // Only show if not default '7d'
              if (value !== '7d') {
                const rangeLabel = timeRanges.find(r => r.value === value)?.label || value;
                label = `Time: ${rangeLabel}`;
              }
              break;
            default:
              label = `${key}: ${value}`;
          }
          
          // Only render if we have a label
          if (!label) return null;
          
          return (
            <span key={key} className="active-filter">
              {label}
              <button
                className="remove-filter"
                onClick={() => handleFilterChange(key, key === 'timeRange' ? '7d' : key === 'country' || key === 'riskLevel' || key === 'status' ? 'all' : '')}
              >
                ×
              </button>
            </span>
          );
        }).filter(Boolean)}
      </div>
    </div>
  );
};

export default TransactionFilters;