import React, { useState, useEffect } from 'react';
import { User, View } from '../types';
import { 
    SunIcon, MoonIcon, UserCircleIcon, ArrowUturnLeftIcon, 
    MegaphoneIcon, BookOpenIcon, WrenchScrewdriverIcon, FileCodeIcon, ClockIcon, CalendarDaysIcon,
    InformationCircleIcon, XMarkIcon, QuestionMarkCircleIcon
} from './icons';
import Announcements from './Announcements';
import StudyFiles from './StudyFiles';
import HelperTools from './HelperTools';
import TodoPomodoro from './TodoPomodoro';
import StudySchedule from './StudySchedule';
import Help from './Help';


interface DashboardProps {
  user: User;
  onLogout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<Omit<DashboardProps, 'currentView' | 'setView'>> = ({ user, onLogout, theme, toggleTheme }) => (
  <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 p-4 sticky top-0 z-20">
    <div className="container mx-auto flex justify-between items-center px-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
            <UserCircleIcon className="w-6 h-6 text-cyan-500" />
        </div>
        <span className="font-semibold text-slate-800 dark:text-white hidden sm:block">{user.fullName}</span>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={toggleTheme} className="p-2 w-10 h-10 flex items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition">
          {theme === 'light' ? <MoonIcon className="w-6 h-6"/> : <SunIcon className="w-6 h-6 text-yellow-400"/>}
        </button>
        <button onClick={onLogout} className="flex items-center gap-2 text-red-500 p-2 rounded-lg hover:bg-red-500/10 transition">
          <ArrowUturnLeftIcon className="w-6 h-6"/>
          <span className="hidden sm:block font-semibold">تغيير الاسم</span>
        </button>
      </div>
    </div>
  </header>
);

const DashboardCard: React.FC<{ title: string; icon: React.ReactNode; onClick: () => void; isExternal?: boolean }> = ({ title, icon, onClick, isExternal }) => (
    <div 
        onClick={onClick}
        className="group relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer text-center transition-all duration-300 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
    >
        <div className="mb-5 flex justify-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-cyan-500 transition-colors group-hover:bg-cyan-500/10">
                 {icon}
            </div>
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h3>
        {isExternal && <span className="text-xs text-gray-400 mt-1">(رابط خارجي)</span>}
    </div>
);


const MainDashboard: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
    const [showBrowserNote, setShowBrowserNote] = useState(false);

    useEffect(() => {
        const noteDismissed = localStorage.getItem('browserNoteDismissed');
        if (!noteDismissed) {
            setShowBrowserNote(true);
        }
    }, []);

    const handleDismissNote = () => {
        setShowBrowserNote(false);
        localStorage.setItem('browserNoteDismissed', 'true');
    };

    return (
        <div className="p-4 md:p-8 animate-fade-in">
             {showBrowserNote && (
                <div className="bg-cyan-500/10 dark:bg-cyan-500/20 border-l-4 border-cyan-500 text-cyan-800 dark:text-cyan-200 p-4 rounded-r-lg rounded-l-md mb-8 flex justify-between items-center animate-fade-in-up" role="alert">
                  <div className="flex items-start">
                    <InformationCircleIcon className="w-6 h-6 mr-3 ml-1 text-cyan-500 flex-shrink-0" />
                    <div>
                      <p className="font-bold">ملاحظة هامة</p>
                      <p className="text-sm">لتجنب جميع المشاكل ضع رابط التطبيق على كوكل للاندرويد او سفاري للايفون</p>
                    </div>
                  </div>
                  <button onClick={handleDismissNote} aria-label="إغلاق الملاحظة" className="p-1.5 rounded-full hover:bg-cyan-500/20 self-start">
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>
            )}
            <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white mb-2">لوحة التحكم</h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-12">مرحباً بك مجدداً! اختر الخدمة التي تريدها.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <DashboardCard title="التبليغات" icon={<MegaphoneIcon className="w-8 h-8"/>} onClick={() => setView(View.ANNOUNCEMENTS)} />
                <DashboardCard title="الملفات الدراسية" icon={<BookOpenIcon className="w-8 h-8"/>} onClick={() => setView(View.STUDY_FILES)} />
                <DashboardCard title="الجدول الدراسي" icon={<CalendarDaysIcon className="w-8 h-8"/>} onClick={() => setView(View.STUDY_SCHEDULE)} />
                <DashboardCard title="الأدوات المساعدة" icon={<WrenchScrewdriverIcon className="w-8 h-8"/>} onClick={() => setView(View.HELPER_TOOLS)} />
                <DashboardCard title="المهام والمؤقت" icon={<ClockIcon className="w-8 h-8"/>} onClick={() => setView(View.TODO_POMODORO)} />
                <DashboardCard title="التعليمات" icon={<QuestionMarkCircleIcon className="w-8 h-8"/>} onClick={() => setView(View.HELP)} />
                <DashboardCard title="صانع الـ MCQ" icon={<FileCodeIcon className="w-8 h-8"/>} onClick={() => window.open('https://smallpdf.com/question-generator', '_blank')} isExternal />
            </div>
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = (props) => {
  const { currentView, setView, user } = props;

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <MainDashboard setView={setView} />;
      case View.ANNOUNCEMENTS:
        return <Announcements user={user} onBack={() => setView(View.DASHBOARD)} />;
      case View.STUDY_FILES:
        return <StudyFiles user={user} onBack={() => setView(View.DASHBOARD)} />;
       case View.HELPER_TOOLS:
        return <HelperTools onBack={() => setView(View.DASHBOARD)} />;
       case View.TODO_POMODORO:
        return <TodoPomodoro onBack={() => setView(View.DASHBOARD)} />;
       case View.STUDY_SCHEDULE:
        return <StudySchedule user={user} onBack={() => setView(View.DASHBOARD)} />;
      case View.HELP:
        return <Help onBack={() => setView(View.DASHBOARD)} />;
      default:
        return <MainDashboard setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <Header {...props} />
      <main className="container mx-auto">
        {renderContent()}
      </main>
      <footer className="text-center py-6 text-slate-500 text-sm">
          <p>تم التصميم والتطوير بواسطة علي ميثم © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default Dashboard;