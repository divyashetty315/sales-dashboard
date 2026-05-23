import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const COLORS = ['#378ADD','#1D9E75','#EF9F27','#D85A30','#7F77DD','#5DCAA5','#F0997B'];

export default function ProductChart({ products }) {
  const data = {
    labels: products.map(p => p.name),
    datasets: [{
      label: 'Revenue',
      data: products.map(p => p.revenue),
      backgroundColor: COLORS,
      borderRadius: 4,
      borderSkipped: false,
    }]
  };
  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { font: { size: 11 }, callback: v => '₹'+(v/1000)+'K' } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  };
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      <h3 className="text-sm font-medium text-slate-600 mb-3">Top Products</h3>
      <div style={{ height: 240 }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}