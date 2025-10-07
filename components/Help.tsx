import React, { useState } from 'react';
import { 
    ArrowUturnLeftIcon, 
    QuestionMarkCircleIcon, 
    ChevronDownIcon,
    MegaphoneIcon, 
    BookOpenIcon, 
    CalendarDaysIcon, 
    WrenchScrewdriverIcon, 
    ClockIcon,
    UserCircleIcon,
    GraduationCapIcon
} from './icons';

interface HelpProps {
  onBack: () => void;
  isInitialSetup?: boolean;
}

const HELP_TOPICS = [
    {
        title: "لوحة التحكم",
        icon: <GraduationCapIcon className="w-6 h-6" />,
        content: "هي واجهتك الرئيسية. من هنا يمكنك الوصول السريع إلى جميع أقسام التطبيق مثل التبليغات، الملفات، الجدول، والأدوات. يمكنك أيضاً تغيير المظهر بين الفاتح والداكن، وتغيير اسمك."
    },
    {
        title: "التبليغات",
        icon: <MegaphoneIcon className="w-6 h-6" />,
        content: "هنا ستجد جميع الإعلانات المهمة من مسؤولي الدفعة. إذا كنت مسؤولاً، يمكنك إضافة، تعديل، أو حذف التبليغات."
    },
    {
        title: "الملفات الدراسية",
        icon: <BookOpenIcon className="w-6 h-6" />,
        content: "يحتوي هذا القسم على جميع المحاضرات والمواد الدراسية، مقسمة إلى مواد وزارية وغير وزارية لسهولة الوصول."
    },
    {
        title: "الجدول الدراسي",
        icon: <CalendarDaysIcon className="w-6 h-6" />,
        content: "أولاً، اختر مجموعتك الدراسية. بعدها، سيتم عرض جدولك الأسبوعي. يمكنك التبديل بين الأسبوع الفردي (A) والزوجي (B). إذا كنت مسؤولاً، يمكنك تعديل أي خانة في الجدول. يمكنك أيضاً تنزيل الجدول كملف PDF."
    },
    {
        title: "الأدوات المساعدة",
        icon: <WrenchScrewdriverIcon className="w-6 h-6" />,
        content: "مجموعة من الروابط الخارجية المفيدة التي تساعدك في دراستك، مثل تحويل الصور والمستندات إلى PDF وأدوات الذكاء الاصطناعي."
    },
    {
        title: "المهام والمؤقت",
        icon: <ClockIcon className="w-6 h-6" />,
        content: "نظم وقتك بفعالية. أضف مهامك اليومية في قائمة المهام، واستخدم مؤقت البومودورو (تقنية الطماطم) للتركيز أثناء الدراسة وأخذ فترات راحة منتظمة."
    },
    {
        title: "صلاحيات المدير",
        icon: <UserCircleIcon className="w-6 h-6" />,
        content: "إذا كان اسمك مسجلاً كمسؤول، ستحصل على صلاحيات إضافية مثل نشر وتعديل التبليغات، وتعديل الجدول الدراسي لجميع المجموعات."
    }
];

const AccordionItem: React.FC<{
    topic: typeof HELP_TOPICS[0],
    isOpen: boolean,
    onClick: () => void,
}> = ({ topic, isOpen, onClick }) => (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-300 bg-white dark:bg-slate-900">
        <button
            onClick={onClick}
            className="w-full flex justify-between items-center p-4 text-right hover:bg-slate-50 dark:hover:bg-slate-800/50"
            aria-expanded={isOpen}
        >
            <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-cyan-500">
                   {React.cloneElement(topic.icon, { className: "w-6 h-6" })}
                </div>
                <span className="font-bold text-lg text-slate-800 dark:text-white">{topic.title}</span>
            </div>
            <ChevronDownIcon className={`w-6 h-6 text-slate-500 dark:text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <div
            className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
            <div className="overflow-hidden">
                <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{topic.content}</p>
                </div>
            </div>
        </div>
    </div>
);

const Help: React.FC<HelpProps> = ({ onBack, isInitialSetup = false }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="p-4 md:p-8 animate-fade-in pb-40">
            <div className="flex items-center gap-4 mb-6">
                 <QuestionMarkCircleIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">مركز المساعدة</h1>
            </div>

            <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 max-w-3xl">
                أهلاً بك! هنا يمكنك العثور على شروحات مفصلة لجميع ميزات التطبيق لمساعدتك على تحقيق أقصى استفادة.
            </p>

            <div className="space-y-4">
                 {HELP_TOPICS.map((topic, index) => (
                     <AccordionItem
                        key={index}
                        topic={topic}
                        isOpen={openIndex === index}
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                     />
                 ))}
            </div>

            {isInitialSetup ? (
                <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white dark:from-slate-950 dark:via-slate-950 to-transparent z-10">
                    <button
                        onClick={onBack}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-4 px-12 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300"
                    >
                        فهمت، لنبدأ!
                    </button>
                </div>
            ) : (
                <button
                    onClick={onBack}
                    aria-label="رجوع"
                    className="fixed bottom-6 left-6 z-20 bg-cyan-500 hover:bg-cyan-600 text-slate-950 w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:shadow-xl transform hover:scale-110 active:scale-100 transition-all duration-300"
                >
                    <ArrowUturnLeftIcon className="w-8 h-8" />
                </button>
            )}
        </div>
    );
};

export default Help;
