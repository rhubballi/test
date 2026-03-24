import { useState } from 'react';
import { FileSearch, Globe, TrendingUp, ExternalLink, Bookmark } from 'lucide-react';
import { toast } from 'sonner';

export default function Research() {
  const categories = ["All Insights", "Market Trends", "Competitor Analysis", "Regulatory", "Consumer Behavior"];
  const [activeCategory, setActiveCategory] = useState("All Insights");

  const cards = [
    { type: 'Market Trends', title: 'Q4 Cloud Infrastructure Growth', source: 'Gartner', date: '2 days ago', impact: 'High' },
    { type: 'Competitor Analysis', title: 'Apex Corp Pricing Changes', source: 'Web Scrape', date: '12 hours ago', impact: 'Medium' },
    { type: 'Regulatory', title: 'New EU Data Sovereignty Laws', source: 'Reuters', date: '1 week ago', impact: 'High' },
    { type: 'Consumer Behavior', title: 'Shift towards AI-first SaaS tools', source: 'Internal Survey', date: '3 days ago', impact: 'Low' },
  ];

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    toast.info(`Filtering view by: ${cat}`);
  };

  const handleCardClick = (title: string) => {
    toast(`Opening expanded intelligence overlay for: ${title}`);
  };

  const handleBookmark = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    toast.success(`Insight bookmarked into personal workspace.`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <FileSearch size={24} className="text-brand-500" />
            Research Insights
          </h1>
          <p className="text-sm text-text-muted mt-1">AI-curated external knowledge graph</p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide shrink-0">
        {categories.map((cat, i) => (
          <button 
            key={i} 
            onClick={() => handleCategoryChange(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat 
                ? 'bg-brand-500 text-white shadow-sm ring-2 ring-brand-500/30' 
                : 'bg-sidebar border border-border text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 overflow-y-auto pb-6 scrollbar-hide">
        <div className="lg:col-span-2 space-y-4">
          {cards.filter(c => activeCategory === 'All Insights' || c.type === activeCategory).map((card, i) => (
            <div 
              key={i} 
              onClick={() => handleCardClick(card.title)}
              className="group bg-sidebar border border-border rounded-xl p-5 hover:border-brand-500/50 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-500 bg-brand-500/10 px-2 py-1 rounded">
                  {card.type}
                </span>
                <button 
                  onClick={(e) => handleBookmark(e, card.title)}
                  className="text-text-muted hover:text-brand-500 hover:bg-brand-500/10 p-1.5 rounded transition-all"
                >
                  <Bookmark size={18} />
                </button>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors pr-8">
                {card.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-medium text-text-muted mt-4">
                <span className="flex items-center gap-1"><Globe size={14} /> {card.source}</span>
                <span className="hidden sm:inline">•</span>
                <span>{card.date}</span>
                <span className="hidden sm:inline">•</span>
                <span className={`px-2 py-0.5 rounded uppercase font-bold tracking-wide ${card.impact === 'High' ? 'bg-red-500/10 text-red-500' : card.impact === 'Medium' ? 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400' : 'bg-green-500/10 text-green-500'}`}>
                  {card.impact} Impact
                </span>
              </div>
            </div>
          ))}
          {cards.filter(c => activeCategory === 'All Insights' || c.type === activeCategory).length === 0 && (
            <div className="p-8 text-center text-text-muted bg-sidebar rounded-xl border border-dashed border-border mt-6">
              No insights found for "{activeCategory}". Add new query parameters via chat.
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-sidebar border border-border rounded-xl p-5 shadow-sm sticky top-0">
            <h3 className="font-semibold text-foreground mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2"><TrendingUp size={18} className="text-brand-500" /> Live Pulse</span>
              <span className="flex items-center w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            </h3>
            <div className="space-y-4">
              {[
                { src: "WSJ", hl: "Interest rate cut expected next quarter...", t: "14 mins ago", acc: 84 },
                { src: "CNBC", hl: "Tech sector resilient despite inflation news", t: "1h ago", acc: 92 },
                { src: "ESG", hl: "Carbon tax proposals drafted for review", t: "3h ago", acc: 71 },
              ].map((pulse, i) => (
                <div 
                  key={i} 
                  onClick={() => toast(`Opening source connection for pulse event.`)}
                  className="flex gap-3 items-start pb-4 border-b border-border last:border-0 last:pb-0 cursor-pointer group hover:bg-surface-50 dark:hover:bg-surface-800 -mx-2 px-2 pt-2 rounded transition-colors"
                >
                  <div className="w-8 h-8 rounded shrink-0 bg-brand-500/10 flex items-center justify-center text-brand-500 font-bold text-[10px]">
                    {pulse.src}
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-foreground group-hover:text-brand-500 group-hover:underline transition-colors">{pulse.hl}</h4>
                    <p className="text-[10px] text-text-muted mt-1">{pulse.t} &bull; Network Confidence {pulse.acc}%</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => toast("Redirecting to advanced Live Analytics feed.")}
              className="w-full mt-4 text-xs font-semibold text-brand-500 hover:text-brand-600 bg-brand-500/5 hover:bg-brand-500/10 p-2 rounded transition-colors flex items-center justify-center gap-1"
            >
              View Full Analytics <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
