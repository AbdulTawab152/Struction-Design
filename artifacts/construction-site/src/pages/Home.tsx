import { Link } from "wouter";
import { ArrowRight, Building2, HardHat, Ruler, ShieldCheck, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-industrial-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          <Reveal delay={100} className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-white/80 text-sm font-medium tracking-wide uppercase">Award-winning Engineering Firm</span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white leading-[1.1] uppercase tracking-tight mb-8">
              Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Future</span>,<br />
              One Structure at a time.
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed font-light">
              Industrial-grade construction and civil engineering solutions. 
              We blend unyielding strength with precise architectural vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/projects">
                <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-sm font-bold tracking-wide transition-all flex items-center justify-center gap-2 group hover:-translate-y-1">
                  VIEW OUR WORK
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-sm font-bold tracking-wide transition-all backdrop-blur-sm hover:-translate-y-1">
                  DISCUSS A PROJECT
                </button>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-white text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="bg-secondary relative z-20 py-16 border-b-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { number: "25+", label: "Years Experience" },
              { number: "500+", label: "Projects Completed" },
              { number: "50+", label: "Expert Engineers" },
              { number: "98%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 100} className="flex flex-col items-center justify-center pt-8 md:pt-0 text-center">
                <span className="text-4xl md:text-5xl font-black text-white mb-2">{stat.number}</span>
                <span className="text-primary font-semibold uppercase tracking-wider text-sm">{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeader 
              title="Core Expertise" 
              subtitle="What we do" 
              className="mb-0"
            />
            <Link href="/services">
              <button className="text-foreground font-bold hover:text-primary transition-colors flex items-center gap-2 group uppercase tracking-widest text-sm">
                All Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, title: "Building Construction", desc: "Commercial and industrial vertical structures built to exact specifications." },
              { icon: HardHat, title: "Civil Infrastructure", desc: "Heavy civil works including bridges, highways, and transport hubs." },
              { icon: Ruler, title: "Architectural Design", desc: "Comprehensive structural design and pre-construction planning." },
              { icon: ShieldCheck, title: "Project Management", desc: "End-to-end oversight ensuring safety, budget, and timeline compliance." }
            ].map((service, i) => (
              <Reveal key={i} delay={i * 150}>
                <div className="bg-card p-8 rounded-sm border border-border/50 hover:border-primary/50 shadow-sm hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                  <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-sm mb-6 group-hover:bg-primary transition-colors">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-foreground uppercase tracking-wide">{service.title}</h3>
                  <p className="text-muted-foreground flex-grow">{service.desc}</p>
                  <div className="mt-6 w-8 h-[2px] bg-primary group-hover:w-full transition-all duration-500" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 md:py-32 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Featured Work" 
            subtitle="Portfolio" 
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { title: "Nexus Tech Tower", cat: "Commercial", color: "from-slate-800 to-slate-600" },
              { title: "Riverstone Bridge", cat: "Infrastructure", color: "from-stone-700 to-stone-500" },
              { title: "Apex Industrial Park", cat: "Industrial", color: "from-zinc-800 to-zinc-600" }
            ].map((project, i) => (
              <Reveal key={i} delay={i * 200}>
                <div className="group cursor-pointer relative overflow-hidden bg-card rounded-sm shadow-md">
                  {/* Image Placeholder using Gradient */}
                  <div className={`h-80 w-full bg-gradient-to-br ${project.color} transition-transform duration-700 group-hover:scale-105 relative`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  </div>
                  
                  {/* Content Overlays */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
                      {project.cat}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <div className="flex items-center text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 uppercase tracking-widest">
                      View Project <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/projects">
              <button className="bg-transparent border-2 border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-3 rounded-sm font-bold tracking-widest uppercase transition-all">
                View All Projects
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 skew-x-12 translate-x-20" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-6">
              Ready to start your next <span className="text-primary">major project?</span>
            </h2>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
              Partner with Ironclad Engineering for unparalleled structural integrity and project execution.
            </p>
            <Link href="/contact">
              <button className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-sm font-bold tracking-widest text-lg transition-all transform hover:scale-105 shadow-xl shadow-primary/20">
                CONTACT OUR TEAM
              </button>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
