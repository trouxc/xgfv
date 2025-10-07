import React, { useState, useEffect } from 'react';
import NameEntry from './components/NameEntry';
import Dashboard from './components/Dashboard';
import Help from './components/Help';
import { User, View } from './types';
import { GraduationCapIcon } from './components/icons';

const WelcomeScreen: React.FC<{ user: User; onNext: () => void }> = ({ user, onNext }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-950 p-4 animate-fade-in">
    <div className="text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl shadow-cyan-500/10 p-12 transition-all duration-500">
      <div className="bg-cyan-500/10 p-4 rounded-full shadow-lg mb-6 inline-block">
        <GraduationCapIcon className="w-20 h-20 text-cyan-500" />
      </div>
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">أهلاً بك</h1>
      <h2 className="text-4xl font-black text-cyan-500 my-2">{user.fullName}</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8">يسعدنا انضمامك إلينا في دفعتنا</p>
      <button
        onClick={onNext}
        className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3 px-12 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300"
      >
        التالي
      </button>
    </div>
  </div>
);

const ADMIN_FULL_NAMES = ['علي ميثم20', 'منار علي28', 'عباس خالد239'];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>(View.DASHBOARD);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        return 'dark';
    }
    return 'light';
  });
  const [showWelcome, setShowWelcome] = useState(false);
  const [showInitialHelp, setShowInitialHelp] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);
  
  useEffect(() => {
    try {
        const savedUser = localStorage.getItem('دفعتنا_user');
        if (savedUser) {
            const parsedUser: User = JSON.parse(savedUser);
            setUser(parsedUser);
        }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('دفعتنا_user');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };
  
  const handleNameSubmit = (fullName: string) => {
    const newUser: User = {
        fullName,
        isAdmin: ADMIN_FULL_NAMES.includes(fullName.trim()),
    };
    localStorage.setItem('دفعتنا_user', JSON.stringify(newUser));
    setUser(newUser);
    setShowWelcome(true);
    setShowInitialHelp(false);
  };

  const handleResetUser = () => {
    localStorage.removeItem('دفعتنا_user');
    setUser(null);
    setView(View.DASHBOARD);
    setShowWelcome(false);
    setShowInitialHelp(false);
  };
  
  const handleWelcomeNext = () => {
      setShowWelcome(false);
      setShowInitialHelp(true);
  };

  const handleHelpNext = () => {
      setShowInitialHelp(false);
      setView(View.DASHBOARD);
  };

  const renderAppContent = () => {
    if (!user) {
      return <NameEntry onNameSubmit={handleNameSubmit} />;
    }
    
    if (showWelcome) {
        return <WelcomeScreen user={user} onNext={handleWelcomeNext} />;
    }

    if (showInitialHelp) {
        return (
            <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
                <Help onBack={handleHelpNext} isInitialSetup={true} />
            </div>
        );
    }

    return (
        <Dashboard 
          user={user} 
          onLogout={handleResetUser}
          theme={theme} 
          toggleTheme={toggleTheme}
          currentView={view}
          setView={setView}
        />
    );
  };

  return <div className="App">{renderAppContent()}</div>;
};

export default App;