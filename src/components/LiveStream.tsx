/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Video, VideoOff, Mic, MicOff, Tv, MonitorPlay, Radio, Play, Pause, Circle, ArrowRightLeft, Sparkles, LogIn, Disc, AlertTriangle } from 'lucide-react';
import { AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface LiveStreamProps {
  lang: 'ar' | 'en';
  userRole: 'student' | 'teacher';
  onAddLog: (log: string) => void;
}

interface SavedRecording {
  id: string;
  title: string;
  duration: string;
  date: string;
  url: string;
}

export default function LiveStream({ lang, userRole, onAddLog }: LiveStreamProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  
  const [isStreaming, setIsStreaming] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);
  const [micActive, setMicActive] = useState(true);
  const [screenShareActive, setScreenShareActive] = useState(false);
  
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [savedRecordings, setSavedRecordings] = useState<SavedRecording[]>([]);
  const [streamDuration, setStreamDuration] = useState(0);
  const [playbackRecording, setPlaybackRecording] = useState<SavedRecording | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [cameraPermissionError, setCameraPermissionError] = useState(false);

  // Active Stream clock
  useEffect(() => {
    let timer: any;
    if (isStreaming) {
      timer = setInterval(() => {
        setStreamDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setStreamDuration(0);
    }
    return () => clearInterval(timer);
  }, [isStreaming]);

  // Recording Clock
  useEffect(() => {
    let timer: any;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  // Load saved recordings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('nokhba_recordings');
    if (saved) {
      setSavedRecordings(JSON.parse(saved));
    } else {
      // Seed initial dummy recordings for demonstration
      const initial: SavedRecording[] = [
        {
          id: 'rec-1',
          title: lang === 'ar' ? 'حصة التفاضل والتكامل - الدرس الأول' : 'Calculus Session - Part 1',
          duration: '42:15',
          date: '2026-07-10',
          url: 'calc_part1'
        },
        {
          id: 'rec-2',
          title: lang === 'ar' ? 'مراجعة قوانين نيوتن والفيزياء الميكانيكية' : 'Newtonian Physics & Mechanics',
          duration: '58:04',
          date: '2026-07-08',
          url: 'physics_newton'
        }
      ];
      setSavedRecordings(initial);
      localStorage.setItem('nokhba_recordings', JSON.stringify(initial));
    }
  }, [lang]);

  // Start real web camera or simulate
  const handleToggleStream = async () => {
    if (isStreaming) {
      // Stop stream
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        setLocalStream(null);
      }
      setIsStreaming(false);
      setIsRecording(false);
      setPlaybackRecording(null);
      onAddLog(lang === 'ar' ? "تم إنهاء الجلسة الافتراضية" : "Virtual classroom session ended");
    } else {
      // Start stream
      setIsStreaming(true);
      setPlaybackRecording(null);
      onAddLog(lang === 'ar' ? "تم إطلاق البث المباشر للحصة بنجاح" : "Live stream session initialized");

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });
        setLocalStream(stream);
        setCameraPermissionError(false);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(err => console.log("Video auto play prevented", err));
        }
        onAddLog(lang === 'ar' ? "تم ربط الكاميرا الحقيقية والميكروفون بنجاح" : "Physical camera and mic linked successfully");
      } catch (err) {
        console.warn("Camera permissions blocked or no physical camera found, falling back to rich simulation rendering.", err);
        setCameraPermissionError(true);
        onAddLog(lang === 'ar' ? "لم يتم الكشف عن كاميرا حقيقية (تم تفعيل المحاكي التفاعلي)" : "No camera detected (interactive simulation fallback activated)");
      }
    }
  };

  // Toggle Camera inside stream
  const toggleCamera = () => {
    if (localStream) {
      localStream.getVideoTracks().forEach(track => {
        track.enabled = !cameraActive;
      });
    }
    setCameraActive(!cameraActive);
    onAddLog(lang === 'ar' ? `تم ${cameraActive ? 'إيقاف' : 'تشغيل'} الكاميرا` : `Camera toggled ${cameraActive ? 'OFF' : 'ON'}`);
  };

  // Toggle Mic inside stream
  const toggleMic = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !micActive;
      });
    }
    setMicActive(!micActive);
    onAddLog(lang === 'ar' ? `تم ${micActive ? 'كتم' : 'إلغاء كتم'} الميكروفون` : `Microphone ${micActive ? 'muted' : 'unmuted'}`);
  };

  // Toggle Screen Share
  const toggleScreenShare = async () => {
    if (screenShareActive) {
      setScreenShareActive(false);
      onAddLog(lang === 'ar' ? "تم إيقاف مشاركة الشاشة" : "Screen sharing stopped");
    } else {
      setScreenShareActive(true);
      onAddLog(lang === 'ar' ? "محاكاة مشاركة الشاشة بنجاح" : "Screen sharing simulated successfully");
    }
  };

  // Start / Stop Recording
  const handleToggleRecording = () => {
    if (isRecording) {
      // Save Recording
      const mins = Math.floor(recordSeconds / 60).toString().padStart(2, '0');
      const secs = (recordSeconds % 60).toString().padStart(2, '0');
      const newRec: SavedRecording = {
        id: `rec-${Date.now()}`,
        title: lang === 'ar' 
          ? `تسجيل حصة مخصصة - ${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}` 
          : `Live Session Recording - ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
        duration: `${mins}:${secs}`,
        date: new Date().toISOString().split('T')[0],
        url: `rec_sim_${Date.now()}`
      };

      const updated = [newRec, ...savedRecordings];
      setSavedRecordings(updated);
      localStorage.setItem('nokhba_recordings', JSON.stringify(updated));
      
      setIsRecording(false);
      setRecordSeconds(0);
      onAddLog(lang === 'ar' ? "تم إنهاء وحفظ تسجيل الحصة بنجاح!" : "Class recording saved successfully!");
    } else {
      setIsRecording(true);
      setRecordSeconds(0);
      onAddLog(lang === 'ar' ? "بدء تسجيل الحصة الدراسية..." : "Started recording class session...");
    }
  };

  // Playback recording simulation
  const handlePlayRecording = (rec: SavedRecording) => {
    setIsStreaming(false);
    setPlaybackRecording(rec);
    onAddLog(lang === 'ar' ? `تشغيل تسجيل الحصة: ${rec.title}` : `Playing back saved recording: ${rec.title}`);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div id="livestream-system-module" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Video Stream Stage */}
      <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col justify-between">
        
        {/* Stream Top Panel */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
          <div className="flex items-center gap-2">
            <Radio className={`w-5 h-5 ${isStreaming ? 'text-rose-500 animate-pulse' : 'text-cyan-400'}`} />
            <div>
              <h3 className="font-bold text-white text-sm md:text-base">{t.liveStreamTitle}</h3>
              <p className="text-[10px] md:text-xs text-neutral-400 mt-0.5">{t.liveStreamDesc}</p>
            </div>
          </div>

          {isStreaming && (
            <div className="flex items-center gap-2 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-bold animate-pulse">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
              {lang === 'ar' ? 'مباشر' : 'LIVE'} ({formatTime(streamDuration)})
            </div>
          )}
        </div>

        {/* Video Sandbox Container */}
        <div className="relative bg-slate-950 flex-grow min-h-[280px] md:min-h-[380px] flex items-center justify-center overflow-hidden">
          
          {/* Real Live Video */}
          {isStreaming && !cameraPermissionError && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-cover transform scale-x-[-1]"
            />
          )}

          {/* Interactive Screen Share Overlay */}
          {isStreaming && screenShareActive && (
            <div className="absolute inset-0 z-10 bg-neutral-950/95 flex flex-col items-center justify-center p-6 text-center animate-fade-in border-4 border-dashed border-cyan-500/30">
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 animate-bounce">
                <Tv className="w-8 h-8" />
              </div>
              <h4 className="text-white font-bold text-base md:text-lg">
                {lang === 'ar' ? 'أنت تشارك شاشتك حالياً للطلاب' : 'You are sharing your screen'}
              </h4>
              <p className="text-xs text-neutral-400 max-w-sm mt-1">
                {lang === 'ar' ? 'جميع الطلاب المتصلين بالبث المباشر يشاهدون محتوى الشاشة الآن بدقة فائقة.' : 'All connected students are watching your desktop presentation stream live.'}
              </p>
            </div>
          )}

          {/* Fallback Animated stream mock or Playback view */}
          {(!isStreaming || cameraPermissionError) && !playbackRecording && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-neutral-900 to-neutral-950">
              {isStreaming ? (
                // Video Streaming Active simulation (No Camera access)
                <div className="flex flex-col items-center">
                  {/* Glowing Pulse Rings */}
                  <div className="relative flex items-center justify-center w-24 h-24 mb-6">
                    <div className="absolute w-full h-full rounded-full bg-cyan-500/20 animate-ping"></div>
                    <div className="absolute w-4/5 h-4/5 rounded-full bg-cyan-500/10 animate-pulse"></div>
                    <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
                      <Radio className="w-7 h-7" />
                    </div>
                  </div>
                  <h4 className="text-cyan-400 font-bold text-base">{lang === 'ar' ? 'البث المباشر نشط حالياً' : 'Live Classroom Stream Active'}</h4>
                  <p className="text-xs text-neutral-400 max-w-xs mt-2">
                    {lang === 'ar' ? 'كاميرا المعلم ومشاركته للسبورة نشطة. الصوت نقي ومستقر.' : 'Tutor cam and whiteboard screen are broadcasting. High-fidelity audio active.'}
                  </p>
                  
                  {/* Sound Wave Animation */}
                  <div className="flex items-center gap-1.5 mt-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                      <span
                        key={item}
                        style={{ animationDelay: `${item * 0.1}s`, height: `${Math.random() * 24 + 8}px` }}
                        className="w-1 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-full animate-pulse"
                      ></span>
                    ))}
                  </div>
                </div>
              ) : (
                // Inactive stream state
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.02] flex items-center justify-center text-neutral-500 mb-4 border border-white/10">
                    <VideoOff className="w-7 h-7" />
                  </div>
                  <h4 className="text-neutral-300 font-bold text-base">{lang === 'ar' ? 'الحصة الافتراضية مغلقة حالياً' : 'Virtual Classroom is Closed'}</h4>
                  <p className="text-xs text-neutral-400 max-w-xs mt-1.5">
                    {userRole === 'teacher' 
                      ? (lang === 'ar' ? 'اضغط على "بدء البث" لفتح الغرفة الافتراضية للطلاب.' : 'Click "Launch Live Session" to open the room for students.')
                      : (lang === 'ar' ? 'يرجى الانتظار لحين بدء المعلم بث الحصة الافتراضية.' : 'Please wait for your instructor to launch the live stream.')}
                  </p>
                  
                  {userRole === 'teacher' && (
                    <button
                      onClick={handleToggleStream}
                      className="mt-6 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-xl text-xs transition-all shadow-lg hover:shadow-cyan-500/20 active:scale-95 flex items-center gap-2 cursor-pointer"
                    >
                      <Video className="w-4 h-4" />
                      {t.startStream}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Active Recording Playback simulation */}
          {playbackRecording && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-neutral-900 to-black">
              <div className="relative flex items-center justify-center w-20 h-20 mb-4 bg-cyan-500/10 rounded-full text-cyan-400 border border-cyan-500/20">
                <MonitorPlay className="w-10 h-10 animate-pulse" />
              </div>
              <h4 className="text-white font-bold text-base">{playbackRecording.title}</h4>
              <p className="text-xs text-neutral-400 mt-1">
                {lang === 'ar' ? 'تشغيل من الأرشيف الدراسي' : 'Archived session playback'} • {playbackRecording.duration}
              </p>
              
              <div className="flex items-center gap-4 mt-6">
                <button
                  onClick={() => setPlaybackRecording(null)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 text-neutral-200 rounded-xl text-xs font-semibold cursor-pointer border border-white/5"
                >
                  {lang === 'ar' ? 'الرجوع للبث' : 'Back to Live'}
                </button>
                
                <button
                  onClick={() => {
                    onAddLog(lang === 'ar' ? "تم إيقاف التشجيل مؤقتاً" : "Playback paused");
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer shadow-md shadow-cyan-500/10"
                >
                  <Pause className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'إيقاف مؤقت' : 'Pause'}
                </button>
              </div>
            </div>
          )}

          {/* Active Recording HUD Indicator */}
          {isRecording && (
            <div className="absolute top-4 left-4 z-20 bg-rose-600 text-white px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-mono font-bold flex items-center gap-1.5 shadow-md">
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              {lang === 'ar' ? 'جاري تسجيل اللقاء الدراسي:' : 'REC:'} {formatTime(recordSeconds)}
            </div>
          )}
        </div>

        {/* Stream Actions Toolbar */}
        {isStreaming && (
          <div className="p-4 bg-black/25 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
            {/* Left controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleCamera}
                className={`p-2.5 rounded-xl cursor-pointer transition-all border ${cameraActive ? 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300' : 'bg-rose-500/20 border-rose-500/40 text-rose-400'}`}
                title={cameraActive ? "Turn Cam Off" : "Turn Cam On"}
              >
                {cameraActive ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>

              <button
                onClick={toggleMic}
                className={`p-2.5 rounded-xl cursor-pointer transition-all border ${micActive ? 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300' : 'bg-rose-500/20 border-rose-500/40 text-rose-400'}`}
                title={micActive ? "Mute Mic" : "Unmute Mic"}
              >
                {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              {userRole === 'teacher' && (
                <button
                  onClick={toggleScreenShare}
                  className={`p-2.5 rounded-xl cursor-pointer transition-all border ${screenShareActive ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300'}`}
                  title="Share Screen"
                >
                  <Tv className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Middle: Recording controls for teacher */}
            {userRole === 'teacher' && (
              <button
                onClick={handleToggleRecording}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 border ${isRecording ? 'bg-rose-500/15 border-rose-500/40 text-rose-400' : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'}`}
              >
                <Disc className={`w-3.5 h-3.5 ${isRecording ? 'text-rose-600 animate-spin' : ''}`} />
                {isRecording ? t.stopRecord : t.recordSession}
              </button>
            )}

            {/* Right: End Stream */}
            <button
              onClick={handleToggleStream}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs transition-all shadow-md active:scale-95 cursor-pointer"
            >
              {t.stopStream}
            </button>
          </div>
        )}
      </div>

      {/* Class Recordings Library Column */}
      <div className="rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-white/10 bg-black/20">
          <h3 className="font-bold text-white text-sm md:text-base flex items-center gap-1.5">
            <MonitorPlay className="w-4 h-4 text-cyan-400" />
            {t.savedRecordings}
          </h3>
          <p className="text-[10px] text-neutral-400 mt-0.5">
            {lang === 'ar' ? 'تسجيلات سابقة لحضور الحصص ومراجعتها في أي وقت بدون انترنت' : 'Access offline cached videos anytime for revision'}
          </p>
        </div>

        {/* Scrollable list */}
        <div className="p-4 flex-grow overflow-y-auto space-y-3.5 max-h-[350px]">
          {savedRecordings.length === 0 ? (
            <div className="text-center py-10 text-neutral-500">
              <VideoOff className="w-8 h-8 mx-auto stroke-1 mb-2 opacity-50" />
              <p className="text-xs">{t.noRecordings}</p>
            </div>
          ) : (
            savedRecordings.map((rec) => {
              const isActive = playbackRecording?.id === rec.id;
              return (
                <div
                  key={rec.id}
                  onClick={() => handlePlayRecording(rec)}
                  className={`group p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isActive
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                      : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex-grow min-w-0">
                    <h5 className="font-semibold text-xs text-neutral-200 truncate group-hover:text-cyan-400 transition-colors">
                      {rec.title}
                    </h5>
                    <div className="flex items-center gap-2 text-[10px] text-neutral-500 mt-1.5 font-mono">
                      <span>{rec.date}</span>
                      <span>•</span>
                      <span>{rec.duration}</span>
                    </div>
                  </div>

                  <div className={`p-2 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' 
                      : 'bg-white/5 text-neutral-400 group-hover:text-cyan-400 group-hover:bg-cyan-500/10'
                  }`}>
                    <Play className="w-3.5 h-3.5 fill-current stroke-none" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Info panel */}
        <div className="p-4 bg-black/20 border-t border-white/10">
          <div className="flex gap-2 text-[11px] text-neutral-400">
            <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <p className="leading-relaxed">
              {lang === 'ar' 
                ? 'الحصص المسجلة يتم ضغطها وتحميلها تلقائياً لجهازك لتوفير باقة البيانات ودعم المراجعة أوفلاين.'
                : 'Recorded sessions are optimized and pre-buffered locally to provide offline accessibility.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
