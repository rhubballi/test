import { useState } from 'react';
import { Upload, BarChart as BarChartIcon, Filter, Layers, PieChart as PieChartIcon, Activity } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { toast } from 'sonner';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
];

export default function DataAnalytics() {
  const [activeTf, setActiveTf] = useState('1M');

  const handleUpload = () => {
    toast.success("File upload interface launched.", {
      action: {
        label: "Select File",
        onClick: () => toast.info("Opening local file explorer...")
      }
    });
  };

  const handleFilters = () => {
    toast("Filter side-panel toggled.");
  };

  const handleStatCardClick = (title: string) => {
    toast(`Drill-down activated for metric: ${title}`);
  };

  const handleTimeframe = (tf: string) => {
    setActiveTf(tf);
    toast.info(`Timeframe updated to ${tf}`, {
      duration: 1500
    });
  };

  return (
    <div className="space-y-6 h-full flex flex-col animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BarChartIcon size={24} className="text-brand-500" />
            Data Analytics
          </h1>
          <p className="text-sm text-text-muted mt-1">Visualize, transform, and connect your datasets</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={handleFilters}
            className="flex items-center gap-2 bg-sidebar border border-border hover:bg-surface-200 dark:hover:bg-surface-800 text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm w-full sm:w-auto justify-center"
          >
            <Filter size={16} /> <span className="hidden sm:inline">Filters</span>
          </button>
          <button 
            onClick={handleUpload}
            className="flex flex-1 items-center justify-center sm:justify-start gap-2 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm cursor-pointer border border-transparent"
          >
            <Upload size={16} /> <span className="whitespace-nowrap">Upload Dataset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
        {[
          { icon: Layers, label: "Total Rows", val: "1.4M" },
          { icon: Activity, label: "Variables", val: "24" },
          { icon: PieChartIcon, label: "Completeness", val: "94%" },
          { icon: BarChartIcon, label: "Correlations", val: "12" }
        ].map((Item, i) => (
          <div 
            key={i} 
            onClick={() => handleStatCardClick(Item.label)}
            className="flex items-center p-3 sm:p-4 bg-sidebar hover:bg-surface-100 dark:hover:bg-surface-800 border border-border hover:border-brand-500/50 shadow-sm rounded-xl transition-all cursor-pointer group"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center mr-3 mt-0 group-hover:scale-110 transition-transform">
              <Item.icon size={20} />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-text-muted uppercase font-semibold tracking-wide truncate">{Item.label}</p>
              <h4 className="text-md sm:text-lg font-bold text-foreground">{Item.val}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 min-h-[400px] border border-border bg-sidebar rounded-xl shadow-sm p-4 sm:p-6 flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 shrink-0 border-b border-border pb-4 gap-4">
          <h3 className="font-semibold text-foreground">Revenue Projection Model</h3>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((tf) => (
              <button 
                key={tf} 
                onClick={() => handleTimeframe(tf)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  activeTf === tf 
                    ? 'bg-foreground text-background shadow-sm' 
                    : 'text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} />
              <Tooltip 
                cursor={{ fill: '#e0e7ff', opacity: 0.1 }} 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
              />
              <Bar 
                dataKey="value" 
                fill="#6366f1" 
                radius={[4, 4, 0, 0]} 
                barSize={40} 
                activeBar={{ fill: '#4f46e5', stroke: '#818cf8', strokeWidth: 2 }}
                onClick={(data) => toast(`Analyzed specific cohort data for: ${data.name}`)}
                className="cursor-pointer transition-colors"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
