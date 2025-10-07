import React, { useState } from 'react';
import { User, Announcement } from '../types';
import { ArrowUturnLeftIcon, MegaphoneIcon, PencilIcon, TrashIcon, PlusCircleIcon } from './icons';

interface AnnouncementsProps {
  user: User;
  onBack: () => void;
}

const initialAnnouncements: Announcement[] = [
    { id: 1, author: 'علي ميثم', content: 'مرحباً بالجميع في تطبيق دفعتنا! هذا هو أول تبليغ تجريبي للنظام.', timestamp: new Date().toLocaleString('ar-EG') }
];

const Announcements: React.FC<AnnouncementsProps> = ({ user, onBack }) => {
    const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
    const [newContent, setNewContent] = useState('');

    const handleAdd = () => {
        if(newContent.trim() === '') return;
        const newAnnouncement: Announcement = {
            id: Date.now(),
            author: user.fullName,
            content: newContent,
            timestamp: new Date().toLocaleString('ar-EG'),
        };
        setAnnouncements([newAnnouncement, ...announcements]);
        setNewContent('');
    }

    const handleDelete = (id: number) => {
        setAnnouncements(announcements.filter(a => a.id !== id));
    }
    
    const handleEdit = (id: number) => {
        const newText = prompt("ادخل النص الجديد للتبليغ:");
        if (newText) {
            setAnnouncements(announcements.map(a => a.id === id ? { ...a, content: newText } : a));
        }
    }

    return (
        <div className="p-4 md:p-8 animate-fade-in pb-24">
            <div className="flex items-center gap-4 mb-8">
                 <MegaphoneIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">التبليغات</h1>
            </div>
            
            {user.isAdmin && (
                 <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-xl mb-8">
                    <h2 className="text-xl font-semibold mb-4 text-slate-700 dark:text-slate-200">إضافة تبليغ جديد</h2>
                    <textarea 
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                        placeholder="اكتب تبليغك هنا..."
                        className="w-full p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-0 transition"
                        rows={4}
                    ></textarea>
                    <button onClick={handleAdd} className="mt-4 flex items-center justify-center gap-2 w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2.5 px-4 rounded-lg shadow-lg shadow-cyan-500/20 transition transform hover:-translate-y-0.5">
                        <PlusCircleIcon className="w-6 h-6"/>
                        <span>نشر التبليغ</span>
                    </button>
                </div>
            )}

            <div className="space-y-6">
                {announcements.map(announcement => (
                    <div key={announcement.id} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 transition duration-300">
                        <p className="text-slate-800 dark:text-slate-100 text-lg mb-4 whitespace-pre-wrap">{announcement.content}</p>
                        <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
                            <div className="text-sm text-slate-500 dark:text-slate-400">
                                <p><span className="font-bold">{announcement.author}</span></p>
                                <p>{announcement.timestamp}</p>
                            </div>
                            {user.isAdmin && (
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(announcement.id)} className="p-2 text-yellow-500 hover:bg-yellow-500/10 rounded-full transition">
                                        <PencilIcon className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => handleDelete(announcement.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition">
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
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

export default Announcements;