import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function RegionChart({ regionData }) {
  const data = {
    labels: MONTHS,
    datasets: [
      { label: 'North', data: regionData.north, backgroundColor: '#378ADD', stack: 's' },
      { label: 'South', data: regionData.south, backgroundColor: '#1D9E75', stack: 's' },
      { label: 'East',  data: regionData.east,  backgroundColor: '#EF9F27', stack: 's' },
      { label: 'West',  data: regionData.west,  backgroundColor: '#D85A30', stack: 's' },
    ]
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } } },
    scales: {
      x: { stacked: true, grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { stacked: true, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { font: { size: 10 }, callback: v => v+'K' } }
    }
  };
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      <h3 className="text-sm font-medium text-slate-600 mb-3">Region-wise Sales</h3>
      <div style={{ height: 200 }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}