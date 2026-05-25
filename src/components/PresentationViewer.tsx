import React, { useState, useEffect, useCallback } from 'react';
import { slidesData } from './slides';
import { ChevronLeft, ChevronRight, Maximize, FileText, Minimize } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

export function PresentationViewer() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = slidesData.length;

  const outlineTitles = [
    "Title Slide",
    "The Context & Cloud Shifts",
    "The King of the Past: Java",
    "The Rising Challenger: Go",
    "Side-by-Side Comparison",
    "Practical Demo: Syntax",
    "Concurrency & Scaling",
    "The Docker Efficiency Test",
    "Real Industry Adoption",
    "The Pragmatic View",
    "The Zenithive Advantage",
    "Conclusion & Call to Action"
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Spacebar' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const CurrentSlideComponent = slidesData[currentSlideIndex].component;

  return (
    <div className="w-full h-full flex bg-slate-950 font-sans overflow-hidden text-slate-50">
      {/* Left Sidebar Navigation (Slides) */}
      {!isFullscreen && (
        <aside className="w-64 border-r border-slate-800 flex flex-col bg-slate-900/50 shrink-0">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-500 rounded-sm flex items-center justify-center font-bold text-slate-900">Z</div>
              <span className="font-bold tracking-tight">ZENITHIVE <span className="text-teal-400">ACADEMY</span></span>
            </div>
          </div>
          
          <nav className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
            {slidesData.map((_, idx) => (
              <div 
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`p-3 rounded cursor-pointer transition-colors ${idx === currentSlideIndex ? 'bg-cyan-500/10 border-l-2 border-cyan-400 rounded-r text-slate-50' : 'text-slate-500 hover:bg-slate-800 text-slate-400'}`}
              >
                <div className={`text-[10px] font-mono mb-1 ${idx === currentSlideIndex ? 'text-cyan-400' : ''}`}>
                  SLIDE {(idx + 1).toString().padStart(2, '0')} {idx === currentSlideIndex ? `/ ${totalSlides}` : ''}
                </div>
                <div className="text-xs font-semibold truncate">{outlineTitles[idx] || `Slide ${idx + 1}`}</div>
              </div>
            ))}
          </nav>

          <div className="p-6 border-t border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center border border-teal-500">
                <span className="text-sm font-bold">B</span>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Basit</div>
                <div className="text-[10px] text-slate-400">Backend Lead</div>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Main Presentation Area Wrapper */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-slate-950">
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

        {/* Viewer Header / Toolbar */}
        {!isFullscreen && (
          <div className="h-14 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 shrink-0 z-50 relative">
            <div className="flex items-center text-slate-300 font-medium">
              <span className="text-cyan-400 mr-2">Golang is the New Java</span>
              <span className="text-slate-600 mx-2">|</span>
              <span className="text-slate-400 text-sm">Zenithive Engineering</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowNotes(!showNotes)}
                className={`flex items-center space-x-2 text-sm px-3 py-1.5 rounded-md transition-colors ${showNotes ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
                title="Toggle Speaker Notes"
              >
                <FileText className="w-4 h-4" />
                <span>Notes</span>
              </button>
              <button 
                onClick={toggleFullscreen}
                className="text-slate-400 hover:text-slate-200 transition-colors p-1.5 rounded hover:bg-slate-800"
                title="Enter Fullscreen"
              >
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden relative z-10">
          <div className="flex-1 flex items-center justify-center relative overflow-hidden outline-none" tabIndex={0}>
            {/* 16:9 Aspect Ratio Container for Presentation */}
            <div className="w-full aspect-video max-w-7xl relative mx-auto overflow-hidden bg-slate-900 shadow-[0_0_50px_rgba(34,211,238,0.05)] ring-1 ring-slate-800/50 rounded-lg">
              <AnimatePresence mode="wait">
                <CurrentSlideComponent key={currentSlideIndex} />
              </AnimatePresence>

              {/* Slide Number Footer Overlay */}
              <div className="absolute bottom-6 right-8 text-sm font-mono text-slate-500/50 z-50 pointer-events-none">
                {currentSlideIndex + 1} / {totalSlides}
              </div>

              {/* In-slide navigation overlay */}
              <div className="absolute inset-y-0 left-0 w-24 hover:bg-gradient-to-r from-black/20 to-transparent flex items-center justify-start z-50 transition-colors opacity-0 hover:opacity-100 cursor-pointer" onClick={prevSlide}>
                <ChevronLeft className="w-12 h-12 text-white/50 ml-4" />
              </div>
              <div className="absolute inset-y-0 right-0 w-24 hover:bg-gradient-to-l from-black/20 to-transparent flex items-center justify-end z-50 transition-colors opacity-0 hover:opacity-100 cursor-pointer" onClick={nextSlide}>
                <ChevronRight className="w-12 h-12 text-white/50 mr-4" />
              </div>

              {/* Exit fullscreen button overlay */}
              {isFullscreen && (
                 <button 
                   onClick={toggleFullscreen}
                   className="absolute top-4 right-4 text-white/30 hover:text-white bg-black/20 hover:bg-black/50 p-2 rounded backdrop-blur-sm transition-all z-50 opacity-0 md:opacity-100 group-hover:opacity-100"
                   title="Exit Fullscreen"
                 >
                   <Minimize className="w-5 h-5" />
                 </button>
              )}
            </div>
          </div>

          {/* Presenter Notes Sidebar */}
          {showNotes && !isFullscreen && (
            <div className="w-80 border-l border-slate-800 bg-slate-900/80 backdrop-blur-md flex flex-col shrink-0 z-40 transition-all duration-300 shadow-[-10px_0_30px_rgba(0,0,0,0.2)]">
              <div className="h-12 border-b border-slate-800 flex items-center px-4 shrink-0 bg-slate-900/50">
                <h3 className="font-semibold text-slate-200 text-sm uppercase tracking-wider">Speaker Notes</h3>
              </div>
              <div className="flex-1 p-6 overflow-y-auto w-full">
                 <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-4 text-center">Slide {currentSlideIndex + 1}</div>
                 <p className="text-slate-300 text-base leading-relaxed whitespace-pre-wrap font-sans">
                   {slidesData[currentSlideIndex].notes}
                 </p>
              </div>
               <div className="p-4 border-t border-slate-800 bg-slate-900/50 shrink-0">
                 <div className="text-xs text-slate-500 mb-2 font-mono">Next Slide Preview:</div>
                 <div className="bg-slate-950/40 rounded p-3 text-sm text-slate-400 truncate border border-slate-800/50 font-medium">
                   {currentSlideIndex < totalSlides - 1 ? `Slide ${currentSlideIndex + 2}` : "End of Presentation"}
                 </div>
               </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        {!isFullscreen && (
          <div className="h-14 border-t border-slate-800 bg-slate-900/50 flex items-center justify-center shrink-0 space-x-6 z-50 relative backdrop-blur-sm">
            <button 
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-1">
              {slidesData.map((_, idx) => (
                <div 
                  key={idx}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${idx === currentSlideIndex ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] scale-125' : 'bg-slate-700 hover:bg-slate-500'}`}
                  title={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button 
               onClick={nextSlide}
               disabled={currentSlideIndex === totalSlides - 1}
               className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
