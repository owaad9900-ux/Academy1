/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { Pencil, Eraser, Trash2, Download, Sliders, Sparkles, Square, Circle as CircleIcon, MoveRight } from 'lucide-react';
import { AR_TRANSLATIONS, EN_TRANSLATIONS } from '../types';

interface WhiteboardProps {
  lang: 'ar' | 'en';
  isDarkMode: boolean;
  onAddLog: (log: string) => void;
}

export default function Whiteboard({ lang, isDarkMode, onAddLog }: WhiteboardProps) {
  const t = lang === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [tool, setTool] = useState<'pen' | 'eraser' | 'rect' | 'circle' | 'line'>('pen');
  const [brushColor, setBrushColor] = useState('#0d9488'); // beautiful teal default
  const [brushSize, setBrushSize] = useState(4);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isSyncActive, setIsSyncActive] = useState(true);

  // For shape preview drawing
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [snapshot, setSnapshot] = useState<ImageData | null>(null);

  // Responsive canvas sizing
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        
        // Save current canvas content
        const ctx = canvas.getContext('2d');
        let tempImage: ImageData | null = null;
        if (ctx && canvas.width > 0 && canvas.height > 0) {
          try {
            tempImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
          } catch (e) {
            // Ignore if canvas is fresh or empty
          }
        }

        // Apply new sizes
        canvas.width = width || 600;
        canvas.height = height || 400;

        // Restore context state and image
        if (ctx) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          
          // Clear background to fit dark or light mode
          ctx.fillStyle = isDarkMode ? '#0a0a0a' : '#f8fafc'; // elegant dark black or slate-50
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          if (tempImage) {
            ctx.putImageData(tempImage, 0, 0);
          }
        }
      }
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, [isDarkMode]);

  // Handle drawing start
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get coordinates
    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    setStartX(x);
    setStartY(y);
    setIsDrawing(true);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? (isDarkMode ? '#0a0a0a' : '#f8fafc') : brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Save current frame for shape overlays
    setSnapshot(ctx.getImageData(0, 0, canvas.width, canvas.height));
  };

  // Handle drawing progress
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.strokeStyle = tool === 'eraser' ? (isDarkMode ? '#0a0a0a' : '#f8fafc') : brushColor;
    ctx.lineWidth = brushSize;

    if (tool === 'pen' || tool === 'eraser') {
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (snapshot) {
      // Restore snapshot first to clear previous temporary shape preview
      ctx.putImageData(snapshot, 0, 0);
      ctx.beginPath();

      if (tool === 'rect') {
        ctx.strokeRect(startX, startY, x - startX, y - startY);
      } else if (tool === 'circle') {
        const radius = Math.sqrt(Math.pow(x - startX, 2) + Math.pow(y - startY, 2));
        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
      } else if (tool === 'line') {
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
  };

  // Stop drawing
  const handleMouseUp = () => {
    setIsDrawing(false);
    setSnapshot(null);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = isDarkMode ? '#0a0a0a' : '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    onAddLog(lang === 'ar' ? "تم مسح السبورة بالكامل" : "Whiteboard cleared successfully");
  };

  const saveWhiteboard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    
    // Create direct download link
    const link = document.createElement('a');
    link.download = `nokhba-board-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
    onAddLog(lang === 'ar' ? "تم حفظ لقطة للسبورة بنجاح" : "Whiteboard snapshot downloaded");
  };

  // Simulated instant interaction: Student/Teacher drawing exchange
  const simulateCollaboration = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    onAddLog(lang === 'ar' ? "جاري محاكاة رسم المعلم على السبورة..." : "Simulating teacher drawing interaction...");
    
    // Draw a beautiful coordinate graph and mathematical triangle
    const width = canvas.width;
    const height = canvas.height;
    
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.strokeStyle = '#3b82f6'; // beautiful blue
    ctx.lineWidth = 2;
    
    // Draw grid axes
    ctx.beginPath();
    ctx.moveTo(centerX - 100, centerY);
    ctx.lineTo(centerX + 100, centerY);
    ctx.moveTo(centerX, centerY - 100);
    ctx.lineTo(centerX, centerY + 100);
    ctx.stroke();

    // Draw Triangle
    ctx.strokeStyle = '#f43f5e'; // rose
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 80);
    ctx.lineTo(centerX + 70, centerY + 20);
    ctx.lineTo(centerX - 70, centerY + 20);
    ctx.closePath();
    ctx.stroke();

    // Text label
    ctx.fillStyle = isDarkMode ? '#f8fafc' : '#1e293b';
    ctx.font = 'bold 14px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("x² + y² = r²", centerX, centerY - 95);

    onAddLog(lang === 'ar' ? "تم استلام رسم مشترك من المعلم: معادلة هندسية" : "Received synchronized draw action: Geometric equation");
  };

  const presetColors = [
    '#f43f5e', // Rose/Coral
    '#0d9488', // Emerald/Teal (default)
    '#3b82f6', // Bright Blue
    '#8b5cf6', // Violet
    '#eab308', // Gold/Yellow
    '#1e293b', // Deep Charcoal
    '#ffffff', // Absolute White
  ];

  return (
    <div id="whiteboard-interactive-container" className="rounded-2xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-xl overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-black/20">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-ping"></span>
            {t.whiteboardTitle}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {t.whiteboardSubtitle}
          </p>
        </div>
        
        {/* State Badge and Live Collaboration Button */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={simulateCollaboration}
            className="px-4 py-2 text-xs font-semibold rounded-xl text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-md hover:shadow-cyan-500/20 transform active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'ar' ? 'طلب مساعدة المعلم بالرسم' : 'Request Teacher Assist'}
          </button>

          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
            {t.whiteboardSyncing}
          </span>
        </div>
      </div>

      {/* Toolbox Panel */}
      <div className="p-3 bg-black/35 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        {/* Tool Selectors */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTool('pen')}
            className={`p-2.5 rounded-xl transition-all cursor-pointer border ${tool === 'pen' ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300'}`}
            title={t.drawMode}
          >
            <Pencil className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setTool('eraser')}
            className={`p-2.5 rounded-xl transition-all cursor-pointer border ${tool === 'eraser' ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300'}`}
            title={t.eraseMode}
          >
            <Eraser className="w-4 h-4" />
          </button>

          <div className="h-6 w-px bg-white/10 mx-1"></div>

          <button
            onClick={() => setTool('line')}
            className={`p-2.5 rounded-xl transition-all cursor-pointer border ${tool === 'line' ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300'}`}
            title={t.line}
          >
            <MoveRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setTool('rect')}
            className={`p-2.5 rounded-xl transition-all cursor-pointer border ${tool === 'rect' ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300'}`}
            title={t.rect}
          >
            <Square className="w-4 h-4" />
          </button>

          <button
            onClick={() => setTool('circle')}
            className={`p-2.5 rounded-xl transition-all cursor-pointer border ${tool === 'circle' ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-white/5 border-white/5 hover:bg-white/10 text-neutral-300'}`}
            title={t.circle}
          >
            <CircleIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Brush Size */}
        <div className="flex items-center gap-2.5 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
          <Sliders className="w-3.5 h-3.5 text-neutral-400" />
          <span className="text-xs font-medium text-neutral-300 min-w-10">
            {t.brushSize}: {brushSize}px
          </span>
          <input
            type="range"
            min="2"
            max="30"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-20 md:w-28 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>

        {/* Color Presets */}
        {tool !== 'eraser' && (
          <div className="flex items-center gap-1.5 bg-white/5 p-1.5 rounded-xl border border-white/5">
            {presetColors.map((colorPreset) => (
              <button
                key={colorPreset}
                onClick={() => setBrushColor(colorPreset)}
                style={{ backgroundColor: colorPreset }}
                className={`w-6 h-6 rounded-full border cursor-pointer transition-all ${
                  brushColor === colorPreset 
                    ? 'ring-2 ring-cyan-500 ring-offset-2 ring-offset-neutral-950 scale-110' 
                    : 'border-white/10'
                }`}
              />
            ))}
            <input
              type="color"
              value={brushColor}
              onChange={(e) => setBrushColor(e.target.value)}
              className="w-6 h-6 rounded-full border border-white/10 bg-transparent p-0 cursor-pointer overflow-hidden outline-none"
              title="Custom Color"
            />
          </div>
        )}

        {/* Actions (Clear, Export) */}
        <div className="flex items-center gap-2">
          <button
            onClick={clearCanvas}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
            title={t.clearCanvas}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.clearCanvas}</span>
          </button>
          
          <button
            onClick={saveWhiteboard}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
            title={t.saveWhiteboard}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.saveWhiteboard}</span>
          </button>
        </div>
      </div>

      {/* Canvas Drawing Stage */}
      <div 
        ref={containerRef}
        className="w-full h-[320px] md:h-[400px] relative bg-neutral-950 overflow-hidden cursor-crosshair"
      >
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
          className="absolute inset-0 block w-full h-full"
        />
        
        {/* Small floating tips overlay */}
        <div className={`absolute bottom-3 ${lang === 'ar' ? 'left-3' : 'right-3'} pointer-events-none bg-neutral-900/80 text-white border border-white/10 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-[10px] md:text-xs font-mono font-medium flex items-center gap-1.5`}>
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          {lang === 'ar' ? 'الشبكة متصلة ومستقرة' : 'Pipeline stable'}
        </div>
      </div>
    </div>
  );
}
