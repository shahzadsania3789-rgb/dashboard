
import Dashboard from '../components/Dashboard/dashboard'
import BuildAmazingTeams from '../components/home-page/TeamSection'
import BarChart from '../components/home-page/Charts'
import ProjectsTable from '../components/home-page/ProjectTable'
import Graphs from '../components/home-page/Graphs'
import BarGraphs from '../components/home-page/BarGraphs'


export default function Page() {
  return ( 
    <div className="flex w-full min-h-screen bg-gray-50 overflow-hidden box-sizing:border-box height: 100vh">
      
      {/* 1. Sidebar */}
      <div className="w-64 shrink-0">
        <Dashboard />
      </div>

      {/* 2. Right Side Content Area */}
      <main className="grow p-6 space-y-6 overflow-hidden">
        {/* Hero Section */}
        <BuildAmazingTeams />
        <BarChart/>
        <ProjectsTable/>
        <Graphs/>
        <BarGraphs/>
      

      </main> 
      
    </div> 
  ); 
}