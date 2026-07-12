/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Send, User, CheckCheck, Clock, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { Message, AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface ChatProps {
  lang: 'ar' | 'en';
  currentUser: { id: string; name: string; role: 'student' | 'teacher' };
  isOffline: boolean;
  onAddLog: (log: string) => void;
  offlineQueue: any[];
  addOfflineAction: (type: 'book_session' | 'submit_homework' | 'send_message' | 'save_whiteboard', payload: any) => void;
}

export default function Chat({ lang, currentUser, isOffline, onAddLog, offlineQueue, addOfflineAction }: ChatProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Active chat peer details based on current logged in user role
  const peerName = currentUser.role === 'student' ? (lang === 'ar' ? 'أ. أحمد الشافعي (معلم الفيزياء)' : 'Prof. Ahmed Al-Shafei (Physics)') : (lang === 'ar' ? 'عمر الحربي (طالب مجتهد)' : 'Omar Al-Harbi (Student)');
  const peerRole = currentUser.role === 'student' ? 'teacher' : 'student';

  // Seed initial conversations
  useEffect(() => {
    const saved = localStorage.getItem('nokhba_chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      const initial: Message[] = [
        {
          id: 'msg-1',
          senderId: 'peer',
          senderName: peerName,
          senderRole: peerRole,
          text: lang === 'ar' ? "السلام عليكم ورحمة الله. كيف حالك؟ جاهز لحصة اليوم؟" : "Hello! Hope you are doing well. Are you ready for our tutoring session today?",
          timestamp: new Date(Date.now() - 3600000 * 2).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'msg-2',
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderRole: currentUser.role,
          text: lang === 'ar' ? "وعليكم السلام يا أستاذنا العزيز. نعم جاهز تماماً، وراجعت الدرس السابق!" : "Hello Professor! Yes, absolutely ready. I reviewed the physics textbook chapter as well!",
          timestamp: new Date(Date.now() - 3600000 * 1.9).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'msg-3',
          senderId: 'peer',
          senderName: peerName,
          senderRole: peerRole,
          text: lang === 'ar' ? "رائع جداً! لقد وضعت لك واجباً صغيراً على المنصة لتقييم مستواك وتصحيحه تلقائياً." : "Splendid! I have set a small auto-graded homework for you on the platform to check understanding.",
          timestamp: new Date(Date.now() - 3600000 * 1.8).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      setMessages(initial);
      localStorage.setItem('nokhba_chat_history', JSON.stringify(initial));
    }
  }, [lang, currentUser.role, peerName, peerRole]);

  // Scroll to bottom on updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Simulated AI responses based on keywords
  const generateSimulatedReply = (userInput: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let replyText = "";
      const textLower = userInput.toLowerCase();

      if (lang === 'ar') {
        if (textLower.includes("واجب") || textLower.includes("حل")) {
          replyText = "ممتاز! نظام الواجبات لدينا يصحح تلقائياً ويعطيك تقريراً بالأخطاء والشرح الأكاديمي فور تسليمك الإجابات.";
        } else if (textLower.includes("موعد") || textLower.includes("حجز") || textLower.includes("ساعة")) {
          replyText = "يمكنك حجز حصة جديدة بسهولة من قسم حجز المواعيد واختيار الوقت المتاح، وسوف يصلني إشعار تأكيد فوري بالبريد الإلكتروني.";
        } else if (textLower.includes("رسم") || textLower.includes("سبورة")) {
          replyText = "بالتأكيد، يمكنك الرسم والكتابة على السبورة الرقمية بشكل متزامن. سأرسم لك خطة المسألة الآن.";
        } else {
          replyText = "أنا معك خطوة بخطوة. لنستعد معاً لبث الحصة ونناقش أي نقاط غير واضحة!";
        }
      } else {
        if (textLower.includes("homework") || textLower.includes("assign") || textLower.includes("grade")) {
          replyText = "Great! Our homework system auto-grades instantly and offers custom explanations upon your submission.";
        } else if (textLower.includes("book") || textLower.includes("schedule") || textLower.includes("time")) {
          replyText = "Feel free to book an available slot from the scheduling widget. I will instantly receive an automated email notification.";
        } else if (textLower.includes("draw") || textLower.includes("board") || textLower.includes("whiteboard")) {
          replyText = "Sure, the whiteboard synchronizes in real-time. I can draft the structural formulas and equations together with you.";
        } else {
          replyText = "Excellent. I am here to assist you step-by-step. Let's make the best use of our online session!";
        }
      }

      const newMsg: Message = {
        id: `msg-${Date.now()}-reply`,
        senderId: 'peer',
        senderName: peerName,
        senderRole: peerRole,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => {
        const updated = [...prev, newMsg];
        localStorage.setItem('nokhba_chat_history', JSON.stringify(updated));
        return updated;
      });
      setIsTyping(false);
      onAddLog(lang === 'ar' ? "تم تلقي رد فوري من المعلم" : "Received message response from tutor");
    }, 1500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessageContent = inputText.trim();
    setInputText('');

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      text: newMessageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (isOffline) {
      // Add to offline actions
      addOfflineAction('send_message', newMsg);
      onAddLog(lang === 'ar' ? "تم جدولة الرسالة للإرسال فور عودة الاتصال" : "Message scheduled for sync upon internet recovery");
      
      // Still show in UI locally as pending
      setMessages((prev) => [...prev, newMsg]);
    } else {
      // Direct post
      setMessages((prev) => {
        const updated = [...prev, newMsg];
        localStorage.setItem('nokhba_chat_history', JSON.stringify(updated));
        return updated;
      });
      onAddLog(lang === 'ar' ? "تم إرسال الرسالة فورا بنجاح" : "Message dispatched securely");
      generateSimulatedReply(newMessageContent);
    }
  };

  // Sync pending messages when offline toggles back
  useEffect(() => {
    if (!isOffline && offlineQueue.length > 0) {
      const messagesToSync = offlineQueue.filter(act => act.type === 'send_message');
      if (messagesToSync.length > 0) {
        onAddLog(lang === 'ar' ? "جاري إرسال الرسائل المؤجلة أوفلاين..." : "Publishing messages queued offline...");
        // Append reply to the last synchronized text
        const lastMsg = messagesToSync[messagesToSync.length - 1].payload;
        setTimeout(() => {
          generateSimulatedReply(lastMsg.text);
        }, 1000);
      }
    }
  }, [isOffline]);

  return (
    <div id="chat-interactive-widget" className="rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col h-[520px] transition-all duration-300">
      
      {/* Peer Info Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 text-cyan-400 flex items-center justify-center font-bold shadow-inner">
            {peerName.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5">
              {peerName}
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            </h4>
            <span className="text-[10px] bg-white/[0.03] border border-white/5 px-2.5 py-0.5 rounded-full text-neutral-400">
              {peerRole === 'teacher' ? t.teacher : t.student} • {lang === 'ar' ? 'متصل الآن' : 'Active'}
            </span>
          </div>
        </div>

        {/* Security badge */}
        <div className="hidden sm:flex items-center gap-1 text-[11px] text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full font-semibold border border-cyan-500/20">
          <Sparkles className="w-3.5 h-3.5" />
          {lang === 'ar' ? 'مشفر بالكامل' : 'End-to-End Secure'}
        </div>
      </div>

      {/* Chat Messages Log Panel */}
      <div className="p-4 flex-grow overflow-y-auto space-y-4 bg-black/10">
        <div className="text-center py-2">
          <p className="text-[10px] text-neutral-500 max-w-xs mx-auto">
            {t.chatWelcome}
          </p>
        </div>

        {messages.map((msg, idx) => {
          const isMe = msg.senderId === currentUser.id;
          // Check if this message was sent offline and is still pending sync
          const isPendingSync = isOffline && offlineQueue.some(act => act.payload.id === msg.id);

          return (
            <div
              key={msg.id || idx}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm text-xs leading-relaxed ${
                isMe 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-none' 
                  : 'bg-white/[0.03] text-white rounded-bl-none border border-white/5'
              }`}>
                {/* Sender Name */}
                {!isMe && (
                  <p className="font-bold text-[10px] text-cyan-400 mb-1">
                    {msg.senderName}
                  </p>
                )}
                
                <p>{msg.text}</p>
                
                {/* Meta details */}
                <div className="flex items-center justify-end gap-1.5 mt-1.5 text-[9px] text-slate-400 dark:text-slate-300 opacity-80">
                  <span>{msg.timestamp}</span>
                  {isMe && (
                    isPendingSync ? (
                      <Clock className="w-3 h-3 text-amber-500" title="Pending sync offline" />
                    ) : (
                      <CheckCheck className="w-3 h-3 text-cyan-400" />
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Real-time typing bubble */}
        {isTyping && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white/[0.03] border border-white/5 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[10px] text-neutral-450 ml-1.5 font-medium">{t.typing}</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Offline Status Warning Bar */}
      {isOffline && (
        <div className="p-2 bg-amber-500/10 text-amber-400 text-[10px] flex items-center justify-center gap-1.5 border-t border-amber-500/20">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'أنت غير متصل بالإنترنت حالياً. سيتم حفظ الرسالة محلياً وإرسالها بمجرد عودة الشبكة.' : 'You are currently offline. Messages will be queued locally for sync.'}</span>
        </div>
      )}

      {/* Input panel Form */}
      <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-black/20 flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={t.chatPlaceholder}
          className="flex-grow rounded-xl bg-black/60 border border-white/10 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
        />
        <button
          type="submit"
          className="p-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 rounded-xl shadow-lg shadow-cyan-500/10 transform active:scale-95 transition-all cursor-pointer flex items-center justify-center"
        >
          <Send className={`w-4 h-4 ${lang === 'ar' ? 'transform rotate-180' : ''}`} />
        </button>
      </form>
    </div>
  );
}
