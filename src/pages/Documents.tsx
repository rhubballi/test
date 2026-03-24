import { useState } from 'react';
import { FolderOpen, Search, Filter, FileText, Download, MoreVertical, FileArchive, CheckCircle2, Clock } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { toast } from 'sonner';

const documents = [
  { id: 1, name: "Q3 Financial Report.pdf", type: "pdf", date: "Oct 12, 2026", size: "2.4 MB", status: "indexed" },
  { id: 2, name: "Customer Interviews Raw.csv", type: "csv", date: "Oct 10, 2026", size: "14.1 MB", status: "indexed" },
  { id: 3, name: "Competitor Intel 2026.docx", type: "word", date: "Sep 28, 2026", size: "845 KB", status: "processing" },
  { id: 4, name: "GTM Strategy Deck.pptx", type: "ppt", date: "Sep 15, 2026", size: "5.2 MB", status: "indexed" },
  { id: 5, name: "Employee Handbook v2.pdf", type: "pdf", date: "Aug 02, 2026", size: "1.1 MB", status: "indexed" },
];

export default function Documents() {
  const [selectedDoc, setSelectedDoc] = useState<number | null>(1);
  const selectedDocObj = documents.find(d => d.id === selectedDoc);

  const handleSearch = (val: string) => {
    if(val.length > 3) toast(`Filtering document database for: "${val}"`);
  };

  const handleFilterClick = () => {
    toast.success("Document filters expanded.");
  };

  const handleDocClick = (id: number) => {
    setSelectedDoc(id);
    const docName = documents.find(d => d.id === id)?.name;
    toast.info(`Previewing: ${docName}`);
  };

  const handleDownload = () => {
    toast.success(`Downloading ${selectedDocObj?.name} into secure vault.`);
  };

  const handleActions = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast("Document actions menu triggered.");
  };

  return (
    <div className="h-full flex flex-col space-y-4 sm:space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between shrink-0 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <FolderOpen size={24} className="text-brand-500" />
            Knowledge Base
          </h1>
          <p className="text-[12px] sm:text-sm text-text-muted mt-1">Manage documents used by your active agents</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search documents..." 
              onChange={(e) => {
                const timer = setTimeout(() => handleSearch(e.target.value), 1000);
                return () => clearTimeout(timer);
              }}
              className="pl-9 pr-4 py-2 w-full sm:w-64 bg-sidebar border border-border rounded-lg text-sm text-foreground focus:ring-2 focus:ring-brand-500/50 outline-none shadow-sm transition-shadow"
            />
          </div>
          <button 
            onClick={handleFilterClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-sidebar border border-border hover:border-text-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-surface-200 dark:hover:bg-surface-800 transition-colors shadow-sm"
          >
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 gap-6 overflow-hidden">
        {/* Document List */}
        <div className={`w-full lg:w-2/3 bg-sidebar border border-border rounded-xl shadow-sm flex flex-col overflow-hidden transition-all ${selectedDoc ? 'hidden lg:flex' : 'flex'}`}>
          <div className="hidden sm:grid grid-cols-12 gap-4 p-4 border-b border-border text-[10px] sm:text-xs font-semibold text-text-muted uppercase tracking-wider bg-surface-100 dark:bg-surface-800/50 shrink-0">
            <div className="col-span-5">Name</div>
            <div className="col-span-2">Date Added</div>
            <div className="col-span-2">Size</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-2 lg:space-y-1 scrollbar-hide">
            {documents.map((doc) => (
              <div 
                key={doc.id}
                onClick={() => handleDocClick(doc.id)}
                className={twMerge(
                  "flex flex-wrap sm:grid sm:grid-cols-12 gap-2 sm:gap-4 p-3 rounded-lg items-center cursor-pointer transition-all text-sm group",
                  selectedDoc === doc.id ? "bg-brand-500/10 border border-brand-500/30 shadow-sm" : "hover:bg-surface-200 dark:hover:bg-surface-800 border border-transparent shadow-sm sm:shadow-none bg-background sm:bg-transparent"
                )}
              >
                <div className="w-full sm:w-auto sm:col-span-5 flex items-center gap-3 font-medium text-foreground truncate pl-1">
                  <div className={twMerge(
                    "w-8 h-8 rounded shrink-0 flex items-center justify-center",
                    selectedDoc === doc.id ? "bg-brand-500 text-white shadow-md" : "bg-surface-300 dark:bg-surface-700 text-text-muted group-hover:bg-brand-500/20 group-hover:text-brand-500 transition-colors"
                  )}>
                    <FileText size={16} />
                  </div>
                  <span className="truncate pr-4">{doc.name}</span>
                </div>
                
                <div className="w-1/3 sm:w-auto sm:col-span-2 text-text-muted text-[10px] sm:text-xs pl-11 sm:pl-0 flex items-center">
                  <span className="sm:hidden font-medium mr-1">Date:</span> {doc.date}
                </div>
                
                <div className="w-[30%] sm:w-auto sm:col-span-2 text-text-muted text-[10px] sm:text-xs font-mono flex items-center">
                  <span className="sm:hidden font-medium mr-1 font-sans">Size:</span> {doc.size}
                </div>
                
                <div className="flex-1 sm:w-auto sm:col-span-2 flex items-center">
                  {doc.status === 'indexed' ? (
                    <span className="flex items-center gap-1 sm:gap-1.5 text-[8px] sm:text-[10px] uppercase tracking-wider font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-0.5 rounded w-max border border-green-500/20">
                      <CheckCircle2 size={12} className="shrink-0" /> <span className="hidden sm:inline">Indexed</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 sm:gap-1.5 text-[8px] sm:text-[10px] uppercase tracking-wider font-bold text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded w-max border border-yellow-500/20">
                      <Clock size={12} className="animate-pulse shrink-0" /> <span className="hidden sm:inline">Processing</span>
                    </span>
                  )}
                </div>
                
                <div className="w-auto sm:col-span-1 flex justify-end absolute right-4 sm:static">
                  <button 
                    onClick={handleActions}
                    className="p-1.5 rounded text-text-muted hover:text-foreground hover:bg-surface-300 dark:hover:bg-surface-700 transition-colors bg-surface-100 sm:bg-transparent"
                  >
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Preview Panel */}
        {selectedDoc && (
          <div className="w-full lg:w-1/3 bg-sidebar border border-border lg:justify-between rounded-xl shadow-sm flex flex-col overflow-hidden h-full">
            <div className="p-3 sm:p-4 border-b border-border bg-surface-100 dark:bg-surface-800/50 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button 
                  className="lg:hidden p-1 mr-1 text-text-muted hover:text-foreground hover:bg-surface-200 dark:hover:bg-surface-700 rounded transition-colors"
                  onClick={() => setSelectedDoc(null)}
                >
                  <FolderOpen size={16} />
                </button>
                <h3 className="font-semibold text-foreground text-sm sm:text-base">Document Preview</h3>
              </div>
              <button 
                onClick={handleDownload}
                className="text-brand-500 hover:text-brand-600 hover:bg-brand-500/10 p-1.5 rounded transition-colors font-medium flex gap-2 items-center text-xs"
              >
                <span>Download</span> <Download size={14} />
              </button>
            </div>
            
            <div className="flex-1 bg-surface-50 dark:bg-surface-900 border-x border-b border-border mx-3 sm:mx-4 my-3 sm:my-4 rounded-lg overflow-y-auto p-4 sm:p-6 shadow-inner relative min-h-[300px]">
              <div className="absolute top-0 right-0 p-4 opacity-[0.03] dark:opacity-10 pointer-events-none">
                <FileArchive size={80} sm:size={100} />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="w-12 sm:w-16 h-1 sm:h-2 bg-surface-300 dark:bg-surface-700 rounded-full mb-4 sm:mb-6"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-3/4"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-full"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-5/6"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-full"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-2/3 mb-6 sm:mb-8"></div>
                
                <div className="w-12 sm:w-16 h-1 sm:h-2 bg-surface-300 dark:bg-surface-700 rounded-full mb-4 sm:mb-6 mt-6 sm:mt-8"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-full"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-4/5"></div>
                <div className="h-2 sm:h-4 bg-surface-300 dark:bg-surface-700 rounded w-full"></div>
                
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-border">
                  <h4 className="text-[10px] sm:text-xs font-bold text-foreground mb-2 uppercase tracking-wide">AI Summary: {selectedDocObj?.name}</h4>
                  <p className="text-[10px] sm:text-xs text-text-muted leading-relaxed border-l-2 border-brand-500 pl-3">
                    This document highlights the strategic importance required for next quarter. It has been vectorized and added to the <span className="text-brand-500 font-medium cursor-pointer hover:underline">ESA Knowledge Corpus</span> for agent access. {selectedDocObj?.status === 'indexed' ? 'Fully indexed and ready for Q&A.' : 'Processing in the background...'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
