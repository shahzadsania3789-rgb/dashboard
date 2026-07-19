import React from 'react';
import { Bell, ShoppingCart } from 'lucide-react';

const statsData = [
  { 
    title: 'Website View', 
    subtitle: 'Last Campaign Performance', 
    footer: 'campaign sent 2 days ago', 
    color: 'bg-emerald-500',
    data: [40, 50, 35, 75, 20, 30, 45] 
  },
  { 
    title: 'Daily Sales', 
    subtitle: '15% increase in today sales', 
    footer: 'updated 4 min ago', 
    color: 'bg-emerald-500',
    data: [45, 60, 40, 80, 25, 35, 55] 
  },
  { 
    title: 'Completed Tasks', 
    subtitle: 'Last Campaign Performance', 
    footer: 'just updated', 
    color: 'bg-emerald-500',
    data: [40, 55, 30, 75, 20, 30, 45] 
  },
];

const BarChart = ({ data }:{data:number[]}) => (
  <div className="flex items-end justify-between h-24 gap-2 px-0 py-0 overflow:hidden">
    {data.map((h, i) => (
      <div key={i} className="flex flex-col items-center gap-0">
        <div 
          className={`w-5 rounded-sm transition-all duration-300 ${i === 3 ? 'bg-blue-500' : 'bg-slate-900'}`} 
          style={{ height: `${h}px` }}
        />
        <span className="text-[10px] text-slate-400 font-medium">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
        </span>
      </div>
    ))}
  </div>
);

export default function AnalyticsSection() {
  return (
    <div className="w-full p-6">
      {/* 
        GRID LAYOUT: 
        grid-cols-1 (Mobile: 1 per line)
        md:grid-cols-2 (Tablet: 2 per line)
        xl:grid-cols-4 (Desktop: 4 per line)
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        
        {/* Chart Cards */}
        {statsData.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col w-full">
            <h3 className="text-slate-900 font-semibold text-lg">{stat.title}</h3>
            <p className="text-slate-500 text-sm mb-4">{stat.subtitle}</p>
            <div className="border-t border-dashed border-slate-200 mt-2 grow">
              <BarChart data={stat.data} />
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
              <div className={`w-2 h-2 rounded-full ${stat.color}`} />
              <span className="text-slate-500 text-xs">{stat.footer}</span>
            </div>
          </div>
        ))}

        {/* Orders Overview Card - Now part of the same grid */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between w-full">
          <div>
            <h3 className="text-slate-900 font-semibold text-lg mb-1">Orders Overview</h3>
            <p className="text-slate-500 text-sm mb-6">Last Campaign Performance</p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Bell className="w-5 h-5 text-emerald-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-800">$2.400, Design Changes</p>
                  <p className="text-xs text-slate-400">22 DEC 7:20 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShoppingCart className="w-5 h-5 text-rose-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-800">New Order #1832412</p>
                  <p className="text-xs text-slate-400">22 DEC 7:20 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-semibold self-start">
            +24% this month
          </div>
        </div>
      </div>
    </div>
  );
}