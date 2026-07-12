/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Check, X, Award, HelpCircle, FilePlus2, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Homework, HomeworkQuestion, AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface HomeworkSystemProps {
  lang: 'ar' | 'en';
  userRole: 'student' | 'teacher';
  onAddLog: (log: string) => void;
}

export default function HomeworkSystem({ lang, userRole, onAddLog }: HomeworkSystemProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Pre-seed some homework assignments
  const initialHomeworkList: Homework[] = [
    {
      id: 'hw-1',
      title: lang === 'ar' ? 'الواجب المتقدم في قوانين نيوتن والفيزياء' : 'Newtonian Physics & Forces Assignment',
      subject: lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics',
      dueDate: '2026-07-20',
      status: 'assigned',
      maxScore: 3,
      questions: [
        {
          id: 'q-1',
          question: lang === 'ar' ? 'ما هو القانون الثاني لنيوتن في الحركة؟' : "What is Newton's Second Law of Motion?",
          options: [
            'F = m * a (القوة تساوي الكتلة في التسارع)',
            'E = m * c² (الطاقة تساوي الكتلة في مربع سرعة الضوء)',
            'V = I * R (الجهد يساوي التيار في المقاومة)',
            'P = F / A (الضغط يساوي القوة على المساحة)'
          ],
          correctAnswerIndex: 0,
          explanation: lang === 'ar' 
            ? 'القوة (F) المؤثرة على جسم تساوي حاصل ضرب كتلة هذا الجسم (m) في تسارعه (a) كما تنص معادلة نيوتن الأساسية للحركة.' 
            : 'The force F acting on an object is equal to its mass m multiplied by its acceleration a.'
        },
        {
          id: 'q-2',
          question: lang === 'ar' ? 'إذا كانت كتلة جسم 5 كجم والتسارع 3 م/ث²، فما هي القوة المؤثرة؟' : 'If an object has a mass of 5kg and is accelerating at 3 m/s², what is the net force?',
          options: [
            '1.6 N',
            '8 N',
            '15 N (نيوتن)',
            '45 N'
          ],
          correctAnswerIndex: 2,
          explanation: lang === 'ar'
            ? 'بتطبيق القانون الثاني لنيوتن: F = m * a = 5 كجم * 3 م/ث² = 15 نيوتن.'
            : 'Using Newton\'s second law: F = m * a = 5kg * 3m/s² = 15 Newtons.'
        },
        {
          id: 'q-3',
          question: lang === 'ar' ? 'ما هي القوة التي تقاوم الحركة دائماً وتنشأ بين أسطح الأجسام المتلامسة؟' : 'Which force always opposes motion and arises between contacting surfaces?',
          options: [
            lang === 'ar' ? 'قوة الجاذبية' : 'Gravity Force',
            lang === 'ar' ? 'قوة الاحتكاك' : 'Frictional Force',
            lang === 'ar' ? 'قوة الشد' : 'Tension Force',
            lang === 'ar' ? 'قوة الطرد المركزي' : 'Centrifugal Force'
          ],
          correctAnswerIndex: 1,
          explanation: lang === 'ar'
            ? 'قوة الاحتكاك تنشأ دائماً عكس اتجاه حركة الأجسام المتلامسة لتقاوم حركتها.'
            : 'Friction always acts in the direction opposite to the relative motion of the contacting surfaces.'
        }
      ]
    },
    {
      id: 'hw-2',
      title: lang === 'ar' ? 'المصفوفات والمعادلات الخطية' : 'Linear Algebra & Matrices',
      subject: lang === 'ar' ? 'الرياضيات' : 'Advanced Mathematics',
      dueDate: '2026-07-24',
      status: 'assigned',
      maxScore: 2,
      questions: [
        {
          id: 'q-4',
          question: lang === 'ar' ? 'ما هي قيمة محدد مصفوفة الوحدة ذات الحجم 2x2؟' : 'What is the determinant of a 2x2 Identity Matrix?',
          options: [
            '0',
            '1',
            '-1',
            '2'
          ],
          correctAnswerIndex: 1,
          explanation: lang === 'ar' ? 'محدد أي مصفوفة وحدة يساوي دائماً 1.' : 'The determinant of any Identity Matrix is always 1.'
        },
        {
          id: 'q-5',
          question: lang === 'ar' ? 'هل يمكن ضرب مصفوفتين بحجم (3x2) و (2x4)؟' : 'Is it possible to multiply a 3x2 matrix by a 2x4 matrix?',
          options: [
            lang === 'ar' ? 'نعم، والنتيجة مصفوفة بحجم 3x4' : 'Yes, yielding a 3x4 matrix',
            lang === 'ar' ? 'لا، لأن عدد الصفوف غير متطابق' : 'No, rows are incompatible',
            lang === 'ar' ? 'نعم، والنتيجة مصفوفة بحجم 2x2' : 'Yes, yielding a 2x2 matrix',
            lang === 'ar' ? 'لا، لعدم توفر مصفوفة مربعة' : 'No, matrices must be square'
          ],
          correctAnswerIndex: 0,
          explanation: lang === 'ar'
            ? 'عملية الضرب ممكنة لأن عدد أعمدة الأولى (2) يساوي عدد صفوف الثانية (2)، والنتيجة لها أبعاد صفوف الأولى وأعمدة الثانية (3x4).'
            : 'Yes, multiplication is valid because columns of the first (2) equals rows of the second (2). Result size is 3x4.'
        }
      ]
    }
  ];

  const [homeworkList, setHomeworkList] = useState<Homework[]>(() => {
    const saved = localStorage.getItem('nokhba_homework_data');
    return saved ? JSON.parse(saved) : initialHomeworkList;
  });

  const [selectedHomework, setSelectedHomework] = useState<Homework | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showGradingResults, setShowGradingResults] = useState(false);

  // Teacher Homework Creation states
  const [newHwTitle, setNewHwTitle] = useState('');
  const [newHwSubject, setNewHwSubject] = useState(lang === 'ar' ? 'علم الفيزياء' : 'Modern Physics');
  const [newHwQuestionText, setNewHwQuestionText] = useState('');
  const [newHwOpt1, setNewHwOpt1] = useState('');
  const [newHwOpt2, setNewHwOpt2] = useState('');
  const [newHwOpt3, setNewHwOpt3] = useState('');
  const [newHwOpt4, setNewHwOpt4] = useState('');
  const [newHwCorrectIndex, setNewHwCorrectIndex] = useState(0);
  const [newHwExplanation, setNewHwExplanation] = useState('');

  const handleSelectHomework = (hw: Homework) => {
    setSelectedHomework(hw);
    setSelectedAnswers({});
    setShowGradingResults(false);
  };

  const handleOptionSelect = (questionId: string, optionIndex: number) => {
    if (showGradingResults) return; // Prevent changing after submission
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Submit and automatically grade!
  const handleSubmitHomework = () => {
    if (!selectedHomework) return;

    // Check if all questions are answered
    const unanswered = selectedHomework.questions.filter((q) => selectedAnswers[q.id] === undefined);
    if (unanswered.length > 0) {
      triggerToast(lang === 'ar' ? 'يرجى الإجابة على جميع الأسئلة قبل تسليم الواجب!' : 'Please answer all questions before submitting!');
      return;
    }

    // Calculate score
    let score = 0;
    selectedHomework.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswerIndex) {
        score += 1;
      }
    });

    // Save submission state to homeworkList
    const updated = homeworkList.map((hw) => {
      if (hw.id === selectedHomework.id) {
        return {
          ...hw,
          status: 'graded' as const,
          score,
          studentAnswers: selectedHomework.questions.map((q) => selectedAnswers[q.id])
        };
      }
      return hw;
    });

    setHomeworkList(updated);
    localStorage.setItem('nokhba_homework_data', JSON.stringify(updated));
    setShowGradingResults(true);

    // Trigger congratulations confetti if perfect grade
    if (score === selectedHomework.questions.length) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      onAddLog(lang === 'ar' ? `تم تسليم الواجب بنجاح بامتياز: علامة كاملة ${score}/${selectedHomework.questions.length}!` : `Homework submitted with 100% perfect grade: ${score}/${selectedHomework.questions.length}!`);
    } else {
      onAddLog(lang === 'ar' ? `تم تسليم وتصحيح الواجب تلقائياً. النتيجة: ${score}/${selectedHomework.questions.length}` : `Homework graded automatically. Score: ${score}/${selectedHomework.questions.length}`);
    }
  };

  // Teacher: Add new homework assignment
  const handleCreateHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHwTitle.trim() || !newHwQuestionText.trim() || !newHwOpt1.trim() || !newHwOpt2.trim()) {
      triggerToast(lang === 'ar' ? 'يرجى تعبئة الحقول الأساسية لإنشاء الواجب!' : 'Please fill in basic fields to create assignment!');
      return;
    }

    const newQuestion: HomeworkQuestion = {
      id: `q-${Date.now()}`,
      question: newHwQuestionText,
      options: [newHwOpt1, newHwOpt2, newHwOpt3 || 'N/A', newHwOpt4 || 'N/A'],
      correctAnswerIndex: newHwCorrectIndex,
      explanation: newHwExplanation || (lang === 'ar' ? 'تم التصحيح والتحقق تلقائياً.' : 'Verified automatically.')
    };

    const newHw: Homework = {
      id: `hw-${Date.now()}`,
      title: newHwTitle,
      subject: newHwSubject,
      dueDate: new Date(Date.now() + 3600000 * 24 * 7).toISOString().split('T')[0],
      status: 'assigned',
      questions: [newQuestion],
      maxScore: 1
    };

    const updated = [newHw, ...homeworkList];
    setHomeworkList(updated);
    localStorage.setItem('nokhba_homework_data', JSON.stringify(updated));

    // Reset inputs
    setNewHwTitle('');
    setNewHwQuestionText('');
    setNewHwOpt1('');
    setNewHwOpt2('');
    setNewHwOpt3('');
    setNewHwOpt4('');
    setNewHwExplanation('');
    
    onAddLog(lang === 'ar' ? `تم نشر واجب منزلي جديد بنجاح: ${newHw.title}` : `Published new assignment: ${newHw.title}`);
  };

  return (
    <div id="homework-system-root" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Homework assignments selection queue list */}
      <div className="rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-4 shadow-xl flex flex-col h-fit">
        <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5 border-b border-white/10 pb-3 mb-4">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          {lang === 'ar' ? 'قائمة الواجبات المدرسية المتاحة' : 'Your Homework Assignments'}
        </h3>

        <div className="space-y-3">
          {homeworkList.map((hw) => {
            const isSelected = selectedHomework?.id === hw.id;
            return (
              <div
                key={hw.id}
                onClick={() => handleSelectHomework(hw)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2.5 ${
                  isSelected
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/10 text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className={`font-bold text-xs ${isSelected ? 'text-cyan-400' : 'text-neutral-200'}`}>
                    {hw.title}
                  </h4>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    hw.status === 'graded' 
                      ? 'bg-emerald-550/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-amber-550/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {hw.status === 'graded' ? (lang === 'ar' ? 'مكتمل' : 'Graded') : (lang === 'ar' ? 'مطلوب' : 'Assigned')}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-neutral-400">
                  <span className="font-semibold">{hw.subject}</span>
                  <span>{lang === 'ar' ? 'تاريخ التسليم:' : 'Due:'} {hw.dueDate}</span>
                </div>

                {hw.status === 'graded' && hw.score !== undefined && (
                  <div className="mt-1 flex items-center gap-1.5 border-t pt-2 border-white/10 text-xs font-bold text-cyan-400">
                    <Award className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'علامتك التلقائية:' : 'Score:'} {hw.score} / {hw.maxScore}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Teacher actions to create custom homework */}
        {userRole === 'teacher' && (
          <div className="mt-6 border-t border-white/10 pt-6">
            <h4 className="font-bold text-xs text-white flex items-center gap-1.5 mb-3.5">
              <FilePlus2 className="w-4 h-4 text-cyan-400" />
              {t.createHomework}
            </h4>
            
            <form onSubmit={handleCreateHomework} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] text-neutral-400 font-bold mb-1">{lang === 'ar' ? 'عنوان الواجب' : 'Assignment Title'}</label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'ar' ? 'أدخل اسم الواجب المخصص...' : 'e.g., Electrostatics Quiz'}
                  value={newHwTitle}
                  onChange={(e) => setNewHwTitle(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-2 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 font-bold mb-1">{lang === 'ar' ? 'السؤال الرئيسي' : 'Question text'}</label>
                <textarea
                  required
                  rows={2}
                  placeholder={lang === 'ar' ? 'اكتب سؤال الخيارات هنا...' : 'Write the question here...'}
                  value={newHwQuestionText}
                  onChange={(e) => setNewHwQuestionText(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-2 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              {/* Options */}
              <div className="space-y-1.5">
                <input
                  type="text"
                  required
                  placeholder={lang === 'ar' ? 'الخيار الأول (الصحيح)' : 'Correct option (Index 0)'}
                  value={newHwOpt1}
                  onChange={(e) => setNewHwOpt1(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-1.5 text-white"
                />
                <input
                  type="text"
                  required
                  placeholder={lang === 'ar' ? 'الخيار الثاني الخاطئ' : 'Wrong option 2'}
                  value={newHwOpt2}
                  onChange={(e) => setNewHwOpt2(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-1.5 text-white"
                />
                <input
                  type="text"
                  placeholder={lang === 'ar' ? 'الخيار الثالث الخاطئ (اختياري)' : 'Wrong option 3 (Optional)'}
                  value={newHwOpt3}
                  onChange={(e) => setNewHwOpt3(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-1.5 text-white"
                />
                <input
                  type="text"
                  placeholder={lang === 'ar' ? 'الخيار الرابع الخاطئ (اختياري)' : 'Wrong option 4 (Optional)'}
                  value={newHwOpt4}
                  onChange={(e) => setNewHwOpt4(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-1.5 text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 font-bold mb-1">{lang === 'ar' ? 'رقم الخيار الصحيح (0-3)' : 'Correct Option Index (0 to 3)'}</label>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={newHwCorrectIndex}
                  onChange={(e) => setNewHwCorrectIndex(parseInt(e.target.value) || 0)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-1.5 text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 font-bold mb-1">{lang === 'ar' ? 'الشرح الأكاديمي والحل النموذجي' : 'Academic Explanation'}</label>
                <input
                  type="text"
                  placeholder={lang === 'ar' ? 'لماذا هذه الإجابة صحيحة؟' : 'Why is this correct?'}
                  value={newHwExplanation}
                  onChange={(e) => setNewHwExplanation(e.target.value)}
                  className="w-full rounded-lg bg-black/60 border border-white/10 p-1.5 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-lg transition-all text-xs cursor-pointer shadow-lg shadow-cyan-500/10"
              >
                {lang === 'ar' ? 'نشر الواجب للطلاب فورا' : 'Publish to Student'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Main Homework Interactive Sandbox Display Frame */}
      <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-4 md:p-6 shadow-xl flex flex-col justify-between">
        
        {selectedHomework ? (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="border-b border-white/10 pb-4 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-base md:text-lg font-bold text-white">
                  {selectedHomework.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'ar' ? 'المادة الدراسية:' : 'Subject:'} <strong className="text-cyan-400">{selectedHomework.subject}</strong> • {lang === 'ar' ? 'الأسئلة:' : 'Questions:'} <strong>{selectedHomework.questions.length}</strong>
                </p>
              </div>

              {/* Status Banner */}
              {selectedHomework.status === 'graded' && (
                <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                  {t.homeworkCompleted}
                </div>
              )}
            </div>

            {/* Questions list */}
            <div className="space-y-6">
              {selectedHomework.questions.map((q, qIdx) => {
                const answerIndex = selectedAnswers[q.id];
                const isGraded = selectedHomework.status === 'graded';
                const originalStudentAnswer = selectedHomework.studentAnswers?.[qIdx];
                const activeAnswer = isGraded ? originalStudentAnswer : answerIndex;

                return (
                  <div key={q.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                    <h4 className="font-bold text-xs md:text-sm text-white flex items-start gap-2">
                      <span className="bg-white/10 text-cyan-400 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border border-white/10">
                        {qIdx + 1}
                      </span>
                      {q.question}
                    </h4>

                    {/* Options list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1.5">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = activeAnswer === optIdx;
                        const isCorrect = q.correctAnswerIndex === optIdx;
                        
                        let optStyle = 'border-white/5 bg-white/[0.01] text-neutral-300 hover:border-cyan-500/20';
                        if (isChosen) {
                          if (isGraded) {
                            optStyle = isCorrect 
                              ? 'bg-emerald-500/15 border-emerald-500/55 text-emerald-300'
                              : 'bg-rose-500/15 border-rose-500/55 text-rose-300';
                          } else {
                            optStyle = 'bg-gradient-to-r from-cyan-500 to-blue-600 border-transparent text-white';
                          }
                        } else if (isGraded && isCorrect) {
                          // Show the correct answer anyway if graded
                          optStyle = 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400';
                        }

                        return (
                          <div
                            key={optIdx}
                            onClick={() => handleOptionSelect(q.id, optIdx)}
                            className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all flex items-center justify-between gap-2.5 ${optStyle}`}
                          >
                            <span>{opt}</span>

                            {isGraded && (
                              <span className="flex-shrink-0">
                                {isCorrect ? (
                                  <Check className="w-4 h-4 text-emerald-500" />
                                ) : isChosen ? (
                                  <X className="w-4 h-4 text-rose-500" />
                                ) : null}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanation if graded */}
                    {isGraded && (
                      <div className="mt-3.5 bg-black/40 p-3 rounded-lg text-[11px] leading-relaxed border-l-2 border-cyan-400 text-neutral-400">
                        <strong className="text-cyan-400 flex items-center gap-1 mb-1">
                          <HelpCircle className="w-3.5 h-3.5" />
                          {t.explanation}
                        </strong>
                        {q.explanation}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

            {/* Bottom Actions for Submission */}
            {selectedHomework.status !== 'graded' && (
              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={handleSubmitHomework}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-cyan-500/10 transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {t.submitHomework}
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-12 text-neutral-500">
            <BookOpen className="w-12 h-12 stroke-1 opacity-50 mb-4 text-cyan-400 animate-pulse" />
            <h4 className="font-bold text-neutral-200 text-base">{lang === 'ar' ? 'حدد واجباً من القائمة للبدء' : 'Select homework from the left panel'}</h4>
            <p className="text-xs text-neutral-500 mt-1 max-w-sm leading-relaxed">
              {lang === 'ar' ? 'اختر أي واجب دراسي متاح لحله والتفاعل معه والحصول على تقييم فوري وتصحيح تلقائي كامل.' : 'Choose any available assignment to practice auto-grading and review logic solutions.'}
            </p>
          </div>
        )}

        {/* Floating Toast Notification */}
        {toastMsg && (
          <div className="absolute bottom-4 left-4 right-4 bg-neutral-950/95 border border-cyan-500/30 text-white px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md z-50 flex items-center gap-2.5 animate-slide-up text-xs">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="flex-grow">{toastMsg}</span>
          </div>
        )}

      </div>

    </div>
  );
}
