'use client';

import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartOptions } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface PipelineChartProps {
  data: {
    labels: string[];
    datasets: Array<{
      label: string;
      data: number[];
      backgroundColor: string;
      borderColor?: string;
      borderWidth?: number;
    }>;
  };
  title?: string;
  height?: number;
}

export const PipelineChart: React.FC<PipelineChartProps> = ({
  data,
  title,
  height = 300,
}) => {
  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: '#1B4332',
          font: {
            size: 12,
            weight: '600',
          },
          padding: 15,
        },
      },
      title: {
        display: !!title,
        text: title,
        color: '#1B4332',
        font: {
          size: 14,
          weight: 'bold',
        },
        padding: 20,
      },
      tooltip: {
        backgroundColor: 'rgba(27, 67, 50, 0.8)',
        titleColor: '#FAF7F2',
        bodyColor: '#FAF7F2',
        borderColor: '#D4A574',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#666',
          font: {
            size: 11,
          },
        },
        grid: {
          color: '#F0EDE6',
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: '#666',
          font: {
            size: 11,
          },
        },
        grid: {
          display: false,
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
      <div style={{ height: `${height}px` }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};
