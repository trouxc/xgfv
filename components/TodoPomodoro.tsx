import React, { useState, useEffect, useCallback } from 'react';
import { TodoItem } from '../types';
import { ArrowUturnLeftIcon, ClockIcon, PlayIcon, PauseIcon, ArrowPathIcon, TrashIcon, PlusCircleIcon } from './icons';

interface TodoPomodoroProps {
  onBack: () => void;
}

const PomodoroTimer: React.FC = () => {
    const [workMinutes, setWorkMinutes] = useState(25);
    const [breakMinutes, setBreakMinutes] = useState(5);
    const [totalSeconds, setTotalSeconds] = useState(workMinutes * 60);
    const [timeLeft, setTimeLeft] = useState(workMinutes * 60);
    const [isActive, setIsActive] = useState(false);
    const [isWorkSession, setIsWorkSession] = useState(true);

    const resetTimer = useCallback(() => {
        setIsActive(false);
        const newTotal = isWorkSession ? workMinutes * 60 : breakMinutes * 60;
        setTimeLeft(newTotal);
        setTotalSeconds(newTotal);
    }, [workMinutes, breakMinutes, isWorkSession]);

    useEffect(() => {
        setIsActive(false);
        const newTime = (isWorkSession ? workMinutes : breakMinutes) * 60;
        setTimeLeft(newTime);
        setTotalSeconds(newTime);
    }, [workMinutes, breakMinutes, isWorkSession]);

    useEffect(() => {
      let interval: number | undefined = undefined;

      if (isActive && timeLeft > 0) {
        interval = setInterval(() => {
          setTimeLeft(prev => prev - 1);
        }, 1000);
      } else if (timeLeft === 0) {
        setIsActive(false);
        setIsWorkSession(!isWorkSession);
      }

      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }, [isActive, timeLeft, isWorkSession]);

    const toggleTimer = () => setIsActive(!isActive);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const circumference = 2 * Math.PI * 90;
    const strokeDashoffset = circumference - (timeLeft / totalSeconds) * circumference;

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
             <h2 className="text-2xl font-bold text-center mb-2 text-slate-800 dark:text-white">مؤقت البومودورو</h2>
             <p className="text-center text-slate-500 dark:text-slate-400 mb-6">{isWorkSession ? 'وقت التركيز' : 'وقت الراحة'}</p>
             <div className="flex justify-center my-6">
                <div className="relative w-52 h-52">
                    <svg className="w-full h-full" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="90" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="12" fill="none"></circle>
                        <circle cx="100" cy="100" r="90" 
                            className={`transform -rotate-90 origin-center transition-all duration-1000 ${isWorkSession ? 'stroke-cyan-500' : 'stroke-green-500'}`} 
                            strokeWidth="12" fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                        ></circle>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-5xl font-bold text-slate-800 dark:text-white tracking-widest">{formatTime(timeLeft)}</span>
                    </div>
                </div>
             </div>
             <div className="flex justify-center gap-4 my-6">
                <button onClick={toggleTimer} className={`p-4 w-20 h-20 flex items-center justify-center ${isWorkSession ? 'bg-cyan-500 hover:bg-cyan-600' : 'bg-green-500 hover:bg-green-600'} text-white rounded-full shadow-lg transition transform hover:scale-110`}>
                    {isActive ? <PauseIcon className="w-8 h-8"/> : <PlayIcon className="w-8 h-8"/>}
                </button>
                 <button onClick={resetTimer} className="p-4 w-20 h-20 flex items-center justify-center bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white rounded-full shadow-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition transform hover:scale-110">
                    <ArrowPathIcon className="w-8 h-8"/>
                </button>
             </div>
             <div className="flex justify-around items-center mt-8 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center">
                    <label className="block text-sm text-slate-600 dark:text-slate-300">وقت العمل</label>
                    <input type="number" value={workMinutes} onChange={(e) => setWorkMinutes(Math.max(1, parseInt(e.target.value, 10)))} className="w-24 text-center p-2 rounded-md bg-slate-100 dark:bg-slate-800 mt-1 border border-slate-200 dark:border-slate-700"/>
                </div>
                 <div className="text-center">
                    <label className="block text-sm text-slate-600 dark:text-slate-300">وقت الراحة</label>
                    <input type="number" value={breakMinutes} onChange={(e) => setBreakMinutes(Math.max(1, parseInt(e.target.value, 10)))} className="w-24 text-center p-2 rounded-md bg-slate-100 dark:bg-slate-800 mt-1 border border-slate-200 dark:border-slate-700"/>
                </div>
             </div>
        </div>
    );
}

const TodoList: React.FC = () => {
    const [todos, setTodos] = useState<TodoItem[]>(() => {
        const savedTodos = localStorage.getItem('todos');
        return savedTodos ? JSON.parse(savedTodos) : [];
    });
    const [input, setInput] = useState('');

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if (input.trim() === '') return;
        setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
        setInput('');
    };
    
    const toggleTodo = (id: number) => {
        setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    };
    
    const deleteTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">قائمة المهام</h2>
            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="أضف مهمة جديدة..."
                    className="flex-grow p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <button onClick={addTodo} className="bg-cyan-500 text-slate-950 p-3 rounded-lg shadow-md hover:bg-cyan-600 transition">
                    <PlusCircleIcon className="w-6 h-6"/>
                </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {todos.map(todo => (
                    <div key={todo.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleTodo(todo.id)}>
                            <input type="checkbox" checked={todo.completed} readOnly className="h-5 w-5 rounded-sm border-slate-300 dark:border-slate-600 text-cyan-600 bg-slate-100 dark:bg-slate-900 focus:ring-cyan-500"/>
                            <span className={`text-slate-800 dark:text-slate-200 ${todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>{todo.text}</span>
                        </div>
                        <button onClick={() => deleteTodo(todo.id)} className="text-slate-400 hover:text-red-500 transition">
                            <TrashIcon className="w-5 h-5"/>
                        </button>
                    </div>
                ))}
                 {todos.length === 0 && <p className="text-center text-slate-500 py-4">لا توجد مهام حالياً.</p>}
            </div>
        </div>
    );
};


const TodoPomodoro: React.FC<TodoPomodoroProps> = ({ onBack }) => {
    return (
        <div className="p-4 md:p-8 animate-fade-in pb-24">
            <div className="flex items-center gap-4 mb-8">
                <ClockIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">المهام والمؤقت</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <TodoList />
                <PomodoroTimer />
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

export default TodoPomodoro;