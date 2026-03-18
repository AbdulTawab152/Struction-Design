import { Building2, HardHat, Ruler, ShieldCheck, CheckCircle2, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SERVICES = [
  {
    icon: ShieldCheck,
    title: "Construction Management",
    desc: "Comprehensive oversight of your entire project. We ensure quality, safety, and adherence to tight schedules and budgets.",
    features: ["Cost Estimation & Bidding", "Contractor Selection", "On-site Supervision", "Quality Assurance"],
    color: "bg-slate-900"
  },
  {
    icon: HardHat,
    title: "Civil Infrastructure",
    desc: "Heavy engineering for the modern world. We build the arteries of commerce—roads, bridges, and utilities.",
    features: ["Highway & Road Construction", "Bridge Engineering", "Underground Utilities", "Earthwork & Grading"],
    color: "bg-zinc-900"
  },
  {
    icon: Ruler,
    title: "Architectural Design",
    desc: "Fusing form with industrial function. Our design team creates structures that are resilient and visually striking.",
    features: ["Structural Engineering", "3D Modeling & BIM", "Feasibility Studies", "Permitting & Zoning"],
    color: "bg-stone-900"
  },
  {
    icon: Building2,
    title: "Commercial Building",
    desc: "Turnkey solutions for retail, office, and industrial spaces built to handle intense operational demands.",
    features: ["Corporate Headquarters", "Industrial Warehouses", "Retail Complexes", "Healthcare Facilities"],
    color: "bg-neutral-900"
  }
];

export function Services() {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero */}
      <div className="bg-[#1A1A1A] py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-industrial-pattern opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <span className="text-primary font-bold tracking-widest uppercase mb-4 block">Expertise & Capabilities</span>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-6 max-w-3xl">
              Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Excellence</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl font-light">
              We provide end-to-end construction and engineering services designed to tackle the most complex industrial challenges.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Services Detailed Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {SERVICES.map((service, i) => (
            <Reveal key={i} delay={i * 150} className="h-full">
              <div className="bg-card border border-border shadow-lg flex flex-col md:flex-row h-full overflow-hidden rounded-sm group hover:border-primary/50 transition-colors">
                {/* Icon/Color Block */}
                <div className={`${service.color} p-8 flex items-center justify-center md:w-1/3 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <service.icon className="w-20 h-20 text-primary relative z-10" />
                </div>
                
                {/* Content Block */}
                <div className="p-8 md:w-2/3 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold uppercase tracking-wide mb-4 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {service.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-sm font-medium text-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="flex items-center text-sm font-bold text-foreground hover:text-primary uppercase tracking-widest transition-colors w-fit group/btn">
                    Learn More <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <section className="bg-secondary py-24 text-white border-t-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Our Process" 
            subtitle="How we work" 
            centered 
            className="text-white [&>h2]:text-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-white/10" />
            
            {[
              { num: "01", title: "Assessment", desc: "Site analysis and feasibility study" },
              { num: "02", title: "Planning", desc: "Engineering design and timeline creation" },
              { num: "03", title: "Execution", desc: "Rigorous construction management" },
              { num: "04", title: "Delivery", desc: "Final inspection and handover" }
            ].map((step, i) => (
              <Reveal key={i} delay={i * 200} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-[#1A1A1A] border-4 border-primary flex items-center justify-center text-3xl font-black text-white mb-6 shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                  {step.num}
                </div>
                <h4 className="text-xl font-bold uppercase tracking-wider mb-2">{step.title}</h4>
                <p className="text-white/60 text-sm">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
