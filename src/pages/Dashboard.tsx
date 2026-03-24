import { ArrowUpRight, Users, Activity, Target, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const mockData = [
  { name: 'Mon', queries: 120 },
  { name: 'Tue', queries: 210 },
  { name: 'Wed', queries: 180 },
  { name: 'Thu', queries: 320 },
  { name: 'Fri', queries: 250 },
  { name: 'Sat', queries: 390 },
  { name: 'Sun', queries: 450 },
];

export default function Dashboard() {
  const handleNewWorkspace = () => {
    toast.success("New active workspace initialized.");
  };

  const handleStatClick = (label: string) => {
    toast.info(`Detailed view for ${label} opened.`);
  };

  const handleDropdownChange = (val: string) => {
    toast(`Chart metric switched to: ${val}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Overview</h1>
          <p className="text-sm text-text-muted mt-1">Enterprise Strategic Metrics & Agent Performance</p>
        </div>
        <button 
          onClick={handleNewWorkspace}
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm cursor-pointer border border-transparent self-start sm:self-auto"
        >
          New Workspace
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Strategies", value: "24", change: "+12%", icon: Target },
          { label: "Data Tokens Processed", value: "1.2M", change: "+5.4%", icon: Activity },
          { label: "Total Queries", value: "14,592", change: "+24%", icon: Zap },
          { label: "Collaborators", value: "89", change: "+2%", icon: Users },
        ].map((stat, i) => (
          <div 
            key={i} 
            onClick={() => handleStatClick(stat.label)}
            className="bg-sidebar border border-border p-5 rounded-xl shadow-sm hover:shadow-md hover:border-brand-500/50 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <stat.icon className="text-text-muted shrink-0" size={20} />
              <span className="flex items-center text-green-500 text-xs font-semibold bg-green-500/10 px-2 py-0.5 rounded-full">
                <ArrowUpRight size={14} className="mr-0.5" /> {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
              <p className="text-sm text-text-muted mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-sidebar border border-border rounded-xl shadow-sm p-5 flex flex-col min-h-[350px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 shrink-0">
            <h3 className="font-semibold text-foreground">Agent Usage (7 Days)</h3>
            <select 
              className="bg-background border border-border text-foreground hover:border-brand-500/50 text-xs rounded px-2 py-1.5 outline-none transition-colors max-w-xs cursor-pointer"
              onChange={(e) => handleDropdownChange(e.target.value)}
            >
              <option value="Queries">Queries Processed</option>
              <option value="Compute Time">Compute Time (hrs)</option>
              <option value="Token Volume">Token Volume</option>
            </select>
          </div>
          <div className="flex-1 w-full min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="queries" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorQueries)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-sidebar border border-border rounded-xl shadow-sm p-0 flex flex-col overflow-hidden max-h-[400px]">
          <div className="p-5 border-b border-border flex items-center justify-between shrink-0">
            <h3 className="font-semibold text-foreground">Recent Activity</h3>
            <button 
              onClick={() => toast("View full system logs.")}
              className="text-xs text-brand-500 hover:text-brand-600 transition-colors cursor-pointer font-medium"
            >
              View All
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5 relative">
            <div className="absolute left-6 top-8 bottom-8 w-px bg-border z-0"></div>
            <div className="space-y-6 relative z-10">
              {[
                { time: "2m ago", text: "GTM strategy exported as PDF by Sarah", status: "completed" },
                { time: "1h ago", text: "Data Analyst indexed Q3 Financials", status: "pending" },
                { time: "3h ago", text: "New workspace 'Project Alpha' created", status: "completed" },
                { time: "5h ago", text: "Research Agent compiled competitor list", status: "completed" },
                { time: "1d ago", text: "Weekly metrics generated successfully", status: "completed" },
              ].map((act, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer hover:bg-surface-50 dark:hover:bg-surface-800 -mx-3 px-3 py-2 rounded-lg transition-colors" onClick={() => toast(`Viewing activity: ${act.text}`)}>
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 shadow-sm border-2 border-background z-10 ${act.status === 'completed' ? 'bg-brand-500' : 'bg-surface-400 group-hover:animate-pulse'}`}></div>
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-brand-500 transition-colors">{act.text}</p>
                    <span className="text-xs text-text-muted">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
