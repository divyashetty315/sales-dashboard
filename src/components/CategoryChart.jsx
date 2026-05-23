import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';

ChartJS.register(ArcElement, Tooltip);

export default function CategoryChart({ categories }) {
  const data = {
    labels: categories.labels,
    datasets: [{
      data: categories.data,
      backgroundColor: categories.colors,
      borderWidth: 2,
      borderColor: '#fff',
      hoverOffset: 8,
    }]
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    cutout: '62%',
    plugins: { legend: { display: false } }
  };
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      <h3 className="text-sm font-medium text-slate-600 mb-3">Category Share</h3>
      <div className="flex items-center gap-4">
        <div style={{ height: 160, width: 160, flexShrink: 0 }}>
          <Doughnut data={data} options={options} />
        </div>
        <ul className="text-xs text-slate-600 space-y-2">
          {categories.labels.map((l, i) => (
            <li key={l} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: categories.colors[i] }}></span>
              {l} — {categories.data[i]}%
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}