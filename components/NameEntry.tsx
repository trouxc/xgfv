import React, { useState, useEffect } from 'react';
import { GraduationCapIcon, IdentificationIcon, InformationCircleIcon, XMarkIcon } from './icons';

interface NameEntryProps {
  onNameSubmit: (name: string) => void;
}

const GridBackground: React.FC = () => (
  <div className="absolute inset-0 z-0 opacity-20">
    <div
      className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] animate-grid-pan"
    ></div>
     <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
  </div>
);

const NameEntry: React.FC<NameEntryProps> = ({ onNameSubmit }) => {
  const [fullName, setFullName] = useState('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim()) {
      onNameSubmit(fullName.trim());
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 text-gray-300 p-4 font-sans overflow-hidden relative">
      <GridBackground />
      <div className="w-full max-w-md z-10 animate-fade-in-up">
        {showBrowserNote && (
            <div className="bg-slate-800/80 backdrop-blur-sm border border-cyan-500/20 text-cyan-200 p-4 rounded-xl mb-6 flex justify-between items-start animate-fade-in" role="alert">
                <div className="flex items-start">
                    <InformationCircleIcon className="w-6 h-6 mr-3 ml-1 text-cyan-400 flex-shrink-0" />
                    <div>
                        <p className="font-bold">ملاحظة هامة</p>
                        <p className="text-sm text-slate-300">لتجنب جميع المشاكل ضع رابط التطبيق على كوكل للاندرويد او سفاري للايفون</p>
                    </div>
                </div>
                <button onClick={handleDismissNote} aria-label="إغلاق الملاحظة" className="p-1.5 rounded-full hover:bg-cyan-500/20 self-start">
                    <XMarkIcon className="w-5 h-5" />
                </button>
            </div>
        )}
        <div className="bg-slate-900/80 backdrop-blur-sm border border-cyan-400/10 rounded-2xl shadow-2xl shadow-cyan-500/10 p-8">
          <div className="flex flex-col items-center mb-8">
             <div className="p-4 bg-slate-800 border border-slate-700 rounded-full mb-4">
                <GraduationCapIcon className="w-16 h-16 text-cyan-400" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-wider">دفعتنا</h1>
            <p className="text-gray-400 mt-2">الرجاء إدخال اسمك الثلاثي للمتابعة</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
               <IdentificationIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition text-right"
                placeholder="الاسم الثلاثي"
                required
                autoFocus
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-300/50"
            >
              الدخول للتطبيق
            </button>
          </form>
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>حقوق الطبع والنشر © {new Date().getFullYear()} علي ميثم</p>
        </footer>
      </div>
    </div>
  );
};

export default NameEntry;