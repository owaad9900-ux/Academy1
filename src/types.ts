/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'ar' | 'en';
export type UserRole = 'student' | 'teacher';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  grade?: string; // Student grade
  subject?: string; // Teacher subject specialism
  rating?: number; // Teacher rating
  studentsCount?: number; // Teacher student count
}

export interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  teacherId: string;
  teacherName: string;
  subject: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  price: number;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
}

export interface HomeworkQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Homework {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  questions: HomeworkQuestion[];
  status: 'assigned' | 'submitted' | 'graded';
  score?: number;
  maxScore: number;
  studentAnswers?: number[];
  teacherFeedback?: string;
}

export interface PerformanceMetric {
  month: string;
  homeworkScore: number;
  attendanceRate: number;
  whiteboardParticipation: number;
  averageGrade: number;
}

export interface OfflineAction {
  id: string;
  type: 'book_session' | 'submit_homework' | 'send_message' | 'save_whiteboard';
  payload: any;
  timestamp: number;
}

export const AR_TRANSLATIONS = {
  // Common
  appName: "منصة نُخبة",
  appSubtitle: "المنصة الذكية للتعليم الخصوصي المتميز",
  student: "طالب",
  teacher: "معلّم",
  logout: "تسجيل الخروج",
  welcome: "مرحباً بك،",
  role: "الدور",
  email: "البريد الإلكتروني",
  password: "كلمة المرور",
  fullName: "الاسم الكامل",
  subject: "المادة الدراسية",
  gradeLevel: "الصف الدراسي",
  submit: "إرسال",
  cancel: "إلغاء",
  save: "حفظ",
  delete: "حذف",
  status: "الحالة",
  date: "التاريخ",
  time: "الوقت",
  price: "السعر",
  actions: "الإجراءات",
  online: "متصل بالإنترنت",
  offline: "غير متصل (الحفظ محلي)",
  syncing: "جاري مزامنة البيانات محلياً...",
  syncSuccess: "تمت المزامنة بنجاح مع السيرفر الرئيسي!",
  offlineModeDesc: "التغييرات ستُحفظ محلياً وتُرفع تلقائياً عند عودة الاتصال",
  loadIndicator: "نشاط المنصة الحالي: 142,520 طالب متصل الآن | زمن الاستجابة: 8ms | استقرار: 100%",

  // Login Screen
  login: "تسجيل الدخول",
  signUp: "إنشاء حساب جديد",
  chooseRole: "اختر نوع الحساب للمتابعة",
  studentDescription: "ابحث عن نخبة المعلمين، احجز حصصك، وتعلم بطرق تفاعلية مبتكرة.",
  teacherDescription: "أدر فصولك الدراسية، صحح الواجبات تلقائياً، وتواصل مع طلابك بكفاءة عالية.",
  haveAccount: "لديك حساب بالفعل؟ سجل دخولك",
  noAccount: "ليس لديك حساب؟ أنشئ حساباً الآن",
  loginSuccess: "تم تسجيل الدخول بنجاح! مرحباً بك في نخبة.",
  signUpSuccess: "تم إنشاء حسابك بنجاح! يمكنك الآن استكشاف المنصة.",
  demoNotice: "اضغط على أيقونة تبديل الأدوار في الأعلى لاحقاً لتجربة كلا الواجهتين.",

  // Whiteboard
  whiteboardTitle: "السبورة الرقمية التفاعلية المشتركة",
  whiteboardSubtitle: "ارسم واكتب مع معلمك بشكل متزامن وفوري",
  drawMode: "قلم",
  eraseMode: "ممحاة",
  clearCanvas: "مسح السبورة",
  brushSize: "حجم الخط",
  color: "اللون",
  rect: "مستطيل",
  circle: "دائرة",
  line: "خط",
  saveWhiteboard: "حفظ كصورة",
  whiteboardSyncing: "مشاركة فورية نشطة",

  // Live Stream & Recording
  liveStreamTitle: "البث المباشر والحصص الافتراضية",
  liveStreamDesc: "مؤتمرات فيديو بجودة فائقة السرعة مع ميزة مشاركة الشاشة وتسجيل الحصة",
  startStream: "بدء البث المباشر",
  stopStream: "إنهاء البث",
  mic: "الميكروفون",
  camera: "الكاميرا",
  shareScreen: "مشاركة الشاشة",
  recordingState: "تسجيل الحصة",
  recordingActive: "جاري التسجيل الآن...",
  recordSession: "بدء التسجيل",
  stopRecord: "إيقاف التسجيل",
  savedRecordings: "تسجيلات الحصص السابقة",
  playbackRecording: "تشغيل التسجيل",
  noRecordings: "لا توجد تسجيلات محفوظة بعد.",

  // Chat
  chatTitle: "التواصل الفوري الآمن",
  chatPlaceholder: "اكتب رسالتك هنا للتواصل المباشر...",
  chatWelcome: "مرحباً بك في غرف المحادثة الفورية الفائقة السرعة. اسأل معلمك أو تواصل مع طلابك.",
  onlineTeachers: "المعلمون المتصلون",
  onlineStudents: "الطلاب المتصلون",
  typing: "جاري الكتابة...",

  // Booking System
  bookingTitle: "حجز موعد حصة جديدة",
  bookNow: "احجز حصتك الآن",
  selectSubject: "اختر المادة الدراسية",
  selectTeacher: "اختر المعلم المناسب لك",
  availableSlots: "الأوقات المتاحة",
  paymentDetails: "بوابة الدفع الآمنة المدمجة",
  cardNumber: "رقم البطاقة الائتمانية",
  cardExpiry: "تاريخ الانتهاء",
  cardCvv: "الرمز السري (CVV)",
  payAndBook: "تأكيد الدفع والحجز الآمن",
  bookingSuccess: "تم حجز الحصة بنجاح وإرسال إشعار تأكيد للمعلم والبريد الإلكتروني!",
  noBookings: "لا توجد حصص محجوزة حالياً.",
  upcomingClasses: "حصصك القادمة",
  totalPaid: "إجمالي المدفوعات",

  // Homework System
  homeworkTitle: "الواجبات المنزلية والتصحيح التلقائي",
  homeworkDesc: "حل الواجبات واحصل على تقييم وتصحيح تفصيلي فوري بلمح البصر",
  questionsCount: "عدد الأسئلة",
  score: "الدرجة",
  submitHomework: "تسليم الواجب والحصول على النتيجة",
  homeworkCompleted: "أحسنت! تم تصحيح الواجب تلقائياً بالكامل.",
  correct: "إجابة صحيحة",
  incorrect: "إجابة خاطئة",
  explanation: "الشرح الأكاديمي للحل:",
  createHomework: "إنشاء واجب منزلي جديد (للمعلم)",
  homeworkCreatedSuccess: "تم نشر الواجب الجديد للطلاب بنجاح!",

  // Student Performance & Evaluation
  performanceTitle: "لوحة تتبع التقدم والتحليلات التعليمية",
  academicProgress: "مؤشر التقدم الأكاديمي العام",
  performanceReport: "تقرير تقييم الأداء الدوري",
  gradeTrend: "منحنى تطور الدرجات والتحصيل",
  participationRate: "معدل المشاركة في السبورة التفاعلية",
  attendanceRate: "نسبة حضور الحصص المباشرة",
  skillsBreakdown: "تقييم المهارات والمواد الدراسية",
  excellent: "ممتاز",
  good: "جيد جداً",
  average: "متوسط",
  improveNeeded: "بحاجة لتحسين",

  // Teacher Dashboard Extras
  myStudents: "قائمة الطلاب المسجلين",
  pendingBookings: "طلبات الحجز الواردة",
  payoutHistory: "سجل الأرباح والمدفوعات المستلمة",
  confirmBooking: "قبول الحصة",
  rejectBooking: "رفض الحصة",
  revenueSummary: "ملخص الأرباح الأسبوعية",
  activeClassesCount: "الفصول الدراسية النشطة",

  // Notifications
  notificationAlert: "التنبيهات المخصصة والبريد الإلكتروني",
  emailSentSimulator: "محاكاة إرسال بريد إلكتروني إلى:",
  viewLogs: "سجل العمليات والشبكة"
};

export const EN_TRANSLATIONS: typeof AR_TRANSLATIONS = {
  // Common
  appName: "Nokhba Platform",
  appSubtitle: "Intelligent Platform for Elite Tutoring",
  student: "Student",
  teacher: "Teacher",
  logout: "Logout",
  welcome: "Welcome,",
  role: "Role",
  email: "Email Address",
  password: "Password",
  fullName: "Full Name",
  subject: "Subject",
  gradeLevel: "Grade Level",
  submit: "Submit",
  cancel: "Cancel",
  save: "Save",
  delete: "Delete",
  status: "Status",
  date: "Date",
  time: "Time",
  price: "Price",
  actions: "Actions",
  online: "Connected Online",
  offline: "Offline Mode (Local)",
  syncing: "Synchronizing data locally...",
  syncSuccess: "Synced successfully with master cloud server!",
  offlineModeDesc: "Changes are saved locally and synced automatically when back online",
  loadIndicator: "Platform Load: 142,520 active students online | Response: 8ms | Stability: 100%",

  // Login Screen
  login: "Login",
  signUp: "Create New Account",
  chooseRole: "Select account type to proceed",
  studentDescription: "Find elite teachers, book video sessions, and learn interactively.",
  teacherDescription: "Manage your digital classrooms, auto-grade homework, and chat with students.",
  haveAccount: "Already have an account? Login",
  noAccount: "Don't have an account? Sign up now",
  loginSuccess: "Logged in successfully! Welcome to Nokhba.",
  signUpSuccess: "Account created successfully! Explore the platform.",
  demoNotice: "Click the role toggle at the top bar later to preview both perspectives.",

  // Whiteboard
  whiteboardTitle: "Interactive Collaborative Whiteboard",
  whiteboardSubtitle: "Draw and write with your tutor synchronously in real-time",
  drawMode: "Pen",
  eraseMode: "Eraser",
  clearCanvas: "Clear Board",
  brushSize: "Brush Size",
  color: "Color",
  rect: "Rectangle",
  circle: "Circle",
  line: "Line",
  saveWhiteboard: "Save Board",
  whiteboardSyncing: "Real-time sync active",

  // Live Stream & Recording
  liveStreamTitle: "Virtual Classroom & Live Stream",
  liveStreamDesc: "Ultra-fast HD video conferencing with screen share and recording capabilities",
  startStream: "Launch Live Session",
  stopStream: "End Stream",
  mic: "Microphone",
  camera: "Camera",
  shareScreen: "Share Screen",
  recordingState: "Class Recording",
  recordingActive: "Recording is live...",
  recordSession: "Start Recording",
  stopRecord: "Stop Recording",
  savedRecordings: "Previous Class Recordings",
  playbackRecording: "Play Recording",
  noRecordings: "No recordings saved yet.",

  // Chat
  chatTitle: "Secure Instant Communication",
  chatPlaceholder: "Type your message to chat instantly...",
  chatWelcome: "Welcome to the instant messaging channel. Ask questions or coordinate schedules in real-time.",
  onlineTeachers: "Active Instructors",
  onlineStudents: "Active Learners",
  typing: "Typing...",

  // Booking System
  bookingTitle: "Schedule a New Session",
  bookNow: "Book Your Class Now",
  selectSubject: "Choose Subject",
  selectTeacher: "Choose Your Instructor",
  availableSlots: "Available Timeslots",
  paymentDetails: "Integrated Safe Payment Gateway",
  cardNumber: "Credit Card Number",
  cardExpiry: "Expiry Date",
  cardCvv: "CVV Security Code",
  payAndBook: "Confirm Safe Payment & Booking",
  bookingSuccess: "Session successfully booked! Confirmation email and alerts sent to both parties.",
  noBookings: "No scheduled sessions currently.",
  upcomingClasses: "Your Scheduled Classes",
  totalPaid: "Total Spent",

  // Homework System
  homeworkTitle: "Homework Assignments & Auto-Grading",
  homeworkDesc: "Submit homework and receive comprehensive, automated grades instantly",
  questionsCount: "Questions Count",
  score: "Score",
  submitHomework: "Submit Homework for Grading",
  homeworkCompleted: "Excellent! Homework auto-graded successfully.",
  correct: "Correct Answer",
  incorrect: "Incorrect Answer",
  explanation: "Academic Explanation:",
  createHomework: "Create Homework Assignment (Teacher)",
  homeworkCreatedSuccess: "New homework assignment published to students!",

  // Student Performance & Evaluation
  performanceTitle: "Academic Performance Tracking & Analytics",
  academicProgress: "Overall Academic Progress index",
  performanceReport: "Periodic Evaluation Report",
  gradeTrend: "Grade Development Trend Curve",
  participationRate: "Whiteboard Interactive Engagement Rate",
  attendanceRate: "Live Session Attendance Rate",
  skillsBreakdown: "Skills & Subjects Performance Analysis",
  excellent: "Excellent",
  good: "Very Good",
  average: "Average",
  improveNeeded: "Needs Improvement",

  // Teacher Dashboard Extras
  myStudents: "My Registered Students",
  pendingBookings: "Incoming Booking Requests",
  payoutHistory: "Earnings & Received Payments Log",
  confirmBooking: "Approve Class",
  rejectBooking: "Decline Class",
  revenueSummary: "Weekly Revenue Summary",
  activeClassesCount: "Active Classroom Hubs",

  // Notifications
  notificationAlert: "Custom Notifications & Email Logs",
  emailSentSimulator: "Email simulator successfully dispatched to:",
  viewLogs: "System & Network Logs Monitor"
};
