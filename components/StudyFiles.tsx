import React, { useState } from 'react';
import { User, Lecture } from '../types';
import { ArrowUturnLeftIcon, BookOpenIcon, FolderIcon, DocumentTextIcon, TrashIcon } from './icons';
import { INTENSIVE_CARE_LECTURES } from '../constants';

interface StudyFilesProps {
  user: User;
  onBack: () => void;
}

const ActionCard: React.FC<{ children: React.ReactNode, onClick?: () => void }> = ({ children, onClick }) => (
    <div 
      onClick={onClick} 
      className="group relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer text-center transition-all duration-300 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
    >
      {children}
    </div>
);

const BackButton: React.FC<{ onClick: () => void, text: string }> = ({ onClick, text }) => (
    <button onClick={onClick} className="flex self-start items-center gap-2 mb-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-full hover:border-cyan-500/50 hover:-translate-y-0.5 transition-transform duration-300 font-semibold text-slate-700 dark:text-slate-200">
        <ArrowUturnLeftIcon className="w-5 h-5"/>
        <span>{text}</span>
    </button>
);

const ANESTHESIA_PRINCIPLES_LECTURES: Lecture[] = [
  { id: 1, title: 'المحاضرة الاولى اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:d8470347-b443-488f-b556-d36666a8c4fb' },
  { id: 2, title: 'المحاضرة الثانية اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:3c2b9860-a9bf-48f6-8bf7-f3b3c16b2abd' },
  { id: 3, title: 'المحاضرة الثالثة اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:4dc5c2b8-33cc-4c31-8daa-cb68ca3cc0ad' },
  { id: 4, title: 'المحاضرة الرابعة اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:01819b8b-9862-4fbf-99b7-486bd7b92e6c' },
  { id: 5, title: 'المحاضرة الخامسة اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:bc59c2ab-05e9-45a4-96e5-ef3913d30ab0' },
  { id: 6, title: 'المحاضرة السادسة اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:b9ed1e2b-3dd5-422c-b805-2c26407decb0' },
  { id: 7, title: 'المحاضرة السابعة اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:18954b9d-1483-4499-bd03-7d636071da4c' },
];

const MinisterialSubjects: React.FC<{ onBack: () => void, user: User }> = ({ onBack, user }) => {
    const [view, setView] = useState<'main' | 'intensive' | 'anesthesia'>('main');

    const [lectures, setLectures] = useState(INTENSIVE_CARE_LECTURES);
    const [anesthesiaLectures, setAnesthesiaLectures] = useState(ANESTHESIA_PRINCIPLES_LECTURES);


    const deleteLecture = (id: number) => {
        setLectures(lectures.filter(l => l.id !== id));
    };

    const deleteAnesthesiaLecture = (id: number) => {
        setAnesthesiaLectures(anesthesiaLectures.filter(l => l.id !== id));
    };


    if (view === 'intensive') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات العناية المركزة</h2>
                <div className="space-y-3">
                    {lectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    if (view === 'anesthesia') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات أسس التخدير</h2>
                <div className="space-y-3">
                    {anesthesiaLectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteAnesthesiaLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    return (
        <div className="animate-fade-in p-4 md:p-8">
            <BackButton onClick={onBack} text="رجوع للقائمة الرئيسية" />
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">المواد الوزارية</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ActionCard onClick={() => setView('intensive')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">العناية المركزة</h3>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">{lectures.length} محاضرات</p>
                    </div>
                </ActionCard>
                <ActionCard onClick={() => setView('anesthesia')}>
                     <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">أسس التخدير</h3>
                         <p className="text-slate-500 dark:text-slate-400 mt-1">{anesthesiaLectures.length} محاضرات</p>
                    </div>
                </ActionCard>
            </div>
        </div>
    );
};

const SURGERY_LECTURES: Lecture[] = [
  { id: 1, title: 'الجراحة - المحاضرة الأولى', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:386b3c0f-5e4d-4df6-b9b8-dcc2647c8e22' },
  { id: 2, title: 'الجراحة - المحاضرة الثانية', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:d8470347-b443-488f-b556-d36666a8c4fb' },
  { id: 3, title: 'الجراحة - المحاضرة الثالثة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:13ecbf7c-12ea-471d-8396-98602392094c' },
  { id: 4, title: 'الجراحة - المحاضرة الرابعة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:6e816a34-fac3-4f3c-a1be-faa95ff5d6bc' },
  { id: 5, title: 'الجراحة - المحاضرة الخامسة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:00506a7a-69d1-4c88-a5ce-dcae4f18c931' },
  { id: 6, title: 'الجراحة - المحاضرة السادسة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:3a6ede78-5d4a-4d16-bec5-9e1e0b9d0a81' },
  { id: 7, title: 'الجراحة - المحاضرة السابعة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:6be3a25f-87d3-48b2-af32-6709820ee332' },
  { id: 8, title: 'الجراحة - المحاضرة الثامنة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:c87c8e57-b0a3-4749-b3e6-23887dae44a5' },
  { id: 9, title: 'الجراحة - المحاضرة التاسعة الاخيرة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:54da1993-ba2b-40ff-aa65-bc0f2c8c600c' },
];

const INTERNAL_MEDICINE_LECTURES: Lecture[] = [
  { id: 1, title: 'باطنية المحاضرة الأولى مترجمة', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:6ad34f0e-b526-4e59-a768-9e17868e9a17' },
];

const NonMinisterialSubjects: React.FC<{ onBack: () => void, user: User }> = ({ onBack, user }) => {
    const [view, setView] = useState<'main' | 'surgery' | 'internal_medicine'>('main');
    const [surgeryLectures, setSurgeryLectures] = useState(SURGERY_LECTURES);
    const [internalMedicineLectures, setInternalMedicineLectures] = useState(INTERNAL_MEDICINE_LECTURES);

    const deleteSurgeryLecture = (id: number) => {
        setSurgeryLectures(surgeryLectures.filter(l => l.id !== id));
    };

    const deleteInternalMedicineLecture = (id: number) => {
        setInternalMedicineLectures(internalMedicineLectures.filter(l => l.id !== id));
    };

    if (view === 'surgery') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد غير الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات الجراحة</h2>
                <div className="space-y-3">
                    {surgeryLectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteSurgeryLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (view === 'internal_medicine') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد غير الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات الباطنية</h2>
                <div className="space-y-3">
                    {internalMedicineLectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteInternalMedicineLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    const subjects = [
        { name: 'ارشاد نفسي', lectures: [] },
        { name: 'الجراحة', lectures: surgeryLectures, view: 'surgery' as const },
        { name: 'أجهزة تخدير', lectures: [] },
        { name: 'الباطنية', lectures: internalMedicineLectures, view: 'internal_medicine' as const },
    ];

    return (
        <div className="animate-fade-in p-4 md:p-8">
            <BackButton onClick={onBack} text="رجوع للقائمة الرئيسية" />
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">المواد غير الوزارية</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {subjects.map(subject => (
                    <ActionCard key={subject.name} onClick={subject.view ? () => setView(subject.view) : undefined}>
                        <div className="flex flex-col items-center text-center">
                            <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{subject.name}</h3>
                            <p className="text-slate-500 dark:text-slate-400 mt-1">
                                {subject.lectures.length > 0 ? `${subject.lectures.length} محاضرات` : 'فارغ حالياً'}
                            </p>
                        </div>
                    </ActionCard>
                ))}
            </div>
        </div>
    );
};

const PRACTICAL_INTENSIVE_CARE_LECTURES: Lecture[] = [
  { id: 1, title: 'عناية مركزة عملي - المحاضرة الأولى', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:51b95374-889d-4dc8-9245-7889dbb28099' },
  { id: 2, title: 'عناية مركزة عملي - المحاضرة الثانية', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:e01e7e83-aa7e-48f0-9923-a84d410a2a36' },
];

const PracticalFiles: React.FC<{ onBack: () => void, user: User }> = ({ onBack, user }) => {
    const [view, setView] = useState<'main' | 'practical_intensive' | 'anesthesia_devices'>('main');
    const [lectures, setLectures] = useState(PRACTICAL_INTENSIVE_CARE_LECTURES);

    const deleteLecture = (id: number) => {
        setLectures(lectures.filter(l => l.id !== id));
    };

    if (view === 'practical_intensive') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للملفات العملية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات عناية مركزة عملي</h2>
                <div className="space-y-3">
                    {lectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    if (view === 'anesthesia_devices') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للملفات العملية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">أجهزة التخدير</h2>
                <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/20 rounded-xl">
                    <p className="text-slate-500 dark:text-slate-400">فارغ حالياً.</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="animate-fade-in p-4 md:p-8">
            <BackButton onClick={onBack} text="رجوع للقائمة الرئيسية" />
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">ملفات العملي</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ActionCard onClick={() => setView('practical_intensive')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">عناية مركزة عملي</h3>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">{lectures.length} محاضرات</p>
                    </div>
                </ActionCard>
                <ActionCard onClick={() => setView('anesthesia_devices')}>
                     <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">أجهزة التخدير</h3>
                         <p className="text-slate-500 dark:text-slate-400 mt-1">فارغ حالياً</p>
                    </div>
                </ActionCard>
            </div>
        </div>
    );
};


const StudyFiles: React.FC<StudyFilesProps> = ({ user, onBack }) => {
    const [view, setView] = useState<'main' | 'ministerial' | 'non-ministerial' | 'practical'>('main');

    if (view === 'ministerial') {
        return <MinisterialSubjects onBack={() => setView('main')} user={user} />;
    }
    if (view === 'non-ministerial') {
        return <NonMinisterialSubjects onBack={() => setView('main')} user={user} />;
    }
    if (view === 'practical') {
        return <PracticalFiles onBack={() => setView('main')} user={user} />;
    }
    
    return (
        <div className="p-4 md:p-8 animate-fade-in pb-24">
            <div className="flex items-center gap-4 mb-8">
                 <BookOpenIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">الملفات الدراسية</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ActionCard onClick={() => setView('ministerial')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-20 h-20 text-cyan-500 mb-4"/>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">المواد الوزارية</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">المواد الأساسية والمهمة</p>
                    </div>
                </ActionCard>
                <ActionCard onClick={() => setView('non-ministerial')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-20 h-20 text-cyan-500 mb-4"/>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">المواد غير الوزارية</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">المواد المكملة للخطة الدراسية</p>
                    </div>
                </ActionCard>
                 <ActionCard onClick={() => setView('practical')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-20 h-20 text-cyan-500 mb-4"/>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">ملفات العملي</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">ملفات ومحاضرات جانبية مفيدة</p>
                    </div>
                </ActionCard>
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

export default StudyFiles;