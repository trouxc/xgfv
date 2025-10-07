import React, { useState } from 'react';
import type { User } from '../types';
import { GraduationCapIcon, UserIcon, LockClosedIcon } from './icons';

interface LoginProps {
  users: User[];
  onLoginSuccess: (user: User) => void;
  onSwitchToRegister: () => void;
}

const GridBackground: React.FC = () => (
  <div className="absolute inset-0 z-0 opacity-20">
    <div
      className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] animate-grid-pan"
    ></div>
     <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
  </div>
);


const Login: React.FC<LoginProps> = ({ users, onLoginSuccess, onSwitchToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.username === username);

    if (user && user.password === password) {
      setError('');
      onLoginSuccess(user);
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 text-gray-300 p-4 font-sans overflow-hidden relative">
      <GridBackground />
      <div className="w-full max-w-md z-10 animate-fade-in-up">
        <div className="bg-slate-900/80 backdrop-blur-sm border border-cyan-400/10 rounded-2xl shadow-2xl shadow-cyan-500/10 p-8">
          <div className="flex flex-col items-center mb-8">
             <div className="p-4 bg-slate-800 border border-slate-700 rounded-full mb-4">
                <GraduationCapIcon className="w-16 h-16 text-cyan-400" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-wider">دفعتنا</h1>
            <p className="text-gray-400 mt-2">بوابة الطالب الجامعية</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
               <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition text-right"
                placeholder="اسم المستخدم"
                required
              />
            </div>
            <div className="relative">
              <LockClosedIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition text-right"
                placeholder="الرمز السري"
                required
              />
            </div>

            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-300/50"
            >
              تسجيل الدخول
            </button>

            <div className="text-center text-sm text-gray-400">
                <button type="button" onClick={onSwitchToRegister} className="hover:text-cyan-400 transition-colors bg-transparent border-none">
                    إنشاء حساب جديد
                </button>
            </div>
          </form>
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>حقوق الطبع والنشر © {new Date().getFullYear()} علي ميثم</p>
        </footer>
      </div>
    </div>
  );
};

export default Login;