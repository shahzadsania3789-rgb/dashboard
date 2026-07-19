'use client'
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line 
} from 'recharts';

const salesData = [
  { name: 'Jan', sales: 250, expenses: 280 }, { name: 'Feb', sales: 400, expenses: 450 },
  { name: 'Mar', sales: 300, expenses: 380 }, { name: 'Apr', sales: 450, expenses: 500 },
  { name: 'May', sales: 500, expenses: 550 }, { name: 'Jun', sales: 700, expenses: 800 },
  { name: 'Jul', sales: 750, expenses: 900 }, { name: 'Aug', sales: 800, expenses: 920 },
  { name: 'Sep', sales: 650, expenses: 750 }, { name: 'Oct', sales: 800, expenses: 950 },
  { name: 'Nov', sales: 500, expenses: 600 }, { name: 'Dec', sales: 800, expenses: 950 },
];

const activityData = [
  { name: 'Mon', users: 30, sessions: 40 }, { name: 'Tue', users: 50, sessions: 60 },
  { name: 'Wed', users: 40, sessions: 55 }, { name: 'Thu', users: 80, sessions: 100 },
  { name: 'Fri', users: 90, sessions: 110 }, { name: 'Sat', users: 80, sessions: 105 },
  { name: 'Sun', users: 70, sessions: 120 },
];

const formatDollar = (value: number): string => `$${value}`;

export default function AnalyticsDashboard() {
  return (
    <div className="w-full bg-slate-50 p-8 font-sans">
      {/* Container holding both charts in a single row */}
      <div className="flex flex-row gap-6 justify-center">
        
        {/* Sales Chart Container (540x437) */}
        <div 
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
          style={{ width: '540px', height: '437px' }}
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Sales vs Expenses</h2>
              <p className="text-sm text-slate-500">Monthly revenue vs expenses</p>
            </div>
            <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">View Report</button>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-8">$87,982.80</h1>
          
          <div className="flex gap-4 mb-6 text-sm font-medium">
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-green-500 rounded-sm" /> Sales</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-slate-900 rounded-sm" /> Expenses</div>
          </div>

          <div className="h-62.5 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={formatDollar} domain={[0, 1000]} />
                <Tooltip />
                <Area type="monotone" dataKey="sales" stroke="#22c55e" fill="url(#colorSales)" strokeWidth={2} />
                <Area type="monotone" dataKey="expenses" stroke="#0f172a" fill="transparent" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Activity Chart Container (540x437) */}
        <div 
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
          style={{ width: '540px', height: '437px' }}
        >
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900">User Activity</h2>
            <p className="text-sm text-slate-500">Weekly trends</p>
          </div>
          
          <div className="flex gap-4 mb-6 text-sm font-medium justify-end">
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-green-500 rounded-sm" /> Users</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-slate-900 rounded-sm" /> Sessions</div>
          </div>

          <div className="h-62.5 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[0, 125]} />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#22c55e" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="sessions" stroke="#0f172a" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
