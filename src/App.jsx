import { useState } from 'react';
import KPICard from './components/KPICard';
import RevenueChart from './components/RevenueChart';
import ProductChart from './components/ProductChart';
import RegionChart from './components/RegionChart';
import CategoryChart from './components/CategoryChart';
import { periodData, regionData, products, categories } from './data/salesData';

const fmt = (n) => n >= 100000 ? '₹'+(n/100000).toFixed(1)+'L' : '₹'+(n/1000).toFixed(0)+'K';

export default function App() {
  const [period, setPeriod] = useState('monthly');
  const [region, setRegion] = useState('all');

  const d = periodData[period];
  const totalRev = d.revenue.reduce((a, b) => a + b, 0);
  const aov = Math.round(totalRev / d.orders);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Sales Dashboard</h1>
            <p className="text-sm text-slate-500 mt-0.5">Business performance overview · {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
          </div>

          {/* Slicers / Filters */}
          <div className="flex gap-3 flex-wrap">
            <div className="flex rounded-lg border border-slate-200 overflow-hidden text-sm">
              {['daily', 'weekly', 'monthly'].map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-1.5 capitalize transition-colors ${period === p ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <select
              value={region}
              onChange={e => setRegion(e.target.value)}
              className="text-sm px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700"
            >
              <option value="all">All Regions</option>
              <option value="north">North</option>
              <option value="south">South</option>
              <option value="east">East</option>
              <option value="west">West</option>
            </select>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <KPICard label="Total Revenue"    value={fmt(totalRev)}          delta={d.delta.rev}  />
          <KPICard label="Total Orders"     value={d.orders.toLocaleString()} delta={d.delta.ord}  />
          <KPICard label="Avg Order Value"  value={'₹'+aov.toLocaleString()} delta={d.delta.aov}  />
          <KPICard label="Conversion Rate"  value={d.conv + '%'}           delta={d.delta.conv} />
        </div>

        {/* Revenue + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <RevenueChart labels={d.labels} revenue={d.revenue} target={d.target} />
          <ProductChart products={products} />
        </div>

        {/* Region + Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RegionChart regionData={regionData[region]} />
          <CategoryChart categories={categories} />
        </div>

      </div>
    </div>
  );
}