import React from 'react';
import { Filter, ChevronLeft, ChevronRight} from 'lucide-react';
import Image from'next/image'



const FigmaIcon = () => (
  <svg
    viewBox="0 0 38 57"
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
  >
    <path
      d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19V0Z"
      fill="#F24E1E"
    />
    <path
      d="M19 19H9.5a9.5 9.5 0 1 0 0 19H19V19Z"
      fill="#A259FF"
    />
    <path
      d="M19 38H9.5a9.5 9.5 0 1 0 9.5 9.5V38Z"
      fill="#0ACF83"
    />
    <path
      d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0Z"
      fill="#FF7262"
    />
    <circle
      cx="28.5"
      cy="28.5"
      r="9.5"
      fill="#1ABCFE"
    />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#000" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#5865F2" d="M20.3 4.4c-1.5-0.7-3.2-1.2-5-1.5l-0.3 0.6c-0.9-0.1-1.8-0.2-2.7-0.2s-1.8 0.1-2.7 0.2L9.4 2.9C7.5 3.2 5.7 3.7 4.2 4.4c-3.1 2.2-4 5.7-4.3 9.4 0.6 0.7 1.2 1.3 2 1.8l0.4-0.6c-0.5-0.3-1-0.6-1.4-1.1 0.4 0.3 0.8 0.5 1.3 0.7 1.2 0.5 2.5 0.8 3.8 1l0.3-0.7c-1.5-0.3-2.9-0.7-4.2-1.3 0.4 0.3 0.8 0.5 1.3 0.7 2.1 1 4.3 1.5 6.6 1.5s4.5-0.5 6.6-1.5c0.5-0.2 0.9-0.4 1.3-0.7-1.3 0.6-2.7 1-4.2 1.3l0.3 0.7c1.3-0.2 2.6-0.5 3.8-1 0.5-0.2 0.9-0.4 1.3-0.7-0.4 0.4-0.9 0.8-1.4 1.1l0.4 0.6c0.8-0.5 1.5-1.1 2-1.8-0.3-3.7-1.2-7.2-4.3-9.4zM8.5 11.5c-0.8 0-1.5-0.7-1.5-1.5s0.7-1.5 1.5-1.5 1.5 0.7 1.5 1.5-0.7 1.5-1.5 1.5zM15.5 11.5c-0.8 0-1.5-0.7-1.5-1.5s0.7-1.5 1.5-1.5 1.5 0.7 1.5 1.5-0.7 1.5-1.5 1.5z" />
  </svg>
);

const SignalIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#2E77F7" d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10 5.52 0 10-4.48 10-10C22 6.48 17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
    <circle fill="#2E77F7" cx="12" cy="12" r="5" />
    <path fill="none" stroke="#2E77F7" strokeWidth="2" strokeDasharray="3 3" d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z" />
  </svg>
);


const projects = [
  { company: "Material Figma Version", members: 4, budget: "$14,000", team: "Design", completion: 50, icon: FigmaIcon},
  { company: "Add Progress Track", members: 4, budget: "$3,000", team: "Development", completion: 10, icon: GithubIcon  },
  { company: "Fix Platform Errors", members: 3, budget: "$20,000", team: "Back-End", completion: 50 , icon: DiscordIcon},
  { company: "Launch Mobile App", members: 4, budget: "$5,000", team: "Design", completion: 50, icon: GithubIcon },
  { company: "New Pricing Page", members: 4, budget: "$2,000", team: "Marketing", completion: 50, icon: SignalIcon },
];

export default function ProjectsTable() {
  return (
    <div className="w-full bg-white p-8 rounded-2xl border border-slate-100 shadow-sm font-sans overflow:hidden">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Projects</h2>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-sm text-slate-500">30 done this month</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 transition-colors">
            <Filter size={16} /> Filter
          </button>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors">
            New Project
          </button>
        </div>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold border-b border-slate-100">
            <th className="py-4">Companies</th>
            <th className="py-4">Members</th>
            <th className="py-4">Budget</th>
            <th className="py-4">Team</th>
            <th className="py-4">Completion</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {projects.map((p, i) => (
            <tr key={i} className="text-slate-700 hover:bg-slate-50/50 transition-colors">
              <td className="py-4 px-2">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 opacity-30 hover:opacity-100 transition-opacity" />
              </td>
              <td className="py-4 px-2 font-bold text-sm flex items-center gap-3">
                <p.icon />
                {p.company}
              </td>
              <td className="py-4 px-2">
                <div className="flex -space-x-2">
                  {[...Array(p.members)].map((_, idx) => (
                    <Image 
                      key={idx}
                      src={`https://i.pravatar.cc/100?u=${idx + i}`} 
                      alt="avatar" 
                      width={28}
                      height={28}
                      className="w-7 h-7 rounded-full border-2 border-white object-cover" 
                    />
                  ))}
                </div>
              </td>
              <td className="py-4 px-2 text-sm font-bold text-slate-600">{p.budget}</td>
              <td className="py-4 px-2">
                <span className="text-[9px] font-black bg-slate-100 text-slate-600 px-2 py-1 rounded-md tracking-wider">
                  {p.team}
                </span>
              </td>
              <td className="py-4 px-2 w-48">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-700 w-8">{p.completion}%</span>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900" style={{ width: `${p.completion}%` }} />
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-100">
        <span className="text-sm text-slate-500 font-medium">Page 2 of 10</span>
        <div className="flex gap-2">
          <button className="flex items-center px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50">
            <ChevronLeft size={16} className="mr-1"/> Prev
          </button>
          <button className="flex items-center px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50">
            Next <ChevronRight size={16} className="ml-1"/>
          </button>
        </div>
      </div>
    </div>
  );
}