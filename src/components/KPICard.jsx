export default function KPICard({ label, value, delta }) {
  const isPositive = delta >= 0;
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-semibold text-slate-800">{value}</p>
      <p className={`text-xs mt-1 font-medium ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
        {isPositive ? '↑' : '↓'} {Math.abs(delta)}% vs prev period
      </p>
    </div>
  );
}