import { utils, writeFile } from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Export to CSV
export const exportToCSV = (data, filename) => {
  if (!data || data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => {
      const cell = row[header];
      // Handle values that might contain commas or quotes
      if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
        return `"${cell.replace(/"/g, '""')}"`;
      }
      return cell;
    }).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename || 'export'}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

// Export to Excel
export const exportToExcel = (data, filename) => {
  if (!data || data.length === 0) return;
  
  const worksheet = utils.json_to_sheet(data);
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  
  writeFile(workbook, `${filename || 'export'}_${new Date().toISOString().split('T')[0]}.xlsx`);
};

// Export to PDF
export const exportToPDF = (data, columns, filename) => {
  if (!data || data.length === 0) return;
  
  const doc = new jsPDF();
  const tableColumn = columns.map(col => col.title);
  const tableRows = data.map(row => columns.map(col => row[col.key]));
  
  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    theme: 'striped',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [59, 130, 246] }
  });
  
  doc.save(`${filename || 'export'}_${new Date().toISOString().split('T')[0]}.pdf`);
};

// Export to JSON
export const exportToJSON = (data, filename) => {
  if (!data || data.length === 0) return;
  
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename || 'export'}_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

// Generic export function
export const exportData = (data, format, options = {}) => {
  const {
    filename = 'export',
    columns = Object.keys(data[0] || {}).map(key => ({ key, title: key })),
    ...restOptions
  } = options;
  
  switch (format.toLowerCase()) {
    case 'csv':
      exportToCSV(data, filename);
      break;
    case 'excel':
      exportToExcel(data, filename);
      break;
    case 'pdf':
      exportToPDF(data, columns, filename);
      break;
    case 'json':
      exportToJSON(data, filename);
      break;
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
};