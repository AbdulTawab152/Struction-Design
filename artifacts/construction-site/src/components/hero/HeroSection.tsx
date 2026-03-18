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
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80",
  "https://images.unsplash.com/photo-1545259742-f9e4e8b58df1?w=1920&q=80",
  "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=1920&q=80"
];

const FULL_SUBTEXT = "We craft iconic structures that stand the test of time — precision engineering meets architectural artistry.";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const headlineWords1 = "Engineering Excellence,".split(" ");
  const headlineWords2 = "Constructing Dreams.".split(" ");

  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      
      const wordSpans = gsap.utils.toArray('.hero-word');
      if (wordSpans.length > 0) {
        tl.from(wordSpans, { y: 80, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0);
      }
      if (badgeRef.current) {
        tl.from(badgeRef.current, { y: -20, opacity: 0, duration: 0.6, ease: "power2.out" }, 0);
      }
      if (subtextRef.current) {
        tl.from(subtextRef.current, { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.5);
      }
      if (ctaRef.current) {
        tl.from(ctaRef.current, { y: 20, opacity: 0, duration: 0.7, ease: "power2.out" }, 0.7);
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const startTyping = () => {
      setIsTyping(true);
      let currentIndex = 0;
      const typeChar = () => {
        if (currentIndex <= FULL_SUBTEXT.length) {
          setTypedText(FULL_SUBTEXT.slice(0, currentIndex));
          currentIndex++;
          timeout = setTimeout(typeChar, 35);
        } else {
          setIsTyping(false);
        }
      };
      typeChar();
    };
    timeout = setTimeout(startTyping, 1200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      parallaxRefs.current.forEach((el) => {
        if (el) {
          const translateY = Math.min(scrollY * 0.05, 100);
          el.style.transform = `scale(1.1) translateY(${translateY}px)`;
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-black font-['Space_Grotesk',sans-serif]">
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.1); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .cursor-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
          className="h-full w-full"
        >
          {IMAGES.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full overflow-hidden bg-black">
                <div
                  ref={(el) => parallaxRefs.current[index] = el}
                  className="absolute inset-0 w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${src})`,
                    animation: 'kenburns 7s ease-out forwards',
                    transformOrigin: 'center center'
                  }}
                />
                <div 
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)' }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="absolute inset-0 z-10 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-20 lg:pt-0">
          <div className="max-w-3xl">
            <div 
              ref={badgeRef}
              className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/20 text-white/90 rounded-full px-5 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium tracking-wide uppercase">Award-Winning Construction</span>
            </div>
            
            <h1 
              ref={headlineRef}
              className="font-black text-white leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}
            >
              <div className="flex flex-wrap gap-x-4">
                {headlineWords1.map((word, i) => (
                  <span key={`w1-${i}`} className="overflow-hidden inline-block pb-2">
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 text-primary">
                {headlineWords2.map((word, i) => (
                  <span key={`w2-${i}`} className="overflow-hidden inline-block pb-2">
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
              <span className="cursor-blink ml-1 font-bold text-primary">|</span>
            </p>
            
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link href="/projects">
                <button className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-3 group hover:shadow-[0_0_25px_rgba(255,107,0,0.6),0_0_50px_rgba(255,107,0,0.3)] hover:-translate-y-1">
                  VIEW OUR PROJECTS
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              
              <button 
                onClick={() => setIsVideoOpen(true)}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md text-white px-8 py-4 rounded-sm font-bold tracking-wide transition-all flex items-center justify-center gap-3 hover:-translate-y-1"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center pl-0.5">
                  <Play className="w-4 h-4 text-white fill-white" />
                </div>
                WATCH PROCESS
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-10 right-6 lg:right-12 z-20 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-5 text-white flex-col gap-4">
        <div>
          <div className="text-4xl font-black text-primary">150+</div>
          <div className="text-xs text-white/70 uppercase tracking-widest mt-1">Projects Completed</div>
        </div>
        <div className="w-full h-px bg-white/20" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <div className="text-4xl font-black text-yellow-400">20+</div>
            <Trophy className="w-6 h-6 text-yellow-400" />
          </div>
          <div className="text-xs text-white/70 uppercase tracking-widest mt-1">Awards Won</div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <span className="text-white/70 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
      </div>

      <div className="absolute bottom-10 left-6 lg:left-12 z-20 font-mono text-sm tracking-widest text-white/50">
        <span className="text-white font-bold">{String(currentSlide + 1).padStart(2, '0')}</span> / {String(IMAGES.length).padStart(2, '0')}
      </div>

      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setIsVideoOpen(false)}>
          <div className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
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
