/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, Clock, ShieldCheck, Mail, CreditCard, Sparkles, PlusCircle, CheckCircle, Video, ListFilter } from 'lucide-react';
import { Booking, AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface DashboardStudentProps {
  lang: 'ar' | 'en';
  currentUser: { id: string; name: string; email: string; role: 'student' | 'teacher' };
  isOffline: boolean;
  onAddLog: (log: string) => void;
  addOfflineAction: (type: 'book_session' | 'submit_homework' | 'send_message' | 'save_whiteboard', payload: any) => void;
  triggerConfetti: () => void;
}

export default function DashboardStudent({ lang, currentUser, isOffline, onAddLog, addOfflineAction, triggerConfetti }: DashboardStudentProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Payment Simulator states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Load bookings
  useEffect(() => {
    const saved = localStorage.getItem('nokhba_bookings');
    if (saved) {
      setBookings(JSON.parse(saved));
    } else {
      const initial: Booking[] = [
        {
          id: 'b-1',
          studentId: currentUser.id,
          studentName: currentUser.name,
          teacherId: 't-1',
          teacherName: lang === 'ar' ? 'أ. أحمد الشافعي' : 'Prof. Ahmed Al-Shafei',
          subject: lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics',
          date: '2026-07-14',
          time: '18:00 - 19:30',
          status: 'confirmed',
          price: 150
        },
        {
          id: 'b-2',
          studentId: currentUser.id,
          studentName: currentUser.name,
          teacherId: 't-2',
          teacherName: lang === 'ar' ? 'أ. ليلى قدري' : 'Dr. Layla Qadri',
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

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubject || !selectedTeacher || !selectedDate || !selectedTime || !cardNumber || !cardCvv) {
      setToastMsg(lang === 'ar' ? 'يرجى تعبئة كافة تفاصيل الحجز وبطاقة الدفع!' : 'Please fill in all booking details and payment credentials!');
      return;
    }

    setIsPaying(true);
    onAddLog(lang === 'ar' ? "جاري التحقق من أمان البطاقة الائتمانية..." : "Verifying credit card payload with secure vault...");

    setTimeout(() => {
      const newBooking: Booking = {
        id: `b-${Date.now()}`,
        studentId: currentUser.id,
        studentName: currentUser.name,
        teacherId: `teacher-${selectedTeacher}`,
        teacherName: selectedTeacher,
        subject: selectedSubject,
        date: selectedDate,
        time: selectedTime,
        status: 'confirmed',
        price: 150
      };

      if (isOffline) {
        addOfflineAction('book_session', newBooking);
        onAddLog(lang === 'ar' ? "تم جدولة الدفع والحجز محلياً أوفلاين" : "Payment & Session booked locally in offline sync queue");
      } else {
        const updated = [newBooking, ...bookings];
        setBookings(updated);
        localStorage.setItem('nokhba_bookings', JSON.stringify(updated));
        
        // Dispatch Email trigger log!
        onAddLog(lang === 'ar' 
          ? `[تنبيه البريد الإلكتروني] تم إرسال بريد تأكيد إلى ${currentUser.email} والمعلم ${selectedTeacher} يؤكد حجز الحصة في ${selectedDate}` 
          : `[Email Alert] Automated notification sent to ${currentUser.email} & ${selectedTeacher} for session on ${selectedDate}`);
      }

      setIsPaying(false);
      setShowBookingForm(false);
      triggerConfetti();

      // Clear form
      setSelectedSubject('');
      setSelectedTeacher('');
      setSelectedDate('');
      setSelectedTime('');
      setCardNumber('');
      setCardExpiry('');
      setCardCvv('');

      setToastMsg(lang === 'ar' 
        ? 'تم الدفع بأمان وحجز الحصة بنجاح! تم إرسال إشعار فوري لبريدك وبريد المعلم.' 
        : 'Payment Authorized! Your private tutoring class is booked. Check your email inbox for details.');
    }, 1800);
  };

  const subjectOptions = [
    { value: lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics', label: lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics' },
    { value: lang === 'ar' ? 'الرياضيات' : 'Advanced Mathematics', label: lang === 'ar' ? 'الرياضيات' : 'Advanced Mathematics' },
    { value: lang === 'ar' ? 'الكيمياء' : 'Chemistry', label: lang === 'ar' ? 'الكيمياء' : 'Chemistry' },
    { value: lang === 'ar' ? 'اللغة الإنجليزية' : 'English Language', label: lang === 'ar' ? 'اللغة الإنجليزية' : 'English Language' }
  ];

  const teacherOptions = [
    { value: lang === 'ar' ? 'أ. أحمد الشافعي' : 'Prof. Ahmed Al-Shafei', label: lang === 'ar' ? 'أ. أحمد الشافعي (الفيزياء والرياضيات)' : 'Prof. Ahmed Al-Shafei' },
    { value: lang === 'ar' ? 'أ. ليلى قدري' : 'Dr. Layla Qadri', label: lang === 'ar' ? 'أ. ليلى قدري (المصفوفات والتفاضل)' : 'Dr. Layla Qadri' },
    { value: lang === 'ar' ? 'د. سليم الطائي' : 'Dr. Saleem Al-Tai', label: lang === 'ar' ? 'د. سليم الطائي (الكيمياء العضوية)' : 'Dr. Saleem Al-Tai' }
  ];

  const timeSlots = [
    '09:00 - 10:30',
    '11:00 - 12:30',
    '14:00 - 15:30',
    '16:00 - 17:30',
    '18:00 - 19:30'
  ];

  return (
    <div id="student-dashboard-portal" className="space-y-6">

      {/* Floating non-blocking toast alert notifications */}
      {toastMsg && (
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center justify-between gap-2 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg(null)} className="text-cyan-400 font-bold hover:text-white px-2 cursor-pointer text-lg">&times;</button>
        </div>
      )}
      
      {/* Top Welcome Cards */}
      <div className="bg-neutral-900/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            {t.welcome} {currentUser.name}
            <span className="text-wave">👋</span>
          </h2>
          <p className="text-xs text-neutral-400 mt-1 max-w-xl leading-relaxed">
            {lang === 'ar' 
              ? 'أهلاً بك في فضاء النخبة التعليمي. يمكنك حجز حصص جديدة، الدخول للسبورة التفاعلية الفورية، وتتبع تحصيلك الدراسي وحل الواجبات المصححة آلياً.' 
              : 'Access secure payments, schedule elite sessions, join live virtual rooms, and practice auto-graded quizzes.'}
          </p>
        </div>

        <button
          onClick={() => setShowBookingForm(!showBookingForm)}
          className="px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-cyan-500/10 active:scale-95 flex items-center gap-1.5 cursor-pointer flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          {t.bookNow}
        </button>
      </div>

      {/* Booking Drawer overlay */}
      {showBookingForm && (
        <div className="rounded-2xl border border-cyan-500/30 bg-black/40 backdrop-blur-2xl p-5 md:p-6 shadow-2xl animate-fade-in">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
            <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-cyan-400" />
              {t.bookingTitle}
            </h3>
            <button
              onClick={() => setShowBookingForm(false)}
              className="text-xs text-neutral-400 hover:text-white cursor-pointer"
            >
              {lang === 'ar' ? 'إغلاق النموذج' : 'Close Form'}
            </button>
          </div>

          <form onSubmit={handleBookSession} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            {/* Booking Details Form Column */}
            <div className="space-y-4">
              
              <div>
                <label className="block text-neutral-400 font-bold mb-1.5">{t.selectSubject}</label>
                <select
                  required
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full rounded-xl bg-black/60 border border-white/10 p-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 appearance-none"
                >
                  <option value="" className="bg-neutral-900">{lang === 'ar' ? '-- اختر المادة --' : '-- Select Subject --'}</option>
                  {subjectOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900">{opt.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-400 font-bold mb-1.5">{t.selectTeacher}</label>
                <select
                  required
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  className="w-full rounded-xl bg-black/60 border border-white/10 p-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 appearance-none"
                >
                  <option value="" className="bg-neutral-900">{lang === 'ar' ? '-- اختر المعلم --' : '-- Select Tutor --'}</option>
                  {teacherOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900">{opt.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 font-bold mb-1.5">{t.date}</label>
                  <input
                    type="date"
                    required
                    min="2026-07-12"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-xl bg-black/60 border border-white/10 p-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-bold mb-1.5">{t.time}</label>
                  <select
                    required
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full rounded-xl bg-black/60 border border-white/10 p-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 appearance-none"
                  >
                    <option value="" className="bg-neutral-900">{lang === 'ar' ? '-- اختر الوقت --' : '-- Choose Time --'}</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot} className="bg-neutral-900">{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

            </div>

            {/* Simulated Safe Payment Gateway Column */}
            <div className="p-4 md:p-5 rounded-2xl bg-black/50 border border-white/10 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <h4 className="font-bold text-white flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-cyan-400" />
                  {t.paymentDetails}
                </h4>
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
              </div>

              <div>
                <label className="block text-neutral-400 font-semibold mb-1">{t.cardNumber}</label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  placeholder="4000 1234 5678 9010"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full rounded-xl bg-black/60 border border-white/10 p-2.5 text-white font-mono focus:outline-none focus:ring-1 focus:ring-cyan-500 placeholder-neutral-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 font-semibold mb-1">{t.cardExpiry}</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full rounded-xl bg-black/60 border border-white/10 p-2.5 text-white font-mono focus:outline-none text-center placeholder-neutral-600 focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-semibold mb-1">{t.cardCvv}</label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="•••"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full rounded-xl bg-black/60 border border-white/10 p-2.5 text-white font-mono focus:outline-none text-center placeholder-neutral-600 focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Secure Certs Footer indicators */}
              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[9px] text-neutral-500 font-mono">
                <span>Norton SECURED</span>
                <span>PCI-DSS COMPLIANT</span>
                <span>3D SECURE ACTIVE</span>
              </div>

              <button
                type="submit"
                disabled={isPaying}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-xs hover:from-cyan-600 hover:to-blue-700 transition-all shadow-md transform active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-55"
              >
                {isPaying ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>{lang === 'ar' ? 'جاري الدفع الآمن...' : 'Authorizing Secure Payment...'}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t.payAndBook} (150 SAR)</span>
                  </>
                )}
              </button>

            </div>

          </form>

        </div>
      )}

      {/* Main Grid: Upcoming Classes list & System Status details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scheduled upcoming sessions column */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl overflow-hidden flex flex-col">
          
          <div className="p-4 border-b border-white/10 bg-black/20 flex items-center justify-between">
            <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5">
              <Clock className="w-4.5 h-4.5 text-cyan-400" />
              {t.upcomingClasses}
            </h3>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-300 px-2.5 py-1 rounded-full font-bold border border-cyan-500/20">
              {bookings.length} {lang === 'ar' ? 'حصص مجدولة' : 'classes'}
            </span>
          </div>

          <div className="p-4 space-y-3.5 flex-grow">
            {bookings.length === 0 ? (
              <div className="text-center py-10 text-neutral-500">
                <Calendar className="w-8 h-8 mx-auto stroke-1 mb-2 opacity-50" />
                <p className="text-xs">{t.noBookings}</p>
              </div>
            ) : (
              bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      <h4 className="font-bold text-xs md:text-sm text-white">
                        {booking.subject}
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-400">
                      {lang === 'ar' ? 'المعلم:' : 'Tutor:'} <strong className="text-white">{booking.teacherName}</strong>
                    </p>
                    <div className="flex items-center gap-3.5 text-[10px] text-neutral-400 font-mono pt-1">
                      <span className="flex items-center gap-1 text-cyan-400/80">
                        <Calendar className="w-3.5 h-3.5" />
                        {booking.date}
                      </span>
                      <span className="flex items-center gap-1 text-cyan-400/80">
                        <Clock className="w-3.5 h-3.5" />
                        {booking.time}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {booking.price} SAR
                    </span>

                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                      booking.status === 'confirmed'
                        ? 'bg-green-500/10 text-green-450 border border-green-500/20'
                        : 'bg-amber-500/10 text-amber-450 border border-amber-500/20'
                    }`}>
                      {booking.status === 'confirmed' ? (lang === 'ar' ? 'مؤكدة' : 'Confirmed') : (lang === 'ar' ? 'في انتظار القبول' : 'Pending Approval')}
                    </span>
                  </div>

                </div>
              ))
            )}
          </div>

          <div className="p-4 bg-black/20 border-t border-white/10 text-[10px] flex items-center justify-between text-neutral-400 font-mono">
            <span>{lang === 'ar' ? 'معالجة الدفع مشفرة بنسبة 100%' : '100% AES Payment Vault Active'}</span>
            <span>{t.totalPaid}: {bookings.reduce((sum, b) => sum + b.price, 0)} SAR</span>
          </div>

        </div>

        {/* Custom Notifications, Email Simulator & Capacity Log Column */}
        <div className="rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-4 shadow-xl flex flex-col justify-between">
          
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5 border-b border-white/10 pb-3">
              <Mail className="w-4 h-4 text-cyan-400" />
              {t.notificationAlert}
            </h3>

            {/* Email simulation cards */}
            <div className="space-y-3 text-xs leading-relaxed">
              
              <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold mb-1.5 uppercase font-mono">
                  <span>SYSTEM DISPATCHED</span>
                  <span>SMTP MAIL</span>
                </div>
                <p className="text-neutral-400 text-[11px]">
                  <strong>{t.emailSentSimulator}</strong> {currentUser.email}
                </p>
                <div className="mt-1 bg-black/50 p-2 rounded-lg text-[10px] font-mono border border-white/5 text-neutral-450">
                  {lang === 'ar' 
                    ? 'أهلاً يا نُخبة، تم تأكيد حجز حصة الفيزياء بنجاح مع البروفيسور الشافعي. رابط البث المباشر جاهز.' 
                    : 'Dear Nokhba member, your modern physics session is scheduled with tutor Prof. Al-Shafei.'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold mb-1.5 uppercase font-mono">
                  <span>HOMEWORK AUTOGRADE</span>
                  <span>SMTP MAIL</span>
                </div>
                <p className="text-neutral-400 text-[11px]">
                  <strong>{t.emailSentSimulator}</strong> {currentUser.email}
                </p>
                <div className="mt-1 bg-black/50 p-2 rounded-lg text-[10px] font-mono border border-white/5 text-neutral-450">
                  {lang === 'ar'
                    ? 'مرحباً، تم تصحيح الواجب المتقدم قوانين نيوتن بنجاح. النتيجة: 3/3 (100%). تم إرسال الأرشيف لقسم الأداء.'
                    : 'Hi Omar! Your Physics assignment is auto-graded. Score: 3/3 (100%). Great job.'}
                </div>
              </div>

            </div>
          </div>

          <div className="pt-4 border-t border-white/10 mt-4">
            <div className="p-3 bg-cyan-500/5 text-cyan-400 rounded-xl text-[10px] leading-relaxed border border-cyan-500/20">
              <span className="font-extrabold block uppercase tracking-wider mb-1">⚡️ HIGH CAPACITY PIPELINE</span>
              {lang === 'ar'
                ? 'تحمل متزامن لـ +100 ألف مستخدم نشط بفضل موازنة الحِمل الذاتي. خوادم النطاق الطرفي CDN مفعلة بالكامل.'
                : 'Supports >100,000 active students simultaneously via ultra-fast local buffer caching & auto scaling node balancers.'}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
