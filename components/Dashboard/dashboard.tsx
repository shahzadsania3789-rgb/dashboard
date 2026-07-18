"use client"
import React, { useState } from 'react';
import { 
  LayoutDashboard, User, Table as TableIcon, Bell, CreditCard, 
  LogIn, UserPlus
} from 'lucide-react';

const navLinks = [
  { name: 'Dashboard', icon: LayoutDashboard, active: true },
  { name: 'Profile', icon: User },
  { name: 'Tables', icon: TableIcon },
  { name: 'Notifications', icon: Bell },
  { name: 'Subscriptions', icon: CreditCard },
];

const authLinks = [
  { name: 'Sign In', icon: LogIn },
  { name: 'Sign Up', icon: UserPlus },
];

export default function Dashboard() {
  const [isSidebarOpen] = useState(true);

  return (
    <div className=" bg-slate-50 font-sans text-slate-900 w-208 h-400">
      
      {/* Sidebar */}
      <aside className={`fixedinset-y-0 left-0 w-64 h-full lg:relative z-50 bg-grey border-r border-slate-50 transition-all duration-300 lg:block ${isSidebarOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden`}>
        <div className="p-6 font-bold text-xl text-slate-800">Material Shadcn</div>
        <nav className="px-4 space-y-1">
          {navLinks.map((link) => (
            <button key={link.name} className={`flex items-center w-full p-3 rounded-lg transition-colors ${link.active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              <link.icon className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span>{link.name}</span>}
            </button>
          ))}
          <div className="my-4 text-xs font-bold text-slate-400 px-3 uppercase tracking-wider">Auth Pages</div>
          {authLinks.map((link) => (
            <button key={link.name} className="flex items-center w-full p-3 text-slate-600 hover:bg-slate-100 rounded-lg">
              <link.icon className="w-5 h-5 mr-3" />
              {isSidebarOpen && <span>{link.name}</span>}
            </button>
          ))}
        </nav>
      </aside>
   </div>
  );
}