import React, { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import './AuditExport.css';

const AuditExport = () => {
  const { exportData } = useTransactions();
  const [isOpen, setIsOpen] = useState(false);
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    dateRange: '7d',
    includeSensitive: false,
    compression: false
  });

  const exportFormats = [
    { value: 'csv', label: 'CSV', icon: '📊' },
    { value: 'pdf', label: 'PDF', icon: '📄' },
    { value: 'json', label: 'JSON', icon: '{}' },
    { value: 'excel', label: 'Excel', icon: '📈' }
  ];

  const dateRanges = [
    { value: '1d', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: 'custom', label: 'Custom range' }
  ];

  const handleExport = () => {
    // In a real app, this would fetch data based on the exportConfig
    const mockData = [
      { id: 1, action: 'Export', timestamp: new Date().toISOString(), user: 'system' }
    ];
    
    exportData(exportConfig.format, mockData);
    setIsOpen(false);
  };

  return (
    <div className="audit-export">
      <button 
        className="export-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="export-icon">📥</span>
        Export
      </button>

      {isOpen && (
        <>
          <div className="export-modal">
            <div className="modal-header">
              <h3>Export Audit Data</h3>
              <button 
                className="close-modal"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-content">
              <div className="export-section">
                <h4>Export Format</h4>
                <div className="format-options">
                  {exportFormats.map((format) => (
                    <button
                      key={format.value}
                      className={`format-option ${exportConfig.format === format.value ? 'selected' : ''}`}
                      onClick={() => setExportConfig({ ...exportConfig, format: format.value })}
                    >
                      <span className="format-icon">{format.icon}</span>
                      <span className="format-label">{format.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="export-section">
                <h4>Date Range</h4>
                <div className="date-options">
                  {dateRanges.map((range) => (
                    <button
                      key={range.value}
                      className={`date-option ${exportConfig.dateRange === range.value ? 'selected' : ''}`}
                      onClick={() => setExportConfig({ ...exportConfig, dateRange: range.value })}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="export-section">
                <h4>Options</h4>
                <div className="option-checkboxes">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={exportConfig.includeSensitive}
                      onChange={(e) => setExportConfig({ 
                        ...exportConfig, 
                        includeSensitive: e.target.checked 
                      })}
                    />
                    <span className="checkbox-text">Include sensitive data</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={exportConfig.compression}
                      onChange={(e) => setExportConfig({ 
                        ...exportConfig, 
                        compression: e.target.checked 
                      })}
                    />
                    <span className="checkbox-text">Compress file (ZIP)</span>
                  </label>
                </div>
              </div>

              <div className="export-section">
                <h4>Export Size</h4>
                <div className="size-estimate">
                  <div className="size-bar">
                    <div className="size-fill" style={{ width: '65%' }}></div>
                  </div>
                  <div className="size-info">
                    <span className="size-value">~15.4 MB</span>
                    <span className="size-rows">Approx. 10,000 rows</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn btn-outline"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleExport}
              >
                Export Data
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setIsOpen(false)} />
        </>
      )}
    </div>
  );
};

export default AuditExport;