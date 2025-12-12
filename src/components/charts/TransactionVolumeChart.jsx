import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './TransactionVolumeChart.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const TransactionVolumeChart = () => {
  const labels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'];
  
  const data = {
    labels,
    datasets: [
      {
        label: 'Approved',
        data: [1200, 1900, 3000, 5000, 2000, 3000],
        backgroundColor: '#10b981',
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: 'Declined',
        data: [200, 300, 400, 600, 250, 400],
        backgroundColor: '#ef4444',
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: 'Flagged',
        data: [100, 150, 200, 300, 150, 200],
        backgroundColor: '#f59e0b',
        borderRadius: 6,
        borderSkipped: false,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'var(--text-primary)',
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'var(--bg-primary)',
        titleColor: 'var(--text-primary)',
        bodyColor: 'var(--text-primary)',
        borderColor: 'var(--gray-300)',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || '';
            const value = context.parsed.y.toLocaleString();
            return `${label}: ${value} transactions`;
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          color: 'var(--text-muted)',
          font: {
            size: 11
          }
        }
      },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false
        },
        ticks: {
          color: 'var(--text-muted)',
          font: {
            size: 11
          },
          callback: (value) => {
            if (value >= 1000) {
              return `${value / 1000}k`;
            }
            return value;
          }
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  };

  return (
    <div className="transaction-volume-chart">
      <Bar data={data} options={options} />
    </div>
  );
};

export default TransactionVolumeChart;