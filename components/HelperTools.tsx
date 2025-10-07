import React from 'react';
import { ArrowUturnLeftIcon, WrenchScrewdriverIcon, PdfIcon, SparklesIcon } from './icons';
import type { Tool } from '../types';

interface HelperToolsProps {
  onBack: () => void;
}

const TOOLS: Tool[] = [
  { id: 1, name: 'صورة إلى PDF', url: 'https://www.ilovepdf.com/ar/jpg_to_pdf', icon: <PdfIcon className="w-12 h-12 text-red-500" /> },
  { id: 2, name: 'Word إلى PDF', url: 'https://www.ilovepdf.com/ar/word_to_pdf', icon: <PdfIcon className="w-12 h-12 text-blue-600" /> },
  { id: 3, name: 'Excel إلى PDF', url: 'https://www.ilovepdf.com/ar/excel_to_pdf', icon: <PdfIcon className="w-12 h-12 text-green-600" /> },
  { id: 4, name: 'PowerPoint إلى PDF', url: 'https://www.ilovepdf.com/ar/powerpoint_to_pdf', icon: <PdfIcon className="w-12 h-12 text-orange-500" /> },
  { id: 5, name: 'أداة الذكاء الاصطناعي', url: 'https://chatgpt.com/', icon: <SparklesIcon className="w-12 h-12 text-purple-500" /> },
];

const ToolCard: React.FC<{ tool: Tool }> = ({ tool }) => (
  <a 
    href={tool.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group block bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer transition-all duration-300 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
  >
    <div className="flex flex-col items-center text-center">
      <div className="transition-transform duration-300 group-hover:scale-110">{tool.icon}</div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-4">{tool.name}</h3>
    </div>
  </a>
);

const HelperTools: React.FC<HelperToolsProps> = ({ onBack }) => {
  return (
    <div className="p-4 md:p-8 animate-fade-in pb-24">
      <div className="flex items-center gap-4 mb-8">
        <WrenchScrewdriverIcon className="w-10 h-10 text-cyan-500" />
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">الأدوات المساعدة</h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {TOOLS.map(tool => <ToolCard key={tool.id} tool={tool} />)}
      </div>
      
      <button
          onClick={onBack}
          aria-label="رجوع"
          className="fixed bottom-6 left-6 z-20 bg-cyan-500 hover:bg-cyan-600 text-slate-950 w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:shadow-xl transform hover:scale-110 active:scale-100 transition-all duration-300"
      >
          <ArrowUturnLeftIcon className="w-8 h-8" />
      </button>
    </div>
  );
};

export default HelperTools;