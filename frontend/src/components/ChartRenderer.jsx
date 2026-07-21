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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartRenderer({ chartData }) {
  if (!chartData || !chartData.labels || !chartData.values) return null;

  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: chartData.title || 'Revenue ($)',
        data: chartData.values,
        backgroundColor: [
          'rgba(6, 182, 212, 0.75)',
          'rgba(59, 130, 246, 0.75)',
          'rgba(139, 92, 246, 0.75)',
          'rgba(16, 185, 129, 0.75)',
          'rgba(245, 158, 11, 0.75)'
        ],
        borderColor: [
          '#06b6d4',
          '#3b82f6',
          '#8b5cf6',
          '#10b981',
          '#f59e0b'
        ],
        borderWidth: 1.5,
        borderRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#e5e7eb', font: { family: 'Inter' } }
      },
      title: {
        display: true,
        text: chartData.title || 'Python Data Analysis Visual',
        color: '#f3f4f6',
        font: { family: 'Outfit', size: 16, weight: '600' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#9ca3af' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      },
      y: {
        ticks: { color: '#9ca3af' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      }
    }
  };

  return (
    <div style={{
      background: 'rgba(0, 0, 0, 0.3)',
      padding: '1.2rem',
      borderRadius: '10px',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      marginTop: '0.8rem'
    }}>
      <Bar data={data} options={options} />
    </div>
  );
}
