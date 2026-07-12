/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, LogIn, GraduationCap, School, Check, ArrowRight, Languages } from 'lucide-react';
import { AR_TRANSLATIONS, EN_TRANSLATIONS, UserRole } from '../types';

interface LoginScreenProps {
  lang: 'ar' | 'en';
  onToggleLang: () => void;
  onLoginSuccess: (user: { id: string; name: string; email: string; role: UserRole }) => void;
  onAddLog: (log: string) => void;
}

export default function LoginScreen({ lang, onToggleLang, onLoginSuccess, onAddLog }: LoginScreenProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;
  
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick validate
    if (!email || !password || (activeTab === 'signup' && !fullName)) {
      alert(lang === 'ar' ? 'يرجى تعبئة جميع الحقول المطلوبة!' : 'Please fill in all required fields!');
      return;
    }

    // Determine final name
    const finalName = fullName || (role === 'student' ? (lang === 'ar' ? 'عمر الحربي' : 'Omar Al-Harbi') : (lang === 'ar' ? 'أ. أحمد الشافعي' : 'Prof. Ahmed Al-Shafei'));

    // Create user payload
    const loggedInUser = {
      id: `user-${role}-${Date.now()}`,
      name: finalName,
      email: email,
      role: role
    };

    onAddLog(lang === 'ar' 
      ? `تسجيل دخول ناجح للمستخدم ${finalName} بدور ${role === 'student' ? 'طالب' : 'معلم'}` 
      : `Login authorized for ${finalName} as ${role}`);
      
    onLoginSuccess(loggedInUser);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none animate-pulse"></div>

      {/* Top Navigation Bar */}
      <nav className="flex items-center justify-between px-6 md:px-10 h-20 border-b border-white/5 bg-black/20 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <span className="font-black text-lg text-white">{lang === 'ar' ? 'ن' : 'N'}</span>
          </div>
          <span className="text-xl md:text-2xl font-bold tracking-tighter">
            {lang === 'ar' ? (
              <>نُخبة<span className="text-cyan-400">التعليمية</span></>
            ) : (
              <>NOKHBA<span className="text-cyan-400">ELITE</span></>
            )}
          </span>
        </div>
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden sm:flex items-center gap-2 text-[10px] md:text-xs font-semibold text-neutral-400 uppercase tracking-widest">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            {lang === 'ar' ? '142,520 طالب متصل الآن' : '142,520 Students Online'}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onToggleLang}
              className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer flex items-center gap-1 text-cyan-400"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Hero & Auth Split Layout */}
      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden z-10 max-w-7xl w-full mx-auto">
        
        {/* Left Side: Value Proposition & Visuals (visible on desktop/tablet) */}
        <div className="flex-1 p-6 md:p-16 flex flex-col justify-center relative">
          <div className="z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 mb-5 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'منصة التعليم الخصوصي الذكي رقم #1' : 'No.1 Smart Tutoring Platform'}
            </span>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-5 tracking-tight">
              {lang === 'ar' ? (
                <>
                  المستقبل الأكاديمي <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">يبدأ هنا مع نُخبة</span>
                </>
              ) : (
                <>
                  Academic Future <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Starts Here with Nokhba</span>
                </>
              )}
            </h1>
            
            <p className="text-sm md:text-base text-neutral-400 max-w-lg mb-8 leading-relaxed">
              {lang === 'ar' 
                ? 'منصة تعليمية تخصصية متكاملة تجمع النخبة من المعلمين مع أحدث تقنيات التعليم التفاعلي: بث مباشر 4K، سبورات تشاركية، وتصحيح آلي بالذكاء الاصطناعي.' 
                : 'A comprehensive educational platform connecting premier educators with advanced real-time tools: HD live streams, digital whiteboard canvas, and instant smart grading.'}
            </p>

            {/* Feature Bento Grid */}
            <div className="grid grid-cols-2 gap-4 max-w-lg">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.05]">
                <div className="text-cyan-400 font-mono text-sm mb-1">01</div>
                <div className="font-bold text-xs md:text-sm">{lang === 'ar' ? 'بث مباشر 4K' : 'Live Stream 4K'}</div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-tighter">HD Virtual Class</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.05]">
                <div className="text-cyan-400 font-mono text-sm mb-1">02</div>
                <div className="font-bold text-xs md:text-sm">{lang === 'ar' ? 'السبورة المشتركة' : 'Digital Whiteboard'}</div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-tighter">Real-time Drawing</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.05]">
                <div className="text-cyan-400 font-mono text-sm mb-1">03</div>
                <div className="font-bold text-xs md:text-sm">{lang === 'ar' ? 'مزامنة أوفلاين' : 'Offline Mode Sync'}</div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-tighter">No Connection Loss</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.05]">
                <div className="text-cyan-400 font-mono text-sm mb-1">04</div>
                <div className="font-bold text-xs md:text-sm">{lang === 'ar' ? 'تصحيح تلقائي' : 'Auto-Graded Quiz'}</div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-tighter">Instant Feedback</div>
              </div>
            </div>
          </div>

          {/* Avatar overlap decoration */}
          <div className="hidden lg:flex items-center gap-4 mt-8 absolute bottom-6 left-16">
            <div className="flex -space-x-3" dir="ltr">
              <div className="w-9 h-9 rounded-full border-2 border-black bg-neutral-800 flex items-center justify-center text-[10px] font-bold">A</div>
              <div className="w-9 h-9 rounded-full border-2 border-black bg-neutral-700 flex items-center justify-center text-[10px] font-bold">S</div>
              <div className="w-9 h-9 rounded-full border-2 border-black bg-neutral-600 flex items-center justify-center text-[10px] font-bold">O</div>
              <div className="w-9 h-9 rounded-full border-2 border-black bg-neutral-500 flex items-center justify-center text-[10px] font-bold">K</div>
            </div>
            <div className="text-xs text-neutral-400">
              {lang === 'ar' ? (
                <>انضم إلى أكثر من <span className="text-white font-bold">+5,000</span> معلم معتمد في المملكة</>
              ) : (
                <>Join over <span className="text-white font-bold">+5,000</span> certified elite instructors</>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form with Premium Blurry Backing */}
        <div className="w-full lg:w-[460px] bg-neutral-900/40 backdrop-blur-xl border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-sm">
            <div className="mb-6 text-center lg:text-start">
              <h2 className="text-2xl md:text-3xl font-bold mb-1.5">{activeTab === 'login' ? t.login : t.signUp}</h2>
              <p className="text-neutral-400 text-xs">{lang === 'ar' ? 'اختر دورك واملأ بياناتك للمتابعة المباشرة' : 'Choose your role & input credentials'}</p>
            </div>

            {/* Authentication Form Card */}
            <div className="space-y-5">
              
              {/* Tab selector */}
              <div className="flex gap-2 p-1 bg-black/40 rounded-xl mb-4 border border-white/5">
                <button
                  type="button"
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'login' 
                      ? 'bg-white/10 text-white shadow-sm' 
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  {t.login}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('signup')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'signup' 
                      ? 'bg-white/10 text-white shadow-sm' 
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  {t.signUp}
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Role selection */}
                <div>
                  <label className="block text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest mb-2 px-1">
                    {t.chooseRole}
                  </label>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => setRole('student')}
                      className={`p-3 rounded-xl border transition-all cursor-pointer text-center relative flex flex-col items-center ${
                        role === 'student'
                          ? 'bg-cyan-500/10 border-cyan-500/80 text-cyan-300'
                          : 'bg-black/30 border-white/5 hover:border-white/10 text-neutral-400'
                      }`}
                    >
                      {role === 'student' && (
                        <span className="absolute top-1.5 right-1.5 bg-cyan-500 text-black rounded-full p-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                      <GraduationCap className={`w-6 h-6 mb-1 ${role === 'student' ? 'text-cyan-400' : 'text-neutral-500'}`} />
                      <span className="font-bold text-xs">{t.student}</span>
                    </div>

                    <div
                      onClick={() => setRole('teacher')}
                      className={`p-3 rounded-xl border transition-all cursor-pointer text-center relative flex flex-col items-center ${
                        role === 'teacher'
                          ? 'bg-cyan-500/10 border-cyan-500/80 text-cyan-300'
                          : 'bg-black/30 border-white/5 hover:border-white/10 text-neutral-400'
                      }`}
                    >
                      {role === 'teacher' && (
                        <span className="absolute top-1.5 right-1.5 bg-cyan-500 text-black rounded-full p-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                      <School className={`w-6 h-6 mb-1 ${role === 'teacher' ? 'text-cyan-400' : 'text-neutral-500'}`} />
                      <span className="font-bold text-xs">{t.teacher}</span>
                    </div>
                  </div>
                </div>

                {/* Full name (if signup) */}
                {activeTab === 'signup' && (
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 px-1">{t.fullName}</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3.5 flex items-center text-neutral-500">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder={lang === 'ar' ? 'الاسم الثلاثي...' : 'Omar Al-Harbi'}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors shadow-inner"
                      />
                    </div>
                  </div>
                )}

                {/* Email address */}
                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 px-1">{t.email}</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center text-neutral-500">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="name@nokhba.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors shadow-inner"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5 px-1">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{t.password}</label>
                    {activeTab === 'login' && (
                      <span className="text-[10px] text-cyan-400 hover:underline cursor-pointer">
                        {lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center text-neutral-500">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors shadow-inner"
                    />
                  </div>
                </div>

                {/* Login Button with Elegant Glowing gradient */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3.5 rounded-xl text-xs shadow-lg shadow-cyan-500/10 transition-all transform active:scale-[0.98] mt-6 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{activeTab === 'login' ? t.login : t.signUp}</span>
                </button>

              </form>

              {/* Demo switch helper */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-[10px] text-neutral-500 text-center leading-relaxed">
                {t.demoNotice}
              </div>

            </div>
          </div>
        </div>

      </main>

      {/* Footer Status Bar with safe active payment and stats */}
      <footer className="h-14 bg-black border-t border-white/5 px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-bold gap-2">
        <div className="flex gap-4 md:gap-6">
          <span>{lang === 'ar' ? 'منصة نخبة v4.2.0-برو' : 'Nokhba v4.2.0-Pro'}</span>
          <span className="text-cyan-500/80">{lang === 'ar' ? 'استقرار السيرفر: 100%' : 'System Stable: 100%'}</span>
        </div>
        <div className="flex gap-4 md:gap-6 items-center">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
            {lang === 'ar' ? 'منفذ دفع آمن مدمج نشط' : 'Secure Payment Gateway Active'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
            {lang === 'ar' ? 'زمن الاستجابة: 8ms' : 'Latency: 8ms'}
          </span>
        </div>
      </footer>

    </div>
  );
}
