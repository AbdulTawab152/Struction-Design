import React, { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { ArrowRight, Play, Trophy, X } from "lucide-react";
import gsap from "gsap";

import "swiper/css";
import "swiper/css/effect-fade";

const IMAGES = [
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80"
];

const FULL_SUBTEXT = "We craft iconic structures that stand the test of time — precision engineering meets architectural artistry.";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const magnetRef = useRef<HTMLButtonElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // GSAP Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      
      const wordSpans = gsap.utils.toArray('.hero-word');
      if (wordSpans.length > 0) {
        tl.from(wordSpans, { y: 120, opacity: 0, duration: 1.0, stagger: 0.12, ease: "power4.out" }, 0);
      }
      if (badgeRef.current) {
        tl.from(badgeRef.current, { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, 0.5);
      }
      if (subtextRef.current) {
        tl.from(subtextRef.current, { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.7);
      }
      if (ctaRef.current) {
        tl.from(ctaRef.current, { y: 20, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.9);
      }
    });
    return () => ctx.revert();
  }, []);

  // Typing effect
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const startTyping = () => {
      setIsTyping(true);
      let currentIndex = 0;
      const typeChar = () => {
        if (currentIndex <= FULL_SUBTEXT.length) {
          setTypedText(FULL_SUBTEXT.slice(0, currentIndex));
          currentIndex++;
          timeout = setTimeout(typeChar, 30);
        } else {
          setIsTyping(false);
        }
      };
      typeChar();
    };
    timeout = setTimeout(startTyping, 1200);
    return () => clearTimeout(timeout);
  }, []);

  // Scroll Progress
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrolled = window.scrollY;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollPct(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Magnetic Button
  useEffect(() => {
    const btn = magnetRef.current;
    if (!btn) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    
    const handleMouseLeave = () => {
      btn.style.transform = "translate(0,0)";
    };
    
    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", handleMouseLeave);
    
    return () => { 
      btn.removeEventListener("mousemove", handleMouseMove); 
      btn.removeEventListener("mouseleave", handleMouseLeave); 
    };
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-[#0F172A] font-['Space_Grotesk',sans-serif]">
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.08); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .cursor-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      {/* Background Slider */}
      <div className="absolute inset-0 z-0 lg:left-[40%]">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
          className="h-full w-full"
        >
          {IMAGES.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full overflow-hidden">
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: "url(" + src + ")",
                    animation: 'kenburns 8s ease-out forwards',
                    transformOrigin: 'center center'
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ 
          background: 'linear-gradient(105deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.7) 40%, rgba(15,23,42,0.1) 100%)' 
        }}
      />

      {/* Split-Screen Layout Content */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-20 lg:pt-0">
          <div className="max-w-2xl lg:w-[40%]">
            <div 
              ref={badgeRef}
              className="inline-flex items-center gap-2 backdrop-blur-md bg-white/5 border border-white/10 text-white/90 rounded-full px-5 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-sm font-medium tracking-wide uppercase text-[#D4AF37]">Award-Winning Construction</span>
            </div>
            
            <h1 className="font-black leading-[1.0] mb-6 font-['Space_Grotesk']" style={{ fontSize: 'clamp(4rem, 8vw, 8rem)' }}>
              <div className="flex flex-wrap gap-x-5 overflow-hidden text-white">
                {["We", "Build"].map((word, i) => (
                  <span key={i} className="overflow-hidden inline-block pb-2">
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-5 overflow-hidden pb-2" style={{color: '#D4AF37'}}>
                {["The", "Future."].map((word, i) => (
                  <span key={i} className="overflow-hidden inline-block">
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </div>
            </h1>
            
            <p 
              ref={subtextRef}
              className="text-white/75 text-lg md:text-xl max-w-xl font-light leading-relaxed h-[80px] md:h-auto mt-6"
            >
              {typedText}
              <span className="cursor-blink ml-1 font-bold text-[#D4AF37]">|</span>
            </p>
            
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link href="/projects">
                <button className="w-full sm:w-auto bg-[#D4AF37] text-[#0F172A] px-8 py-4 font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-3 group hover:bg-transparent hover:text-[#D4AF37] hover:border-[#D4AF37] border-2 border-transparent">
                  VIEW OUR PROJECTS
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              
              <button 
                onClick={() => setIsVideoOpen(true)}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md text-white px-8 py-4 font-bold tracking-wide transition-all flex items-center justify-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center pl-0.5 group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 text-[#0F172A] fill-[#0F172A]" />
                </div>
                WATCH PROCESS
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Progress Vertical Bar */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-4">
        <span className="text-[10px] text-white/40 tracking-[0.3em] rotate-90 mb-6">SCROLL</span>
        <div className="w-0.5 h-48 bg-white/20 rounded-full relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 right-0 rounded-full w-full"
            style={{ 
              height: scrollPct + "%", 
              background: 'linear-gradient(to bottom, #D4AF37, #FF6B00)',
              transition: 'height 0.1s ease-out'
            }}
          />
        </div>
      </div>

      {/* Magnetic Explore Button */}
      <button 
        ref={magnetRef}
        className="absolute bottom-10 left-6 lg:left-14 z-20 w-28 h-28 border-2 border-[#D4AF37]/40 rounded-full flex flex-col items-center justify-center gap-1 transition-colors hover:bg-[#D4AF37]/20"
        style={{ 
          background: 'rgba(212,175,55,0.1)', 
          backdropFilter: 'blur(12px)',
          transition: 'transform 0.1s ease-out, background 0.3s ease'
        }}
      >
        <span className="text-[10px] font-bold tracking-[0.3em] text-white mt-1">EXPLORE</span>
        <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
      </button>

      {/* Floating Stats Card */}
      <div className="hidden md:flex absolute bottom-10 right-6 lg:right-24 z-20 flex-col gap-4 p-6 rounded-xl"
        style={{ 
          background: 'rgba(15,23,42,0.6)', 
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(212,175,55,0.2)'
        }}
      >
        <div>
          <div className="text-4xl font-black text-[#D4AF37]">150+</div>
          <div className="text-xs text-white/70 uppercase tracking-widest mt-1">Projects Completed</div>
        </div>
        <div className="w-full h-px bg-white/10" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <div className="text-4xl font-black text-[#D4AF37]">20+</div>
            <Trophy className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div className="text-xs text-white/70 uppercase tracking-widest mt-1">Awards Won</div>
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute top-28 right-6 lg:right-12 z-20 font-mono text-sm tracking-widest text-white/50 hidden md:block">
        <span className="text-[#D4AF37] font-bold">{String(currentSlide + 1).padStart(2, '0')}</span> / {String(IMAGES.length).padStart(2, '0')}
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={() => setIsVideoOpen(false)}>
          <div className="relative w-full max-w-5xl bg-[#0F172A] rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 border border-white/10" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-[#D4AF37] text-white hover:text-[#0F172A] rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video w-full">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}