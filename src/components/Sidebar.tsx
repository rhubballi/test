import { 
  LayoutDashboard, 
  MessageSquare, 
  BarChart2, 
  FileSearch, 
  Lightbulb, 
  FolderOpen, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Hexagon,
  X
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { toast } from 'sonner';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  activePage: string;
  setActivePage: (page: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (val: boolean) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'chat', label: 'Chat Intelligence', icon: MessageSquare },
  { id: 'analytics', label: 'Data Analytics', icon: BarChart2 },
  { id: 'research', label: 'Research Insights', icon: FileSearch },
  { id: 'strategy', label: 'Strategy Outputs', icon: Lightbulb },
  { id: 'documents', label: 'Documents', icon: FolderOpen },
];

export default function Sidebar({ collapsed, setCollapsed, activePage, setActivePage, setIsMobileMenuOpen }: SidebarProps) {
  
  const handleSettingsClick = () => {
    toast.info("Settings modal opening sequence triggered.");
  };

  return (
    <aside 
      className={twMerge(
        "relative flex flex-col h-full bg-sidebar border-r border-border transition-all duration-300 ease-in-out shrink-0 z-50",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-border transition-all w-full overflow-hidden">
        <div className="flex items-center text-brand-500">
          <Hexagon className="shrink-0" size={28} />
          {!collapsed && (
            <span className="ml-3 font-semibold text-lg whitespace-nowrap tracking-wide bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
              ESA Platform
            </span>
          )}
        </div>
        
        {/* Mobile Close Button */}
        <button 
          className="lg:hidden text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-800 p-1 rounded-md"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={20} />
        </button>
      </div>
      
      {/* Desktop Collapse Toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex absolute -right-3 top-20 bg-background border border-border text-text-muted hover:text-foreground rounded-full p-1 z-10 transition-colors shadow-sm"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActivePage(item.id);
            }}
            className={twMerge(
              "flex items-center w-full px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
              activePage === item.id 
                ? "bg-brand-500/10 text-brand-500" 
                : "text-text-muted hover:bg-surface-200 dark:hover:bg-surface-800 hover:text-foreground"
            )}
            title={collapsed ? item.label : undefined}
          >
            <item.icon 
              size={20} 
              className={twMerge(
                "shrink-0 transition-colors group-hover:scale-110 duration-200", 
                activePage === item.id ? "text-brand-500" : "text-text-muted group-hover:text-foreground"
              )} 
            />
            {!collapsed && <span className="ml-3 whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-border w-full pb-6">
        <button
          onClick={handleSettingsClick}
          className={twMerge(
            "flex items-center w-full px-3 py-2.5 rounded-lg transition-all text-sm font-medium",
            "text-text-muted hover:bg-surface-200 dark:hover:bg-surface-800 hover:text-foreground"
          )}
          title={collapsed ? "Settings" : undefined}
        >
          <Settings size={20} className="shrink-0" />
          {!collapsed && <span className="ml-3 whitespace-nowrap">Settings</span>}
        </button>
      </div>
    </aside>
  );
}
