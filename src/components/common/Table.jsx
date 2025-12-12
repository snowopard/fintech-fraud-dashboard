import React from 'react';
import './Table.css';

const Table = ({
  columns,
  data,
  loading = false,
  emptyMessage = 'No data available',
  onRowClick,
  rowKey = 'id',
  className = '',
  striped = false,
  hoverable = true,
  compact = false,
  ...props
}) => {
  const getRowClass = (row, index) => {
    const classes = [];
    if (striped && index % 2 === 0) {
      classes.push('row-striped');
    }
    if (hoverable) {
      classes.push('row-hover');
    }
    if (compact) {
      classes.push('row-compact');
    }
    return classes.join(' ');
  };

  if (loading) {
    return (
      <div className="table-loading">
        <div className="loading-spinner"></div>
        <p>Loading data...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="table-empty">
        <div className="empty-icon">📊</div>
        <h4>{emptyMessage}</h4>
      </div>
    );
  }

  return (
    <div className={`table-container ${className}`} {...props}>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th 
                  key={column.key} 
                  style={{ 
                    width: column.width,
                    textAlign: column.align || 'left'
                  }}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr 
                key={row[rowKey]} 
                className={getRowClass(row, index)}
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map((column) => (
                  <td 
                    key={`${row[rowKey]}-${column.key}`}
                    style={{ textAlign: column.align || 'left' }}
                  >
                    {column.render ? column.render(row[column.key], row, index) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;