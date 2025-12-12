import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import './RiskDistributionChart.css';

// Register ChartJS components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

const RiskDistributionChart = () => {
  const data = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [
      {
        data: [15, 30, 55],
        backgroundColor: [
          '#ef4444',
          '#f59e0b',
          '#10b981'
        ],
        borderColor: [
          '#dc2626',
          '#d97706',
          '#059669'
        ],
        borderWidth: 2,
        hoverOffset: 15,
        borderRadius: 10,
        spacing: 5
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: 'var(--text-primary)',
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 12
          },
          generateLabels: (chart) => {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, i) => {
                const value = data.datasets[0].data[i];
                const percentage = ((value / 100) * 100).toFixed(1);
                
                return {
                  text: `${label}: ${value}%`,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].borderColor[i],
                  lineWidth: 2,
                  hidden: false,
                  index: i,
                  fontColor: 'var(--text-primary)'
                };
              });
            }
            return [];
          }
        }
      },
      tooltip: {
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
            const label = context.label || '';
            const value = context.raw || 0;
            return `${label}: ${value}%`;
          }
        }
      }
    }
  };

  const centerText = {
    id: 'centerText',
    afterDatasetsDraw(chart) {
      const { ctx, chartArea: { width, height } } = chart;
      const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
      
      ctx.save();
      ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = 'var(--text-primary)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${total}%`, width / 2, height / 2);
      
      ctx.font = '12px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = 'var(--text-muted)';
      ctx.fillText('Total', width / 2, height / 2 + 24);
      
      ctx.restore();
    }
  };

  return (
    <div className="risk-distribution-chart">
      <Doughnut 
        data={data} 
        options={options}
        plugins={[centerText]}
      />
    </div>
  );
};

export default RiskDistributionChart;