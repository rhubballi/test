import { Bell, Search, Sun, Moon, ChevronDown, Activity, Menu } from 'lucide-react';
import { toast } from 'sonner';

interface TopbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onMenuToggle: () => void;
}

export default function Topbar({ darkMode, setDarkMode, onMenuToggle }: TopbarProps) {
  
  const handleSearch = () => {
    toast("Global Search activated.");
  };

  const handleWorkspaceChange = () => {
    toast.success("Workspace selector opened.");
  };

  const handleNotifications = () => {
    toast("You have 3 unread critical notifications!");
  };

  const handleProfile = () => {
    toast.info("User profile dropdown opened.");
  };

  return (
    <header className="h-16 shrink-0 border-b border-border bg-background flex items-center justify-between px-4 lg:px-6 z-10 transition-colors duration-200">
      
      {/* Mobile Hamburger Menu */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 -ml-2 text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800 rounded-md transition-colors"
        >
          <Menu size={20} />
        </button>

        <div 
          onClick={handleWorkspaceChange}
          className="relative group cursor-pointer hover:bg-surface-200 dark:hover:bg-surface-800 p-1.5 rounded-md transition-colors flex flex-shrink-0 items-center gap-2 border border-transparent hover:border-border"
        >
          <div className="w-6 h-6 rounded bg-brand-500 flex items-center justify-center text-white font-bold text-xs">
            W
          </div>
          <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">Global Workspace</span>
          <ChevronDown size={14} className="text-text-muted" />
        </div>
      </div>

      <div className="flex-1 max-w-xl mx-4 relative hidden md:block">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={16} className="text-text-muted" />
        </div>
        <input
          type="text"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="w-full pl-10 pr-4 py-2 bg-sidebar border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all text-foreground placeholder-text-muted"
          placeholder="Search insights, documents, or models..."
        />
        <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none gap-1">
          <kbd className="hidden sm:inline-block border border-border bg-background rounded px-1.5 text-[10px] font-mono text-text-muted">⌘</kbd>
          <kbd className="hidden sm:inline-block border border-border bg-background rounded px-1.5 text-[10px] font-mono text-text-muted">K</kbd>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
        
        {/* Mobile Search Icon */}
        <button 
          onClick={handleSearch}
          className="md:hidden p-2 text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800 rounded-full transition-colors"
        >
          <Search size={18} />
        </button>

        <button 
          onClick={() => toast("System Agents view launched.")}
          className="flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-500 text-xs font-medium hover:bg-brand-500/20 transition-colors"
        >
          <Activity size={14} />
          <span className="hidden sm:inline">Agents: 4</span>
        </button>
        
        <button 
          onClick={() => {
            setDarkMode(!darkMode);
            toast.success(`Switched to ${!darkMode ? 'Dark' : 'Light'} Mode`);
          }}
          className="p-2 text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800 rounded-full transition-colors"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button 
          onClick={handleNotifications}
          className="relative p-2 text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800 rounded-full transition-colors"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
        </button>

        <div onClick={handleProfile} className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-600 border-2 border-background shadow-sm sm:ml-2 cursor-pointer flex items-center justify-center text-white font-medium text-sm">
          A
        </div>
      </div>
    </header>
  );
}
