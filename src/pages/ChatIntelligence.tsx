import { useState } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Search, 
  Database, 
  FileSearch, 
  Lightbulb,
  CheckCircle2,
  Loader2,
  Sparkles
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface Message {
  id: string;
  type: 'user' | 'agent';
  content: string;
  intents?: string[];
}

export default function ChatIntelligence() {
  const [messages, setMessages] = useState<Message[]>([
    {
       id: '1', 
       type: 'agent', 
       content: 'Hello, I am the Enterprise Strategy Agent. How can I assist you with your strategic planning or data analysis today?' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const suggestedPrompts = [
    "Analyze Q3 regional sales data",
    "Generate GTM strategy for new cloud product",
    "Compare competitive landscape",
  ];

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      intents: ['data_analysis', 'strategy_generation']
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
    setIsProcessing(true);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: 'I have analyzed the current dataset and activated the necessary agents to construct your strategy. The findings point towards strong market potential in EMEA.'
      }]);
      setIsProcessing(false);
    }, 2500);
  };

  return (
    <div className="flex h-full w-full gap-6">
      {/* Left Panel: Chat Interface */}
      <div className="flex-1 flex flex-col bg-sidebar border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface-100 dark:bg-surface-800/50">
          <div className="flex items-center gap-2">
            <Sparkles className="text-brand-500" size={20} />
            <h2 className="font-semibold text-foreground">Intelligence Chat</h2>
          </div>
          <p className="text-xs text-text-muted">Session ID: 89f2-21a</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={twMerge("flex gap-4 max-w-[85%]", msg.type === 'user' ? "ml-auto flex-row-reverse" : "")}>
              <div className={twMerge(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                msg.type === 'user' ? "bg-surface-300 dark:bg-surface-700 text-foreground" : "bg-brand-500 text-white shadow-md"
              )}>
                {msg.type === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className="space-y-2">
                <div className={twMerge(
                  "p-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                  msg.type === 'user' 
                    ? "bg-foreground text-background dark:bg-surface-100 dark:text-surface-950 rounded-tr-none" 
                    : "bg-surface-50 dark:bg-surface-800 border border-border rounded-tl-none text-foreground"
                )}>
                  {msg.content}
                </div>
                {msg.intents && (
                  <div className={"flex gap-2 flex-wrap " + (msg.type === 'user' ? "justify-end" : "justify-start")}>
                    {msg.intents.map((intent, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full border border-brand-500/20 bg-brand-500/10 text-brand-500 uppercase tracking-wide font-medium">
                        {intent.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white shadow-md flex items-center justify-center shrink-0 mt-1">
                <Bot size={16} />
              </div>
              <div className="p-3 bg-surface-50 dark:bg-surface-800 border border-border rounded-2xl rounded-tl-none flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce"></span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border bg-background">
          {messages.length === 1 && (
            <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide pb-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button 
                  key={idx}
                  onClick={() => setInputValue(prompt)}
                  className="whitespace-nowrap px-3 py-1.5 text-xs border border-border rounded-full hover:bg-surface-200 dark:hover:bg-surface-800 text-text-muted transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
          
          <div className="relative flex items-end gap-2 bg-sidebar border border-border rounded-xl p-2 focus-within:ring-2 ring-brand-500/50 transition-all shadow-sm">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Message Enterprise Strategy Agent..."
              className="w-full bg-transparent resize-none max-h-32 min-h-[44px] px-2 py-2 text-sm focus:outline-none text-foreground placeholder-text-muted scrollbar-hide"
              rows={1}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isProcessing}
              className="p-2 bg-brand-500 hover:bg-brand-600 disabled:bg-surface-300 disabled:dark:bg-surface-700 text-white rounded-lg transition-colors shrink-0 mb-1"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-[10px] text-center text-text-muted mt-2">
            ESA may occasionally produce inaccurate outputs. Verify important strategic data.
          </p>
        </div>
      </div>

      {/* Right Panel: Agent Activity */}
      <div className="w-80 shrink-0 flex flex-col gap-4">
        <div className="bg-sidebar border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold mb-4 text-foreground flex items-center justify-between">
            Agent Activity Console
            <span className={twMerge(
              "w-2 h-2 rounded-full",
              isProcessing ? "bg-brand-500 animate-pulse" : "bg-green-500"
            )}></span>
          </h3>

          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-brand-500 bg-background text-brand-500 shadow shrink-0">
                <Database size={12} />
              </div>
              <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded shadow-sm border border-brand-500/30 bg-brand-500/5 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-xs text-foreground">Data Analyst</h4>
                  <Loader2 size={12} className="animate-spin text-brand-500" />
                </div>
                <p className="text-[10px] text-text-muted">Querying Snowflake CRM data...</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-border bg-sidebar text-text-muted shadow shrink-0">
                <Search size={12} />
              </div>
              <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded shadow-sm border border-border bg-sidebar text-text-muted">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-xs">Search Agent</h4>
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-50">Pending</span>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-border bg-sidebar text-text-muted shadow shrink-0">
                <FileSearch size={12} />
              </div>
              <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded shadow-sm border border-border bg-sidebar text-text-muted">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-xs">Research Agent</h4>
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-50">Idle</span>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-green-500 bg-background text-green-500 shadow shrink-0">
                <CheckCircle2 size={12} />
              </div>
              <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded shadow-sm border border-green-500/20 bg-green-500/5">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-xs text-foreground">Strategy Agent</h4>
                  <span className="text-[10px] text-green-600 dark:text-green-400 font-medium tracking-wide">COMPLETED</span>
                </div>
                <p className="text-[10px] text-text-muted">GTM framework generated</p>
              </div>
            </div>

          </div>
        </div>
        
        <div className="bg-sidebar border border-brand-500/20 rounded-xl p-4 shadow-sm bg-gradient-to-br from-sidebar to-brand-500/5">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={16} className="text-brand-500" />
            <h4 className="text-xs font-semibold text-foreground">System Insight</h4>
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            "This response was generated using highly collaborative multi-agent synergy: <span className="text-brand-600 dark:text-brand-400 font-medium">Data Analyst + Strategy Agent</span>."
          </p>
        </div>
      </div>

    </div>
  );
}
