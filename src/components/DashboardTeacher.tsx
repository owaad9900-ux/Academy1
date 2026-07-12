/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalendarCheck, Users, Banknote, Sparkles, Check, X, ShieldCheck, Mail, BookOpen, Clock } from 'lucide-react';
import { Booking, AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface DashboardTeacherProps {
  lang: 'ar' | 'en';
  currentUser: { id: string; name: string; email: string; role: 'student' | 'teacher' };
  isOffline: boolean;
  onAddLog: (log: string) => void;
  triggerConfetti: () => void;
}

interface RegisteredStudent {
  id: string;
  name: string;
  email: string;
  grade: string;
  attendance: string;
  homeworkStatus: string;
}

export default function DashboardTeacher({ lang, currentUser, isOffline, onAddLog, triggerConfetti }: DashboardTeacherProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;

  const [bookings, setBookings] = useState<Booking[]>([]);

  // Seed list of registered students for the teacher
  const students: RegisteredStudent[] = [
    {
      id: 'st-1',
      name: lang === 'ar' ? 'عمر الحربي' : 'Omar Al-Harbi',
      email: 'omar@nokhba.com',
      grade: 'A+ (97%)',
      attendance: '100%',
      homeworkStatus: lang === 'ar' ? 'تم تصحيح الواجب' : 'Graded (3/3)'
    },
    {
      id: 'st-2',
      name: lang === 'ar' ? 'خالد اليوسف' : 'Khaled Al-Youssef',
      email: 'khaled@nokhba.com',
      grade: 'B+ (88%)',
      attendance: '95%',
      homeworkStatus: lang === 'ar' ? 'بانتظار التسليم' : 'Assigned'
    },
    {
      id: 'st-3',
      name: lang === 'ar' ? 'سارة الشريف' : 'Sarah Al-Sharif',
      email: 'sarah@nokhba.com',
      grade: 'A (93%)',
      attendance: '100%',
      homeworkStatus: lang === 'ar' ? 'تم تصحيح الواجب' : 'Graded (2/2)'
    }
  ];

  // Load bookings
  useEffect(() => {
    const saved = localStorage.getItem('nokhba_bookings');
    if (saved) {
      setBookings(JSON.parse(saved));
    } else {
      const initial: Booking[] = [
        {
          id: 'b-1',
          studentId: 'stud-1',
          studentName: lang === 'ar' ? 'عمر الحربي' : 'Omar Al-Harbi',
          teacherId: currentUser.id,
          teacherName: currentUser.name,
          subject: lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics',
          date: '2026-07-14',
          time: '18:00 - 19:30',
          status: 'confirmed',
          price: 150
        },
        {
          id: 'b-2',
          studentId: 'stud-2',
          studentName: lang === 'ar' ? 'سارة الشريف' : 'Sarah Al-Sharif',
          teacherId: currentUser.id,
          teacherName: currentUser.name,
          subject: lang === 'ar' ? 'الرياضيات' : 'Advanced Mathematics',
          date: '2026-07-18',
          time: '16:00 - 17:30',
          status: 'pending',
          price: 180
        }
      ];
      setBookings(initial);
      localStorage.setItem('nokhba_bookings', JSON.stringify(initial));
    }
  }, [lang, currentUser.id, currentUser.name]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Approve booking request
  const handleApproveBooking = (id: string, studentName: string, date: string) => {
    const updated = bookings.map((b) => {
      if (b.id === id) {
        return { ...b, status: 'confirmed' as const };
      }
      return b;
    });
    setBookings(updated);
    localStorage.setItem('nokhba_bookings', JSON.stringify(updated));

    onAddLog(lang === 'ar' 
      ? `[موافقة الحصة] تم قبول الحصة لـ ${studentName} وإرسال إشعار تأكيد وبريد إلكتروني فوري` 
      : `[Approve Class] Session approved for ${studentName}. Confirmation email dispatched.`);
    
    triggerConfetti();
    setToastMsg(lang === 'ar' ? 'تم قبول طلب الحصة بنجاح وإشعار الطالب آلياً!' : 'Class Session approved! Notification email sent to the student.');
  };

  // Reject booking request
  const handleRejectBooking = (id: string, studentName: string) => {
    const updated = bookings.map((b) => {
      if (b.id === id) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });
    setBookings(updated);
    localStorage.setItem('nokhba_bookings', JSON.stringify(updated));

    onAddLog(lang === 'ar' 
      ? `[رفض الحصة] تم إلغاء طلب حجز الحصة لـ ${studentName}` 
      : `[Decline Class] Booking request declined for ${studentName}`);
    
    setToastMsg(lang === 'ar' ? 'تم رفض الحجز وإخطار الطالب.' : 'Booking request declined. Student notified.');
  };

  return (
    <div id="teacher-dashboard-portal" className="space-y-6">

      {/* Floating interactive toast notifications */}
      {toastMsg && (
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center justify-between gap-2 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg(null)} className="text-cyan-400 font-bold hover:text-white px-2 cursor-pointer text-lg">&times;</button>
        </div>
      )}
      
      {/* Top Welcome Title Grid */}
      <div className="bg-neutral-900/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            {t.welcome} {currentUser.name}
            <span className="text-wave">🎓</span>
          </h2>
          <p className="text-xs text-neutral-400 mt-1 max-w-xl leading-relaxed">
            {lang === 'ar' 
              ? 'مرحباً بك في لوحة تحكم المعلمين النخبة. هنا يمكنك إدارة طلبات فصولك الدراسية، تأكيد المواعيد، متابعة أداء الطلاب الأكاديمي، ونشر واجبات مصححة آلياً بالكامل.' 
              : 'Approve tutoring sessions, check active learner lists, publish homework, and track weekly safe payout receipts.'}
          </p>
        </div>

        {/* Total Class Count metric */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col items-center min-w-32">
          <span className="text-[10px] text-neutral-400 block uppercase font-bold">{t.activeClassesCount}</span>
          <span className="text-xl font-black text-cyan-400 mt-1">12 Class Hubs</span>
        </div>
      </div>

      {/* Main Control Grid panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Incoming Scheduling Bookings Control */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl overflow-hidden flex flex-col">
          
          <div className="p-4 border-b border-white/10 bg-black/20 flex items-center justify-between">
            <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5">
              <CalendarCheck className="w-5 h-5 text-cyan-400" />
              {t.pendingBookings}
            </h3>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-300 px-2.5 py-1 rounded-full font-bold border border-cyan-500/25">
              {bookings.filter(b => b.status === 'pending').length} {lang === 'ar' ? 'طلبات بانتظار الموافقة' : 'requests'}
            </span>
          </div>

          <div className="p-4 space-y-4 flex-grow">
            {bookings.length === 0 ? (
              <div className="text-center py-10 text-neutral-500">
                <Clock className="w-8 h-8 mx-auto stroke-1 mb-2 opacity-50 animate-pulse" />
                <p className="text-xs">{t.noBookings}</p>
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${b.status === 'confirmed' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                      <h4 className="font-bold text-xs md:text-sm text-white">
                        {b.subject}
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-400">
                      {lang === 'ar' ? 'الطالب:' : 'Student:'} <strong className="text-white">{b.studentName}</strong>
                    </p>
                    <div className="flex items-center gap-3.5 text-[10px] text-neutral-450 font-mono pt-1">
                      <span className="flex items-center gap-1 text-cyan-400/80">
                        <Clock className="w-3.5 h-3.5" />
                        {b.date} ({b.time})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-400 mr-2">
                      {b.price} SAR
                    </span>

                    {b.status === 'pending' ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleApproveBooking(b.id, b.studentName, b.date)}
                          className="p-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-lg transition-all cursor-pointer border border-green-500/20"
                          title={t.confirmBooking}
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </button>
                        
                        <button
                          onClick={() => handleRejectBooking(b.id, b.studentName)}
                          className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg transition-all cursor-pointer border border-rose-500/20"
                          title={t.rejectBooking}
                        >
                          <X className="w-4 h-4 stroke-[3]" />
                        </button>
                      </div>
                    ) : (
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                        b.status === 'confirmed'
                          ? 'bg-green-500/10 text-green-450 border border-green-500/20'
                          : 'bg-rose-500/10 text-rose-450 border border-rose-500/20'
                      }`}>
                        {b.status === 'confirmed' ? (lang === 'ar' ? 'مؤكدة' : 'Confirmed') : (lang === 'ar' ? 'ملغية' : 'Cancelled')}
                      </span>
                    )}
                  </div>

                </div>
              ))
            )}
          </div>
        </div>

        {/* Registered Students metrics */}
        <div className="rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5 border-b border-white/10 pb-3">
              <Users className="w-5 h-5 text-cyan-400" />
              {t.myStudents}
            </h3>

            {/* Student performance blocks */}
            <div className="space-y-3">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="font-bold text-xs text-white">
                      {student.name}
                    </h5>
                    <span className="text-[10px] text-cyan-400 font-extrabold font-mono">
                      {student.grade}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-neutral-450 font-medium">
                    <span>{student.email}</span>
                    <span>{lang === 'ar' ? 'الحضور:' : 'Attendance:'} {student.attendance}</span>
                  </div>

                  <div className="flex items-center gap-1 text-[9px] bg-black/40 px-2 py-1 rounded-lg border border-white/5 text-neutral-400">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{lang === 'ar' ? 'حالة الواجبات:' : 'Quiz:'} {student.homeworkStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secure Earning / Payout summaries */}
          <div className="pt-4 border-t border-white/10 mt-4 space-y-3">
            <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
              <Banknote className="w-4.5 h-4.5 text-cyan-400" />
              {t.payoutHistory}
            </h4>

            <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between text-xs font-mono">
              <div>
                <span className="text-neutral-500 text-[10px] font-bold block">PAYOUT TRANSFERRED</span>
                <span className="text-neutral-300 font-bold block mt-0.5">IBAN SA912000...</span>
              </div>
              <span className="text-green-400 font-extrabold">+1,450 SAR</span>
            </div>
          </div>

        </div>

      </div>

      {/* Email Alert Log Simulator for Teacher notifications */}
      <div className="p-4 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-md">
        <h4 className="font-bold text-white text-xs md:text-sm mb-3 flex items-center gap-1.5">
          <Mail className="w-4 h-4 text-cyan-400" />
          {lang === 'ar' ? 'تنبيهات البريد الإلكتروني الآمنة الموجهة للمعلم' : 'Tutor SMTP Notification Dispatches'}
        </h4>

        <div className="p-3.5 rounded-xl bg-black/30 border border-white/5 text-xs">
          <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold mb-1.5 uppercase font-mono">
            <span>SCHEDULER STATUS</span>
            <span>SMTP TRANSMITTED</span>
          </div>
          <p className="text-neutral-400">
            <strong>{t.emailSentSimulator}</strong> {currentUser.email}
          </p>
          <div className="mt-2 bg-black/50 p-2.5 rounded-lg text-[10px] font-mono border border-white/5 text-neutral-400">
            {lang === 'ar'
              ? 'مرحباً بالمعلم الفاضل، تم حجز وإجراء عملية دفع آمنة بقيمة 150 ريال من الطالب عمر الحربي لحصة علم الفيزياء. تفضل بالدخول للسبورة الرقمية لبدء التعليم.'
              : 'Dear tutor, student Omar Al-Harbi paid 150 SAR securely to reserve physics tutoring session. Access whiteboard to coordinate drafts.'}
          </div>
        </div>
      </div>

    </div>
  );
}
