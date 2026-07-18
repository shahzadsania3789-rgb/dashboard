
import Dashboard from '../components/Dashboard/dashboard'
import BuildAmazingTeams from '../components/home-page/TeamSection'

export default function Page() {
  return ( // Yeh parenthesis yahan khula hai
    <div className="flex w-full h-1373 min-h-screen bg-gray-50 overflow-hidden">
      
      {/* 1. Sidebar */}
      <div className="w-64 shrink-0">
        <Dashboard />
      </div>

      {/* 2. Right Side Content Area */}
      <main className="grow p-6 space-y-6">
        {/* Hero Section */}
        <BuildAmazingTeams />
      </main> 
      
    </div> 
  ); 
}