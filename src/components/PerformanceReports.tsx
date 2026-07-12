/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, Legend, AreaChart, Area } from 'recharts';
import { TrendingUp, BookOpen, Clock, Award, Star, Activity, ArrowUpRight } from 'lucide-react';
import { AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface PerformanceReportsProps {
  lang: 'ar' | 'en';
  isDarkMode: boolean;
  userRole: 'student' | 'teacher';
}

export default function PerformanceReports({ lang, isDarkMode, userRole }: PerformanceReportsProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;

  // Grade progress database simulation
  const gradeData = [
    { name: lang === 'ar' ? 'أكتوبر' : 'Oct', math: 82, physics: 78, average: 80 },
    { name: lang === 'ar' ? 'نوفمبر' : 'Nov', math: 85, physics: 84, average: 84.5 },
    { name: lang === 'ar' ? 'ديسمبر' : 'Dec', math: 89, physics: 83, average: 86 },
    { name: lang === 'ar' ? 'يناير' : 'Jan', math: 94, physics: 92, average: 93 },
    { name: lang === 'ar' ? 'فبراير' : 'Feb', math: 98, physics: 96, average: 97 },
  ];

  // Subject skill performance index
  const skillsData = [
    { name: lang === 'ar' ? 'الرياضيات' : 'Maths', score: 98, studentsAvg: 82 },
    { name: lang === 'ar' ? 'الفيزياء' : 'Physics', score: 96, studentsAvg: 75 },
    { name: lang === 'ar' ? 'الكيمياء' : 'Chemistry', score: 88, studentsAvg: 78 },
    { name: lang === 'ar' ? 'الإنجليزية' : 'English', score: 92, studentsAvg: 80 },
    { name: lang === 'ar' ? 'البرمجة والتفكير المنطقي' : 'Logic & CS', score: 95, studentsAvg: 70 },
  ];

  // Custom styling colors for dark / light modes
  const themeGridColor = isDarkMode ? 'rgba(255, 255, 255, 0.05)' : '#e2e8f0';
  const themeTextColor = isDarkMode ? '#a3a3a3' : '#64748b';

  return (
    <div id="performance-reports-dashboard" className="space-y-6">
      
      {/* Top statistical evaluation KPI panels */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* KPI 1 */}
        <div className="p-4 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-sm flex items-center gap-3.5 hover:border-white/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">{lang === 'ar' ? 'التحصيل الأكاديمي' : 'General Grade'}</span>
            <span className="text-base md:text-lg font-extrabold text-white">97%</span>
            <span className="text-[9px] text-emerald-400 font-bold block">↑ 4.2% {lang === 'ar' ? 'الشهر الماضي' : 'MoM'}</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="p-4 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-sm flex items-center gap-3.5 hover:border-white/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">{lang === 'ar' ? 'نسبة حضور الحصص' : 'Attendance Rate'}</span>
            <span className="text-base md:text-lg font-extrabold text-white">98.4%</span>
            <span className="text-[9px] text-emerald-400 font-bold block">100% {lang === 'ar' ? 'التزام تام' : 'Commitment'}</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="p-4 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-sm flex items-center gap-3.5 hover:border-white/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center font-bold">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">{t.participationRate}</span>
            <span className="text-base md:text-lg font-extrabold text-white">91.2%</span>
            <span className="text-[9px] text-purple-400 font-bold block">88% {lang === 'ar' ? 'على السبورة' : 'Interactive'}</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="p-4 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-sm flex items-center gap-3.5 hover:border-white/20 transition-all">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold">
            <Star className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">{lang === 'ar' ? 'تقييم المعلم المستمر' : 'Tutor Rating'}</span>
            <span className="text-base md:text-lg font-extrabold text-white">4.9 / 5.0</span>
            <span className="text-[9px] text-amber-400 font-bold block">{lang === 'ar' ? 'درجة الامتياز نُخبة' : 'Excellent level'}</span>
          </div>
        </div>

      </div>

      {/* Main performance charts structure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Chart Card 1: Monthly progression */}
        <div className="p-4 md:p-6 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-white text-xs md:text-sm">{t.gradeTrend}</h4>
              <p className="text-[10px] text-neutral-400 mt-0.5">{lang === 'ar' ? 'منحنى تطور الأداء والدرجات للطلاب في مادة الفيزياء والرياضيات' : 'Interactive grade curves across physics & mathematics classes'}</p>
            </div>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>

          <div className="h-[240px] md:h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gradeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="mathGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="physicsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={themeGridColor} vertical={false} />
                <XAxis dataKey="name" stroke={themeTextColor} fontSize={10} tickLine={false} />
                <YAxis stroke={themeTextColor} fontSize={10} tickLine={false} domain={[60, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? 'rgba(10, 10, 10, 0.95)' : '#ffffff', 
                    borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : '#e2e8f0',
                    color: isDarkMode ? '#f8fafc' : '#1e293b',
                    fontSize: '11px',
                    borderRadius: '12px',
                    backdropFilter: isDarkMode ? 'blur(12px)' : 'none'
                  }}
                />
                <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Area type="monotone" name={lang === 'ar' ? 'الرياضيات' : 'Mathematics'} dataKey="math" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#mathGrad)" />
                <Area type="monotone" name={lang === 'ar' ? 'الفيزياء' : 'Physics'} dataKey="physics" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#physicsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart Card 2: Skill breakdown details */}
        <div className="p-4 md:p-6 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-white text-xs md:text-sm">{t.skillsBreakdown}</h4>
              <p className="text-[10px] text-neutral-400 mt-0.5">{lang === 'ar' ? 'مقارنة تقييم المهارات الفردية للطالب مع المعدل العام لمنصة نُخبة' : 'Comparison of individual subject scores against active school averages'}</p>
            </div>
            <BookOpen className="w-4 h-4 text-cyan-400" />
          </div>

          <div className="h-[240px] md:h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={themeGridColor} vertical={false} />
                <XAxis dataKey="name" stroke={themeTextColor} fontSize={10} tickLine={false} />
                <YAxis stroke={themeTextColor} fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? 'rgba(10, 10, 10, 0.95)' : '#ffffff', 
                    borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : '#e2e8f0',
                    color: isDarkMode ? '#f8fafc' : '#1e293b',
                    fontSize: '11px',
                    borderRadius: '12px',
                    backdropFilter: isDarkMode ? 'blur(12px)' : 'none'
                  }}
                />
                <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Bar name={lang === 'ar' ? 'التقييم الفردي' : 'Your Score'} dataKey="score" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={16} />
                <Bar name={lang === 'ar' ? 'متوسط الطلاب' : 'Class Average'} dataKey="studentsAvg" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Periodic evaluations progress card */}
      <div className="p-4 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-md">
        <h4 className="font-bold text-white text-xs md:text-sm mb-3">{t.performanceReport}</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 divide-y md:divide-y-0 md:divide-x border-white/10 divide-white/10">
          
          <div className="py-2 md:py-0 md:px-4">
            <span className="text-[10px] text-neutral-400 font-bold block mb-1">{lang === 'ar' ? 'التقييم الدوري الشامل' : 'Weekly Cumulative Evaluation'}</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-emerald-400">{t.excellent}</span>
              <span className="text-xs text-neutral-400">(A+ Standard)</span>
            </div>
            <p className="text-[11px] text-neutral-400 mt-1.5 leading-relaxed">
              {lang === 'ar' 
                ? 'يظهر الطالب التزاماً فائقاً في الواجبات مع دقة عالية بالحل وتفاعل مستمر بالسبورة مع معلمه.' 
                : 'Student displays extraordinary homework diligence and deep conceptual logical reasoning.'}
            </p>
          </div>

          <div className="py-2.5 md:py-0 md:px-6">
            <span className="text-[10px] text-neutral-400 font-bold block mb-1">{lang === 'ar' ? 'أسرع مادة تطوراً' : 'Most Improved Subject'}</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-indigo-400">{lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics'}</span>
              <span className="text-xs text-emerald-400 font-extrabold flex items-center gap-0.5">↑ 24% <ArrowUpRight className="w-3.5 h-3.5" /></span>
            </div>
            <p className="text-[11px] text-neutral-400 mt-1.5 leading-relaxed">
              {lang === 'ar' 
                ? 'ارتفعت علامات الاختبارات والواجبات الفرعية من مستوى جيد جداً إلى مستوى ممتاز ومثالي بالكامل.' 
                : 'Physics grades improved significantly, jumping from intermediate levels into top-tier brackets.'}
            </p>
          </div>

          <div className="py-2.5 md:py-0 md:px-6">
            <span className="text-[10px] text-neutral-400 font-bold block mb-1">{lang === 'ar' ? 'التوجيهات والأهداف الأسبوعية' : 'Instructor Weekly Advice'}</span>
            <div className="flex items-center gap-2 text-neutral-200">
              <span className="text-xs font-semibold">{lang === 'ar' ? 'الاستعداد لاختبار الفصل القادم' : 'Prepare for Newton Exam'}</span>
            </div>
            <p className="text-[11px] text-neutral-400 mt-1.5 leading-relaxed">
              {lang === 'ar' 
                ? 'نوصي بـ 15 دقيقة مراجعة إضافية يومية لقوانين نيوتن وحفظ السبورة التفاعلية للمراجعة أوفلاين.' 
                : 'Spend 15 minutes reviewing Newton\'s structural theorems. Download the shared board snapshot for offline revision.'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
