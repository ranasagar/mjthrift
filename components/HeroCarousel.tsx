
import React, { useState, useEffect } from 'react';
import { Gamepad2, Gavel, ShieldCheck, ArrowRight, Zap, Star, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HeroSlide } from '../types';

interface HeroCarouselProps {
  slides: HeroSlide[];
  className?: string; // Allow custom sizing/positioning
  autoPlayInterval?: number;
}

const THEME_MAP: Record<string, { accent: string; buttonBg: string; icon: any }> = {
  pink: { accent: 'text-neon-pink', buttonBg: 'bg-neon-pink', icon: Gamepad2 },
  blue: { accent: 'text-neon-blue', buttonBg: 'bg-neon-blue', icon: Gavel },
  green: { accent: 'text-neon-green', buttonBg: 'bg-neon-green', icon: ShieldCheck },
  purple: { accent: 'text-purple-500', buttonBg: 'bg-purple-600', icon: Zap },
  orange: { accent: 'text-orange-500', buttonBg: 'bg-orange-500', icon: Star },
};

const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides, className = "h-[220px]", autoPlayInterval = 5000 }) => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  // Safety check: Reset current index if slides array shrinks
  useEffect(() => {
    if (current >= slides.length) {
      setCurrent(0);
    }
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return; // Don't cycle if 0 or 1 slide
    
    const timer = setInterval(() => {
      setCurrent((prev) => {
        // Double check bounds inside callback to be safe
        const next = prev + 1;
        return next >= slides.length ? 0 : next;
      });
    }, autoPlayInterval);
    
    return () => clearInterval(timer);
  }, [slides.length, autoPlayInterval]);

  if (slides.length === 0) return null;

  // Ensure safe access
  const safeCurrent = current >= slides.length ? 0 : current;

  const handleNavigation = (path: string) => {
    if (path.startsWith('http') || path.startsWith('www')) {
      const url = path.startsWith('www') ? `https://${path}` : path;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      navigate(path);
    }
  };

  return (
    <div className={`relative w-full rounded-3xl overflow-hidden mb-8 group shadow-2xl shadow-black/50 ${className}`}>
      {slides.map((slide, index) => {
        const theme = THEME_MAP[slide.theme] || THEME_MAP['pink'];
        const Icon = theme.icon;
        const isActive = index === safeCurrent;
        const isExternal = slide.path.startsWith('http') || slide.path.startsWith('www');

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
            }`}
          >
            {/* Background Image with Duotone Effect */}
            <div className="absolute inset-0 bg-black" />
            <img 
              src={slide.image} 
              className="w-full h-full object-cover opacity-60 mix-blend-luminosity" 
              loading={index === 0 ? "eager" : "lazy"}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
            
            {/* AD BADGE */}
            {slide.isAd && (
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white border border-white/20 z-20 flex items-center gap-1">
                   <div className="w-1 h-1 rounded-full bg-yellow-400 animate-pulse" /> SPONSORED
                </div>
            )}

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8 max-w-[80%] md:max-w-[70%]">
              <div className={`flex items-center gap-2 mb-2 ${theme.accent} font-bold text-xs uppercase tracking-widest ${isActive ? 'animate-in slide-in-from-left duration-700 delay-100' : ''}`}>
                 <Icon size={14} /> {slide.isAd ? 'Paid Promotion' : 'Milijuli Exclusive'}
              </div>
              <h2 className={`text-4xl font-black text-white leading-[0.9] mb-4 whitespace-pre-line tracking-tight drop-shadow-xl ${isActive ? 'animate-in slide-in-from-bottom duration-700 delay-200' : ''}`}>
                {slide.title}
              </h2>
              <p className={`text-sm text-gray-300 mb-6 font-medium ${isActive ? 'animate-in slide-in-from-bottom duration-700 delay-300' : ''}`}>
                {slide.subtitle}
              </p>
              
              <button 
                 onClick={() => handleNavigation(slide.path)}
                 className={`w-fit px-6 py-2 ${theme.buttonBg} text-black font-bold rounded-full flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)] ${isActive ? 'animate-in zoom-in duration-500 delay-500' : ''}`}
              >
                 {slide.isAd ? 'Shop Now' : 'Explore'} {isExternal ? <ExternalLink size={16} /> : <ArrowRight size={16} />}
              </button>
            </div>
          </div>
        );
      })}

      {/* Progress Bar Indicators - Only show if > 1 slide */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-8 flex gap-2 z-20">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-500 ${i === safeCurrent ? 'w-8 bg-white' : 'w-2 bg-white/20'}`} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroCarousel;
