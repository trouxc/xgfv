import React, { useState, useEffect, useMemo, useRef } from 'react';
import { User, FullSchedule, ScheduleEntry } from '../types';
import { TIME_SLOTS, GROUPS, INITIAL_SCHEDULE_DATA } from './scheduleData';
import { CalendarDaysIcon, ArrowUturnLeftIcon, PencilIcon, PlusIcon, ArrowDownTrayIcon } from './icons';

interface StudyScheduleProps {
  user: User;
  onBack: () => void;
}

declare global {
    interface Window {
        jspdf: any;
        html2canvas: any;
    }
}

const GroupSelector: React.FC<{ onSelect: (group: string) => void }> = ({ onSelect }) => {
  const [group, setGroup] = useState('A');

  const handleSelect = () => {
    onSelect(group);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 animate-fade-in-up">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl shadow-cyan-500/10">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 text-center">اختر مجموعتك الدراسية</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 text-center">
          اختر حرف المجموعة لعرض جدولها النظري والعملي.
        </p>
        <div className="flex justify-center items-center gap-4 mb-8">
          <select value={group} onChange={(e) => setGroup(e.target.value)} className="p-3 w-full rounded-lg bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-0 transition">
            {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <button onClick={handleSelect} className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300">
          عرض الجدول
        </button>
      </div>
    </div>
  );
};

const EditModal: React.FC<{ isOpen: boolean, onClose: () => void, onSave: (entry: ScheduleEntry) => void, onDelete: () => void, currentEntry: ScheduleEntry | null }> = ({ isOpen, onClose, onSave, onDelete, currentEntry }) => {
    const [subject, setSubject] = useState('');
    const [location, setLocation] = useState('');
    
    useEffect(() => {
        setSubject(currentEntry?.subject || '');
        setLocation(currentEntry?.location || '');
    }, [currentEntry]);

    if (!isOpen) return null;

    const handleSave = () => {
        if(subject.trim()) {
            onSave({ subject: subject.trim(), location: location.trim() });
        } else {
            // If the subject is cleared, treat it as a delete
            onDelete();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in" onClick={onClose}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 w-full max-w-md m-4" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">تعديل خانة الجدول</h3>
                <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="اسم المادة (اتركه فارغاً للحذف)"
                    className="w-full p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-0 transition"
                    autoFocus
                />
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="القاعة والبناية (اختياري)"
                    className="w-full p-3 mt-4 rounded-lg bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-0 transition"
                />
                <div className="flex gap-4 mt-6">
                    <button onClick={handleSave} className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2.5 px-4 rounded-lg transition">حفظ</button>
                    {currentEntry?.subject && <button onClick={onDelete} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-4 rounded-lg transition">حذف</button>}
                    <button onClick={onClose} className="flex-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold py-2.5 px-4 rounded-lg transition">إلغاء</button>
                </div>
            </div>
        </div>
    );
};

const SchedulePDFLayout: React.FC<{
    scheduleData: FullSchedule,
    selectedGroup: string,
    week: 'A' | 'B',
    pdfRef: React.Ref<HTMLDivElement>,
    practicalDay: string | null;
}> = ({ scheduleData, selectedGroup, week, pdfRef, practicalDay }) => {
    const theoreticalSchedule = scheduleData[selectedGroup]?.[week] || {};
    const practicalSchedule1 = scheduleData[selectedGroup + '1']?.[week] || {};
    const practicalSchedule2 = scheduleData[selectedGroup + '2']?.[week] || {};

    const allDaysSet = new Set([
        ...Object.keys(theoreticalSchedule),
        ...Object.keys(practicalSchedule1),
        ...Object.keys(practicalSchedule2)
    ]);
    const dayOrder = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    const allDays = Array.from(allDaysSet).sort((a, b) => dayOrder.indexOf(a) - dayOrder.indexOf(b));

    if (allDays.length === 0) {
        return (
             <div ref={pdfRef} className="bg-white dark:bg-slate-950 p-8 font-sans" style={{ width: '800px' }}>
                 <h1 className="text-3xl font-bold text-center mb-2 text-slate-800 dark:text-slate-100">
                    الجدول الدراسي - مجموعة {selectedGroup}
                </h1>
                <h2 className="text-xl text-center mb-8 text-cyan-500">
                    الأسبوع {week === 'A' ? 'الفردي' : 'الزوجي'}
                </h2>
                <p className="text-center text-slate-500 dark:text-slate-400 py-16">لا يوجد جدول متاح لهذا الأسبوع.</p>
             </div>
        )
    }

    return (
        <div ref={pdfRef} className="bg-white dark:bg-slate-950 p-8 font-sans" style={{ width: '800px' }}>
             <h1 className="text-3xl font-bold text-center mb-2 text-slate-800 dark:text-slate-100">
                الجدول الدراسي - مجموعة {selectedGroup}
            </h1>
            <h2 className="text-xl text-center mb-8 text-cyan-500">
                الأسبوع {week === 'A' ? 'الفردي' : 'الزوجي'}
            </h2>
            <table className="w-full border-collapse text-center">
                <thead>
                    <tr className="bg-slate-100 dark:bg-slate-900">
                        <th className="p-3 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">الوقت</th>
                        {allDays.map(day => (
                            <th key={day} className="p-3 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                                {day}
                                {day === practicalDay && <span className="block font-normal text-xs text-slate-500">({selectedGroup}1 / {selectedGroup}2)</span>}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {TIME_SLOTS.map(time => (
                        <tr key={time}>
                            <td className="p-3 font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">{time}</td>
                            {allDays.map(day => {
                                const theoreticalEntry = theoreticalSchedule[day]?.[time];
                                const practicalEntry1 = practicalSchedule1[day]?.[time];
                                const practicalEntry2 = practicalSchedule2[day]?.[time];

                                return (
                                    <td key={`${day}-${time}`} className="p-3 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 align-top min-w-[100px]">
                                        {theoreticalEntry ? (
                                            <div>
                                                <p className="font-bold">{theoreticalEntry.subject}</p>
                                                {theoreticalEntry.location && <p className="text-sm text-slate-500 dark:text-slate-400">{theoreticalEntry.location}</p>}
                                            </div>
                                        ) : practicalEntry1 || practicalEntry2 ? (
                                            <div className="space-y-2">
                                                {practicalEntry1 && (
                                                    <div className="p-2 bg-cyan-500/10 rounded">
                                                        <p className="font-bold text-sm text-cyan-700 dark:text-cyan-400">{selectedGroup}1: {practicalEntry1.subject}</p>
                                                        {practicalEntry1.location && <p className="text-xs text-slate-500 dark:text-slate-400">{practicalEntry1.location}</p>}
                                                    </div>
                                                )}
                                                {practicalEntry2 && (
                                                    <div className="p-2 bg-purple-500/10 rounded">
                                                        <p className="font-bold text-sm text-purple-700 dark:text-purple-400">{selectedGroup}2: {practicalEntry2.subject}</p>
                                                        {practicalEntry2.location && <p className="text-xs text-slate-500 dark:text-slate-400">{practicalEntry2.location}</p>}
                                                    </div>
                                                )}
                                            </div>
                                        ) : <span className="text-slate-400">-</span>}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
             <p className="text-center text-xs text-slate-400 mt-4">
                علي ميثم @troyxc
            </p>
        </div>
    );
};


const ScheduleView: React.FC<{ user: User, selectedGroup: string, onGroupChange: () => void }> = ({ user, selectedGroup, onGroupChange }) => {
    const [scheduleData, setScheduleData] = useState<FullSchedule>(() => {
        try {
            const saved = localStorage.getItem('studySchedule');
            return saved ? JSON.parse(saved) : INITIAL_SCHEDULE_DATA;
        } catch {
            return INITIAL_SCHEDULE_DATA;
        }
    });

    const pdfRef = useRef<HTMLDivElement>(null);
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    // FIX: Moved currentWeek state declaration before its usage in useMemo hooks to fix "used before declaration" errors.
    const [currentWeek, setCurrentWeek] = useState<'A' | 'B'>(() => (localStorage.getItem('studyWeekType') as 'A' | 'B') || 'A');

    const availableDays = useMemo(() => {
        const days = new Set<string>();
        const keysToCheck = [selectedGroup, selectedGroup + '1', selectedGroup + '2'];
        
        keysToCheck.forEach(key => {
            if (scheduleData[key] && (scheduleData[key]['A'] || scheduleData[key]['B'])) {
                const weekData = scheduleData[key][currentWeek] || scheduleData[key]['A'] || scheduleData[key]['B'];
                 Object.keys(weekData).forEach(day => days.add(day));
            }
        });

        const dayOrder = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
        return Array.from(days).sort((a, b) => dayOrder.indexOf(a) - dayOrder.indexOf(b));
    }, [selectedGroup, scheduleData, currentWeek]);

    const practicalDay = useMemo(() => {
        const subGroupKey = selectedGroup + '1';
        if (scheduleData[subGroupKey]?.[currentWeek]) {
            return Object.keys(scheduleData[subGroupKey][currentWeek])[0] || null;
        }
        return null;
    }, [selectedGroup, scheduleData, currentWeek]);

    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [currentEditSlot, setCurrentEditSlot] = useState<{ day: string, time: string, subGroup?: '1' | '2' } | null>(null);
    const [selectedDay, setSelectedDay] = useState<string>(availableDays.length > 0 ? availableDays[0] : '');

    useEffect(() => {
        if (availableDays.length > 0 && !availableDays.includes(selectedDay)) {
             setSelectedDay(availableDays[0]);
        } else if (availableDays.length === 0) {
            setSelectedDay('');
        }
    }, [availableDays, selectedDay]);

    useEffect(() => {
        localStorage.setItem('studyWeekType', currentWeek);
    }, [currentWeek]);


    const updateSchedule = (newSchedule: FullSchedule) => {
        setScheduleData(newSchedule);
        localStorage.setItem('studySchedule', JSON.stringify(newSchedule));
    };
    
    const handleEditClick = (day: string, time: string, subGroup?: '1' | '2') => {
        setCurrentEditSlot({ day, time, subGroup });
        setEditModalOpen(true);
    };

    const handleSaveEdit = (entry: ScheduleEntry) => {
        if (!selectedGroup || !currentEditSlot) return;
        const groupKey = currentEditSlot.subGroup ? selectedGroup + currentEditSlot.subGroup : selectedGroup;
        const newSchedule = JSON.parse(JSON.stringify(scheduleData));
        if (!newSchedule[groupKey]) newSchedule[groupKey] = { A: {}, B: {} };
        if (!newSchedule[groupKey][currentWeek]) newSchedule[groupKey][currentWeek] = {};
        if (!newSchedule[groupKey][currentWeek][currentEditSlot.day]) newSchedule[groupKey][currentWeek][currentEditSlot.day] = {};
        
        newSchedule[groupKey][currentWeek][currentEditSlot.day][currentEditSlot.time] = entry;

        // Ensure the other week has the same structure if it doesn't exist
        const otherWeek = currentWeek === 'A' ? 'B' : 'A';
        if (!newSchedule[groupKey][otherWeek]) {
            newSchedule[groupKey][otherWeek] = newSchedule[groupKey][currentWeek];
        }


        updateSchedule(newSchedule);
        setEditModalOpen(false);
        setCurrentEditSlot(null);
    };
    
    const handleDeleteEdit = () => {
        if (!selectedGroup || !currentEditSlot) return;
        const groupKey = currentEditSlot.subGroup ? selectedGroup + currentEditSlot.subGroup : selectedGroup;
        const newSchedule = JSON.parse(JSON.stringify(scheduleData));
        if (newSchedule[groupKey]?.[currentWeek]?.[currentEditSlot.day]?.[currentEditSlot.time]) {
             delete newSchedule[groupKey][currentWeek][currentEditSlot.day][currentEditSlot.time];
             updateSchedule(newSchedule);
        }
        setEditModalOpen(false);
        setCurrentEditSlot(null);
    }

    const handleDownloadPdf = async () => {
        if (!pdfRef.current) return;
        setIsGeneratingPdf(true);

        const { jsPDF } = window.jspdf;
        const html2canvas = window.html2canvas;

        try {
            const canvas = await html2canvas(pdfRef.current, {
                scale: 2,
                backgroundColor: document.documentElement.classList.contains('dark') ? '#020617' : '#ffffff',
                useCORS: true,
            });
            const imgData = canvas.toDataURL('image/png');
            
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`جدول-مجموعة-${selectedGroup}-${currentWeek === 'A' ? 'فردي' : 'زوجي'}.pdf`);
        } catch (error) {
            console.error("Error generating PDF", error);
            alert("حدث خطأ أثناء إنشاء ملف PDF. الرجاء المحاولة مرة أخرى.");
        } finally {
            setIsGeneratingPdf(false);
        }
    };

    const ScheduleTimeSlot: React.FC<{ day: string, time: string, subGroup?: '1' | '2' }> = ({ day, time, subGroup }) => {
        const groupKey = subGroup ? selectedGroup + subGroup : selectedGroup;
        const entry = scheduleData[groupKey]?.[currentWeek]?.[day]?.[time];
        
        return (
            <button 
                key={time}
                onClick={() => handleEditClick(day, time, subGroup)} 
                disabled={!user.isAdmin}
                className={`w-full flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 transition-all ${user.isAdmin ? 'hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transform hover:-translate-y-1' : ''}`}
            >
                <div className="font-semibold text-slate-500 dark:text-slate-400 w-28 text-right">{time}</div>
                <div className="flex-grow text-center">
                    {entry?.subject ? (
                        <>
                            <p className="font-bold text-slate-800 dark:text-white">{entry.subject}</p>
                            {entry.location && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{entry.location}</p>}
                        </>
                    ) : (
                        <span className="text-slate-400 dark:text-slate-500 font-normal">فارغ</span>
                    )}
                </div>
                {user.isAdmin && (
                    <div className="w-8 h-8 flex items-center justify-center text-slate-400 dark:text-slate-600">
                        {entry?.subject ? <PencilIcon className="w-5 h-5"/> : <PlusIcon className="w-6 h-6"/>}
                    </div>
                )}
            </button>
        );
    };
    
    return (
        <div>
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">الجدول الأسبوعي لمجموعة: <span className="text-cyan-500">{selectedGroup}</span></h2>
                <button onClick={onGroupChange} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-lg hover:border-cyan-500/50 transition font-semibold text-slate-700 dark:text-slate-200">تغيير المجموعة</button>
            </div>
            
            <div className="mb-6 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center gap-1.5">
                <button 
                    onClick={() => setCurrentWeek('A')} 
                    className={`w-full text-center font-semibold py-2.5 rounded-lg transition-colors duration-300 ${currentWeek === 'A' ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700/50'}`}
                >
                    الأسبوع الفردي
                </button>
                <button 
                    onClick={() => setCurrentWeek('B')} 
                    className={`w-full text-center font-semibold py-2.5 rounded-lg transition-colors duration-300 ${currentWeek === 'B' ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700/50'}`}
                >
                    الأسبوع الزوجي
                </button>
            </div>
            
             <button
                onClick={handleDownloadPdf}
                disabled={isGeneratingPdf || availableDays.length === 0}
                className="w-full flex items-center justify-center gap-3 mb-6 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-green-500/20 transform hover:-translate-y-1 transition-all duration-300 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:shadow-none disabled:cursor-not-allowed"
            >
                <ArrowDownTrayIcon className="w-6 h-6"/>
                <span>{isGeneratingPdf ? 'جاري التحضير...' : 'تنزيل الجدول PDF'}</span>
            </button>
             
             <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 mb-6">
                {availableDays.map(day => (
                    <button 
                        key={day} 
                        onClick={() => setSelectedDay(day)}
                        className={`w-full text-center font-semibold py-3 rounded-lg transition-all duration-300 ${
                            selectedDay === day 
                            ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow-md' 
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'
                        }`}
                    >
                         {day === practicalDay ? `${day} (عملي)` : day}
                    </button>
                ))}
            </div>

            {availableDays.length > 0 ? (
                <div className="space-y-3 animate-fade-in">
                    {selectedDay === practicalDay && practicalDay ? (
                        <>
                            <h3 className="text-lg font-bold text-center text-slate-700 dark:text-slate-300 pt-4">مجموعة 1</h3>
                            {TIME_SLOTS.map(time => <ScheduleTimeSlot key={`${time}-1`} day={practicalDay} time={time} subGroup="1" />)}
                            
                            <h3 className="text-lg font-bold text-center text-slate-700 dark:text-slate-300 pt-6 border-t border-slate-200 dark:border-slate-800 mt-6">مجموعة 2</h3>
                            {TIME_SLOTS.map(time => <ScheduleTimeSlot key={`${time}-2`} day={practicalDay} time={time} subGroup="2" />)}
                        </>
                    ) : (
                        TIME_SLOTS.map(time => <ScheduleTimeSlot key={time} day={selectedDay} time={time} />)
                    )}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-slate-500 dark:text-slate-400">لا يوجد جدول مضاف لهذا الأسبوع.</p>
                </div>
            )}
            
             <EditModal 
                isOpen={isEditModalOpen}
                onClose={() => setEditModalOpen(false)}
                onSave={handleSaveEdit}
                onDelete={handleDeleteEdit}
                currentEntry={
                    currentEditSlot 
                    ? scheduleData[currentEditSlot.subGroup ? selectedGroup + currentEditSlot.subGroup : selectedGroup]?.[currentWeek]?.[currentEditSlot.day]?.[currentEditSlot.time]
                    : null
                }
            />

            {/* Off-screen component for PDF generation */}
            <div style={{ position: 'fixed', left: '-9999px', top: 0, zIndex: -10, direction: 'rtl' }}>
                <SchedulePDFLayout
                    pdfRef={pdfRef}
                    scheduleData={scheduleData}
                    selectedGroup={selectedGroup}
                    week={currentWeek}
                    practicalDay={practicalDay}
                />
            </div>
        </div>
    );
};


const StudySchedule: React.FC<StudyScheduleProps> = ({ user, onBack }) => {
    const [selectedGroup, setSelectedGroup] = useState<string | null>(() => {
        const saved = localStorage.getItem('studyGroup');
        if (saved && saved.length > 1) {
            localStorage.removeItem('studyGroup');
            return null;
        }
        return saved;
    });
    
    const handleGroupSelect = (group: string) => {
        setSelectedGroup(group);
        localStorage.setItem('studyGroup', group);
    };
    
    const handleGroupChange = () => {
        localStorage.removeItem('studyGroup');
        setSelectedGroup(null);
    }
    
    return (
        <div className="p-4 md:p-8 animate-fade-in pb-24">
            <div className="flex items-center gap-4 mb-8">
                <CalendarDaysIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">الجدول الدراسي</h1>
            </div>
            
            {!selectedGroup 
                ? <GroupSelector onSelect={handleGroupSelect} />
                : <ScheduleView user={user} selectedGroup={selectedGroup} onGroupChange={handleGroupChange} />
            }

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

export default StudySchedule;