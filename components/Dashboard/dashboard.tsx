"use client"
import React, { useState } from 'react';
import { 
  LayoutDashboard, User, Table as TableIcon, Bell, CreditCard, 
  LogIn, UserPlus, Menu, X 
} from 'lucide-react';

const navLinks = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Profile', icon: User },
  { name: 'Tables', icon: TableIcon },
  { name: 'Notifications', icon: Bell },
  { name: 'Subscriptions', icon: CreditCard },
];

const authLinks = [
  { name: 'Sign In', icon: LogIn },
  { name: 'Sign Up', icon: UserPlus },
];

const PageContent = ({ view }:{view:string}) => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-slate-900">{view}</h1>
    <p className="mt-4 text-slate-600">You are currently viewing the {view.toLowerCase()} page.</p>
  </div>
);

export default function Dashboard() {
  const [activeView, setActiveView] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)} 
        />
      )}

      {/* Sidebar - Fixed/Hidden on Mobile, Relative on Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:relative ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full '}`}>
        <div className="flex-grow items-center justify-between p-6 ">
          <div className="font-bold text-xl text-slate-800">Material Shadcn</div>
          <button className="lg:hidden p-2" onClick={() => setIsSidebarOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="px-4 space-y-1">
          {[...navLinks, ...authLinks].map((link) => (
            <button 
              key={link.name} 
              onClick={() => { setActiveView(link.name); setIsSidebarOpen(false); }}
              className={`flex items-center w-full p-3 rounded-lg transition-colors ${activeView === link.name ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <link.icon className="w-5 h-5 mr-3" />
              <span>{link.name}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="flex items-center p-4 bg-white border-b border-slate-200 lg:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2">
            <Menu className="w-6 h-6" />
          </button>
          <span className="ml-4 font-bold">Material Shadcn</span>
        </header>

        <div className="flex-1 overflow-y-auto">
          <PageContent view={activeView} />
        </div>
      </main>
    </div>
  );
}