'use client'
import React from 'react';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

const trafficData = [
  { name: 'Desktop', value: 400, color: '#22c55e' },
  { name: 'Tablet', value: 300, color: '#3b82f6' },
  { name: 'Mobile', value: 300, color: '#1e1e1e' },
];

const performanceData = [
  { name: 'Q1', Revenue: 120000, Profit: 48000 },
  { name: 'Q2', Revenue: 210000, Profit: 130000 },
  { name: 'Q3', Revenue: 170000, Profit: 90000 },
  { name: 'Q4', Revenue: 230000, Profit: 115000 },
];

const formatDollar = ({value}:{value:number}) => `$${(value / 1000).toLocaleString()}000`;

export default function BarGraphs() {
  return (
    <div className="w-full bg-slate-50 p-8 font-sans overflow:hidden">
      <div className="flex flex-row gap-6 justify-center">
        
        {/* Traffic Sources Donut Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm w-[540px] h-[437px]">
          <h2 className="text-xl font-bold text-slate-900">Traffic Sources</h2>
          <p className="text-sm text-slate-500 mb-8">Device breakdown</p>
          
          <div className="h-[280px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={trafficData} 
                  innerRadius={80} 
                  outerRadius={110} 
                  paddingAngle={5} 
                  dataKey="value"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="top" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quarterly Performance Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm w-[540px] h-[437px]">
          <h2 className="text-xl font-bold text-slate-900">Quarterly Performance</h2>
          <p className="text-sm text-slate-500 mb-8">Revenue and profit analysis</p>
          
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={formatDollar} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Legend verticalAlign="top" align="right" iconType="circle" />
                <Bar dataKey="Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="Profit" fill="#1e1e1e" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}