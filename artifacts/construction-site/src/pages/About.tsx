import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Target, Eye, ShieldAlert } from "lucide-react";

export function About() {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Story Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <SectionHeader title="Our Story" subtitle="Foundation" className="mb-8" />
              <div className="prose prose-lg prose-p:text-muted-foreground prose-strong:text-foreground">
                <p>
                  Founded in 1998, Ironclad Engineering began as a small structural consulting firm with a singular vision: to bring unyielding industrial strength to commercial architecture.
                </p>
                <p>
                  Over the past two decades, we have evolved into a full-service construction and civil engineering powerhouse. We don't just build structures; we forge the infrastructure that modern industries rely on.
                </p>
                <p>
                  <strong>Our approach is rooted in precision, safety, and an uncompromising commitment to quality.</strong> From massive industrial logistics hubs to sleek commercial towers, every Ironclad project stands as a testament to our engineering pedigree.
                </p>
              </div>
            </Reveal>
            <Reveal delay={200} className="relative h-[500px]">
              {/* Abstract image representation */}
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-gray-600 rounded-sm shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-industrial-pattern opacity-30 mix-blend-overlay" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-8 left-8 text-white">
                  <span className="text-6xl font-black text-primary block">25+</span>
                  <span className="uppercase tracking-widest font-bold text-sm">Years of Excellence</span>
                </div>
              </div>
              {/* Accent block */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary -z-10 rounded-sm" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted py-24 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Mission", desc: "To deliver superior engineering and construction solutions that build lasting value for our clients and communities." },
              { icon: Eye, title: "Vision", desc: "To be the undisputed leader in industrial and commercial infrastructure development across the region." },
              { icon: ShieldAlert, title: "Values", desc: "Integrity, Safety First, Innovation, and Relentless Pursuit of Quality in every weld, pour, and beam." }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 150}>
                <div className="bg-card p-10 h-full border-t-4 border-primary shadow-lg rounded-sm hover:-translate-y-2 transition-transform duration-300">
                  <item.icon className="w-12 h-12 text-primary mb-6" />
                  <h3 className="text-2xl font-bold uppercase tracking-wide mb-4 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="History" subtitle="Milestones" centered />
          
          <div className="mt-16 space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {[
              { year: "1998", title: "Firm Founded", desc: "Started as a 3-person structural consultancy." },
              { year: "2005", title: "First Major Contract", desc: "Awarded the city's central transit hub engineering contract." },
              { year: "2012", title: "Expansion to Construction", desc: "Launched full-service construction management division." },
              { year: "2018", title: "Industrial Focus", desc: "Pivoted heavily into logistics and heavy industrial facilities." },
              { year: "2024", title: "Industry Leaders", desc: "Recognized as top 10 engineering firm in the state." }
            ].map((event, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 bg-card rounded shadow-md border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-lg uppercase tracking-wide text-foreground">{event.title}</h4>
                      <time className="text-primary font-black">{event.year}</time>
                    </div>
                    <p className="text-muted-foreground text-sm">{event.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Leadership" subtitle="Our Team" centered className="[&>h2]:text-white" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {[
              { name: "Robert Vance", role: "Chief Executive Officer" },
              { name: "Sarah Chen", role: "Head of Engineering" },
              { name: "Marcus Johnson", role: "VP of Construction" },
              { name: "Elena Rodriguez", role: "Lead Architect" },
              { name: "David Kim", role: "Safety Director" },
              { name: "Michael Chang", role: "Chief Estimator" }
            ].map((member, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group text-center">
                  {/* Avatar Placeholder */}
                  <div className="w-48 h-48 mx-auto rounded-full mb-6 overflow-hidden border-4 border-white/10 group-hover:border-primary transition-colors bg-gradient-to-br from-gray-700 to-gray-900 relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-wider">{member.name}</h4>
                  <p className="text-primary text-sm font-semibold tracking-widest mt-1">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
