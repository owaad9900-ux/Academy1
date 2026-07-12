/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Languages, Moon, Sun, Wifi, WifiOff, LogOut, Terminal, 
  Sparkles, CheckCircle, RefreshCw, Calendar, BookOpen, 
  Video, MessageSquare, LineChart, Award, GraduationCap, School
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { Language, UserRole, UserProfile, OfflineAction, AR_TRANSLATIONS, EN_TRANSLATIONS } from './types';
import LoginScreen from './components/LoginScreen';
import DashboardStudent from './components/DashboardStudent';
import DashboardTeacher from './components/DashboardTeacher';
import Whiteboard from './components/Whiteboard';
import LiveStream from './components/LiveStream';
import Chat from './components/Chat';
import HomeworkSystem from './components/HomeworkSystem';
import PerformanceReports from './components/PerformanceReports';

export default function App() {
  // Application-wide Core States
  const [lang, setLang] = useState<Language>('ar');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // default dark mode for eyes comfort
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  
  // Tab view controller
  const [activeTab, setActiveTab] = useState<'dashboard' | 'whiteboard' | 'livestream' | 'chat' | 'homework' | 'performance'>('dashboard');

  // Offline Sync States
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [offlineQueue, setOfflineQueue] = useState<OfflineAction[]>([]);
  
  // Console operational diagnostic logger
  const [logs, setLogs] = useState<string[]>([]);
  const [showLogsConsole, setShowLogsConsole] = useState<boolean>(false);

  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;

  // Append a live system activity log
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${timestamp}] ${message}`, ...prev.slice(0, 49)]);
  };

  // Seed initial system logs on mount
  useEffect(() => {
    addLog(lang === 'ar' 
      ? "تم تشغيل نظام نُخبة التعليمي - معالج الإدخال فائق الاستجابة نشط" 
      : "Nokhba Tutoring core microservices online - High responsiveness operational");
    addLog(lang === 'ar' 
      ? "تأمين منفذ الاتصال: 3000 | حماية المعالجة: SSL/TLS نشطة" 
      : "Port 3000 ingress mapped | SSL/TLS pipeline active");
    
    // Read cached login from localStorage if exists
    const cachedUser = localStorage.getItem('nokhba_active_user');
    if (cachedUser) {
      const parsed = JSON.parse(cachedUser);
      setCurrentUser(parsed);
      addLog(lang === 'ar' 
        ? `تم استعادة جلسة المستخدم السابقة بنجاح: ${parsed.name}` 
        : `Restored cached session successfully: ${parsed.name}`);
    }

    // Read cached offline queue
    const cachedQueue = localStorage.getItem('nokhba_offline_queue');
    if (cachedQueue) {
      setOfflineQueue(JSON.parse(cachedQueue));
    }
  }, [lang]);

  // Handle Login Event
  const handleLoginSuccess = (userPayload: any) => {
    setCurrentUser(userPayload);
    localStorage.setItem('nokhba_active_user', JSON.stringify(userPayload));
    setActiveTab('dashboard');
    addLog(lang === 'ar' ? `المصادقة ناجحة: تم الدخول بصفة ${userPayload.role === 'student' ? 'طالب' : 'معلم'}` : `Authentication authorized: Signed in as ${userPayload.role}`);
  };

  // Handle Logout Event
  const handleLogout = () => {
    addLog(lang === 'ar' ? `تسجيل خروج آمن للمستخدم: ${currentUser?.name}` : `Securely logged out: ${currentUser?.name}`);
    setCurrentUser(null);
    localStorage.removeItem('nokhba_active_user');
  };

  // Switch Language
  const toggleLanguage = () => {
    const nextLang = lang === 'ar' ? 'en' : 'ar';
    setLang(nextLang);
    addLog(nextLang === 'ar' ? "تم تغيير لغة المنصة إلى العربية" : "Language toggled to English");
  };

  // Switch Theme (Dark / Light)
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    addLog(!isDarkMode ? "تم تمكين الوضع الليلي لراحة العين بنسبة 100%" : "Light theme toggled successfully");
  };

  // Add items to offline sync queue
  const addOfflineAction = (type: OfflineAction['type'], payload: any) => {
    const newAction: OfflineAction = {
      id: `act-${Date.now()}`,
      type,
      payload,
      timestamp: Date.now()
    };
    const updated = [...offlineQueue, newAction];
    setOfflineQueue(updated);
    localStorage.setItem('nokhba_offline_queue', JSON.stringify(updated));
    addLog(lang === 'ar' 
      ? `[أوفلاين] تم جدولة عملية محلياً للرفع اللاحق: ${type}` 
      : `[Offline] Scheduled action deferred in sync queue: ${type}`);
  };

  // Simulate network synchronization triggers
  const triggerOfflineSync = () => {
    if (offlineQueue.length === 0) {
      addLog(lang === 'ar' ? "لا توجد عمليات معلقة للمزامنة" : "No pending offline transactions to synchronize");
      return;
    }

    setIsSyncing(true);
    addLog(lang === 'ar' ? `جاري رفع ومزامنة عدد (${offlineQueue.length}) عمليات معلقة...` : `Publishing and resolving ${offlineQueue.length} queued offline modifications...`);

    setTimeout(() => {
      setIsSyncing(false);
      setOfflineQueue([]);
      localStorage.removeItem('nokhba_offline_queue');
      addLog(lang === 'ar' ? "تمت المزامنة بنجاح مع السيرفر الرئيسي! جميع البيانات متطابقة الآن." : "Cloud handshake complete! All local offline modifications merged with master database.");
      
      // Trigger success confetti
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.8 }
      });
    }, 2000);
  };

  // Handle network toggle
  const handleToggleOffline = () => {
    const nextOffline = !isOffline;
    setIsOffline(nextOffline);
    
    if (nextOffline) {
      addLog(lang === 'ar' 
        ? "تم قطع الاتصال بالإنترنت عمداً (محاكاة أوفلاين) - تم تحويل العمليات لوضع الحفظ المحلي" 
        : "Network connection suspended (Simulated Offline Mode) - Local storage pipeline active");
    } else {
      addLog(lang === 'ar' 
        ? "تمت استعادة شبكة الإنترنت بنجاح. جاري الاستعداد للمزامنة..." 
        : "Internet pipeline restored. Preparing node handshake...");
      // Auto trigger sync shortly
      setTimeout(() => {
        triggerOfflineSync();
      }, 500);
    }
  };

  const triggerGeneralConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 50,
      origin: { y: 0.7 }
    });
  };

  return (
    <div 
      dir={lang === 'ar' ? 'rtl' : 'ltr'} 
      className={`${isDarkMode ? 'dark bg-elegant-dark text-white' : 'bg-slate-50 text-slate-900'} min-h-screen flex flex-col justify-between transition-all duration-300 font-sans relative overflow-hidden`}
    >
      
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[35%] h-[35%] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>

      {/* Absolute top thin capacity load ribbon */}
      <div className="bg-black/40 backdrop-blur-md py-1.5 px-4 text-center text-[10px] md:text-xs font-mono font-bold text-cyan-400 border-b border-white/5 flex items-center justify-center gap-1.5 z-10">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        <span>{t.loadIndicator}</span>
      </div>

      {currentUser === null ? (
        // RENDER LOGIN SCREEN AS FIRST VIEW (وتكون واجهة تسجيل الدخول وانشاء الحساب هيه الاولى)
        <LoginScreen 
          lang={lang} 
          onToggleLang={toggleLanguage} 
          onLoginSuccess={handleLoginSuccess}
          onAddLog={addLog}
        />
      ) : (
        // MAIN APP LAYOUT PLATFORM
        <div className="flex-grow flex flex-col z-10">
          
          {/* Main Top Header Navigation */}
          <header className="sticky top-0 z-30 bg-white/80 dark:bg-black/40 backdrop-blur-xl border-b border-slate-200 dark:border-white/5">
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
              
              {/* Brand and Logo */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-black shadow-lg shadow-cyan-500/20">
                  {lang === 'ar' ? 'ن' : 'N'}
                </div>
                <div>
                  <h1 className="font-extrabold text-sm md:text-base bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent leading-none">
                    {t.appName}
                  </h1>
                  <span className="text-[9px] text-slate-400 font-bold block mt-0.5">
                    {currentUser.role === 'student' ? t.student : t.teacher}
                  </span>
                </div>
              </div>

              {/* Utility Tools Toolbar */}
              <div className="flex items-center gap-2.5">
                
                {/* Offline Synchronization Toggle control */}
                <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-neutral-900/50 rounded-xl p-1 md:px-2 md:py-1 border border-slate-200 dark:border-white/5">
                  <button
                    onClick={handleToggleOffline}
                    className={`p-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 text-[10px] font-bold ${
                      isOffline 
                        ? 'bg-rose-500 text-white' 
                        : 'bg-cyan-500 text-black'
                    }`}
                    title={isOffline ? "Connect Network" : "Disconnect Network"}
                  >
                    {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{isOffline ? t.offline : t.online}</span>
                  </button>
                  
                  {offlineQueue.length > 0 && (
                    <button
                      onClick={triggerOfflineSync}
                      disabled={isSyncing || isOffline}
                      className="p-1 text-[10px] text-cyan-400 hover:bg-slate-200 dark:hover:bg-white/10 rounded-md font-bold flex items-center gap-1 disabled:opacity-55 cursor-pointer"
                      title="Sync Now"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                      <span>{offlineQueue.length}</span>
                    </button>
                  )}
                </div>

                {/* Theme Selector */}
                <button
                  onClick={toggleTheme}
                  className="p-2 bg-slate-150 hover:bg-slate-200 dark:bg-neutral-900/50 dark:hover:bg-white/10 rounded-xl border border-slate-200 dark:border-white/5 cursor-pointer"
                  title="Toggle Theme"
                >
                  {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                </button>

                {/* Lang selector */}
                <button
                  onClick={toggleLanguage}
                  className="p-2 bg-slate-150 hover:bg-slate-200 dark:bg-neutral-900/50 dark:hover:bg-white/10 rounded-xl border border-slate-200 dark:border-white/5 cursor-pointer text-xs font-bold text-cyan-400"
                  title="Toggle Language"
                >
                  <Languages className="w-4 h-4" />
                </button>

                {/* Profile info & Logout */}
                <div className="flex items-center gap-2 border-l pl-2 border-slate-250 dark:border-white/5">
                  <div className="hidden md:block text-right">
                    <span className="text-xs font-bold text-slate-800 dark:text-neutral-200 block truncate max-w-[120px]">{currentUser.name}</span>
                    <span className="text-[9px] text-slate-400 font-bold block leading-none">{currentUser.email}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 rounded-xl text-rose-600 dark:text-rose-400 transition-all cursor-pointer"
                    title={t.logout}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          </header>

          {/* Subheader Majestic Menu Options Bar */}
          <nav className="bg-slate-100/60 dark:bg-black/30 border-b border-slate-200 dark:border-white/5 sticky top-16 z-20 overflow-x-auto backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center gap-1.5 h-14 whitespace-nowrap">
              
              <button
                onClick={() => { setActiveTab('dashboard'); addLog(lang === 'ar' ? 'عرض لوحة التحكم الرئيسية' : 'Swapped to main dashboard view'); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'dashboard' 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                {currentUser.role === 'student' ? <GraduationCap className="w-4 h-4" /> : <School className="w-4 h-4" />}
                <span>{lang === 'ar' ? 'لوحة التحكم الفصول' : 'Classroom Hub'}</span>
              </button>

              <button
                onClick={() => { setActiveTab('whiteboard'); addLog(lang === 'ar' ? 'فتح السبورة الرقمية التفاعلية' : 'Swapped to whiteboard view'); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'whiteboard' 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'ar' ? 'السبورة الرقمية' : 'Digital Whiteboard'}</span>
              </button>

              <button
                onClick={() => { setActiveTab('livestream'); addLog(lang === 'ar' ? 'الدخول للحصة والبث المباشر' : 'Swapped to virtual classroom'); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'livestream' 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>{lang === 'ar' ? 'البث المباشر وتجربته' : 'Live Stream / Video'}</span>
              </button>

              <button
                onClick={() => { setActiveTab('chat'); addLog(lang === 'ar' ? 'فتح غرف التواصل الفوري' : 'Swapped to secure chat view'); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'chat' 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>{lang === 'ar' ? 'التواصل والدردشة' : 'Secure Chat'}</span>
              </button>

              <button
                onClick={() => { setActiveTab('homework'); addLog(lang === 'ar' ? 'عرض واجبات الطلاب المنزلية والتصحيح' : 'Swapped to homework portal'); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'homework' 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>{lang === 'ar' ? 'الواجبات والتصحيح الآلي' : 'Auto-Graded Quizzes'}</span>
              </button>

              <button
                onClick={() => { setActiveTab('performance'); addLog(lang === 'ar' ? 'تقرير الأداء ومخططات التحليلات' : 'Swapped to progress charts'); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'performance' 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <LineChart className="w-4 h-4" />
                <span>{lang === 'ar' ? 'تقارير الأداء والتحليلات' : 'Academic Analytics'}</span>
              </button>

            </div>
          </nav>

          {/* Main Content Area Container wrapper */}
          <main className="max-w-7xl w-full mx-auto px-4 md:px-6 py-6 flex-grow">
            
            {/* Sync loader indicator bar */}
            {isSyncing && (
              <div className="mb-6 p-4 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold flex items-center justify-center gap-2 animate-pulse">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.syncing}</span>
              </div>
            )}

            {/* View Switching router */}
            <div className="animate-fade-in">
              {activeTab === 'dashboard' && (
                currentUser.role === 'student' ? (
                  <DashboardStudent 
                    lang={lang} 
                    currentUser={currentUser} 
                    isOffline={isOffline} 
                    onAddLog={addLog}
                    addOfflineAction={addOfflineAction}
                    triggerConfetti={triggerGeneralConfetti}
                  />
                ) : (
                  <DashboardTeacher 
                    lang={lang} 
                    currentUser={currentUser} 
                    isOffline={isOffline} 
                    onAddLog={addLog}
                    triggerConfetti={triggerGeneralConfetti}
                  />
                )
              )}

              {activeTab === 'whiteboard' && (
                <Whiteboard 
                  lang={lang} 
                  isDarkMode={isDarkMode} 
                  onAddLog={addLog} 
                />
              )}

              {activeTab === 'livestream' && (
                <LiveStream 
                  lang={lang} 
                  userRole={currentUser.role} 
                  onAddLog={addLog} 
                />
              )}

              {activeTab === 'chat' && (
                <Chat 
                  lang={lang} 
                  currentUser={currentUser} 
                  isOffline={isOffline} 
                  onAddLog={addLog}
                  offlineQueue={offlineQueue}
                  addOfflineAction={addOfflineAction}
                />
              )}

              {activeTab === 'homework' && (
                <HomeworkSystem 
                  lang={lang} 
                  userRole={currentUser.role} 
                  onAddLog={addLog} 
                />
              )}

              {activeTab === 'performance' && (
                <PerformanceReports 
                  lang={lang} 
                  isDarkMode={isDarkMode} 
                  userRole={currentUser.role} 
                />
              )}
            </div>

          </main>

          {/* Expandable Live operations telemetry console at bottom margin */}
          <section className="bg-slate-900 border-t border-slate-800 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-10 flex items-center justify-between text-[11px] font-mono">
              <div 
                onClick={() => setShowLogsConsole(!showLogsConsole)}
                className="flex items-center gap-1.5 cursor-pointer hover:text-teal-400 select-none"
              >
                <Terminal className="w-3.5 h-3.5 text-teal-500" />
                <span>{t.viewLogs}</span>
                <span className="bg-slate-800 px-1.5 py-0.5 rounded-md text-[9px] text-teal-400 font-bold">
                  {logs.length}
                </span>
              </div>
              
              <div className="flex items-center gap-3.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  {lang === 'ar' ? 'سيرفر نشط' : 'Server Status: Operational'}
                </span>
                <span>CPU: 1.4%</span>
                <span>Latency: 8ms</span>
              </div>
            </div>

            {showLogsConsole && (
              <div className="border-t border-slate-850 bg-slate-950 p-4 font-mono text-[10px] space-y-1.5 max-h-[160px] overflow-y-auto leading-relaxed text-slate-400">
                {logs.length === 0 ? (
                  <p className="text-slate-600">No telemetry logs dispatch registered.</p>
                ) : (
                  logs.map((log, logIdx) => (
                    <div key={logIdx} className="flex items-start gap-1">
                      <span className="text-slate-600">&gt;</span>
                      <p>{log}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>

        </div>
      )}

    </div>
  );
}
