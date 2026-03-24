import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import MainLayout from './layout/MainLayout';
import ChatIntelligence from './pages/ChatIntelligence';
import Dashboard from './pages/Dashboard';
import DataAnalytics from './pages/DataAnalytics';
import Research from './pages/Research';
import Strategy from './pages/Strategy';
import Documents from './pages/Documents';

function App() {
  const [activePage, setActivePage] = useState('chat');
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handlePageChange = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'chat':
        return <ChatIntelligence />;
      case 'analytics':
        return <DataAnalytics />;
      case 'research':
        return <Research />;
      case 'strategy':
        return <Strategy />;
      case 'documents':
        return <Documents />;
      default:
        return <ChatIntelligence />;
    }
  };

  return (
    <>
      <Toaster 
        theme={darkMode ? 'dark' : 'light'} 
        position="top-right" 
        expand={true}
        richColors
      />
      <MainLayout 
        activePage={activePage} 
        setActivePage={handlePageChange}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      >
        {renderPage()}
      </MainLayout>
    </>
  );
}

export default App;
