import { useState } from "react";
import { Link } from "wouter";
import { MapPin, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Commercial", "Infrastructure", "Industrial", "Residential"];

const PROJECTS = [
  { id: 1, title: "Nexus Tech Tower", cat: "Commercial", location: "Downtown Metro", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80", height: "h-96" },
  { id: 2, title: "Riverstone Bridge", cat: "Infrastructure", location: "West Valley", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80", height: "h-72" },
  { id: 3, title: "Apex Industrial Park", cat: "Industrial", location: "North Sector", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80", height: "h-80" },
  { id: 4, title: "Skyline Residences", cat: "Residential", location: "East Bay", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", height: "h-96" },
  { id: 5, title: "Harbor Freight Terminal", cat: "Industrial", location: "Port District", image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80", height: "h-64" },
  { id: 6, title: "City General Hospital", cat: "Commercial", location: "Medical Center", image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=800&q=80", height: "h-80" },
  { id: 7, title: "Elevate Highway Ext", cat: "Infrastructure", location: "Route 90", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80", height: "h-96" },
  { id: 8, title: "Lumina Luxury Lofts", cat: "Residential", location: "Uptown", image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80", height: "h-72" },
  { id: 9, title: "Central Transit Hub", cat: "Infrastructure", location: "Downtown", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80", height: "h-80" },
];

export function Projects() {
  const [activeCat, setActiveCat] = useState("All");

  const filteredProjects = PROJECTS.filter(
    (p) => activeCat === "All" || p.cat === activeCat
  );

  return (
    <div className="min-h-screen bg-[#0F172A] pt-24 font-['Space_Grotesk',sans-serif]">
      {/* Page Header */}
      <div className="bg-[#0F172A] py-20 border-b border-[#D4AF37]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
              Our <span className="text-[#D4AF37] relative inline-block">
                Portfolio
                <span className="absolute bottom-0 left-0 w-full h-[4px] bg-[#D4AF37] opacity-60"></span>
              </span>
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg mt-6">
              Explore our diverse range of engineering marvels and construction achievements across multiple sectors.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <Reveal className="flex flex-wrap justify-center gap-3 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={cn(
                "px-6 py-2 rounded-full font-semibold tracking-wider uppercase text-sm transition-all duration-300",
                activeCat === cat
                  ? "bg-[#D4AF37] text-[#0F172A] border-2 border-[#D4AF37]"
                  : "border-2 border-white/20 text-white/60 bg-transparent hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              )}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 50} className="break-inside-avoid">
              <Link href={"/projects/" + project.id}>
                <div className="group relative overflow-hidden rounded-lg cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 bg-[#1E293B]">
                  {/* Background Image */}
                  <div
                    className={cn("w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105", project.height)}
                    style={{ backgroundImage: "url(" + project.image + ")" }}
                  />
                  
                  {/* Always visible gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)', color: '#D4AF37' }}
                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                      {project.cat}
                    </span>
                  </div>
                  
                  {/* Bottom Glassmorphism Info Card */}
                  <div className="absolute bottom-0 left-0 right-0 p-5"
                    style={{ background: 'rgba(255,255,255,0.08)', borderTop: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}>
                    <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-white/60 text-sm flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {project.location}
                    </p>
                    {/* Slide-up CTA */}
                    <div className="overflow-hidden h-0 group-hover:h-10 transition-all duration-400 ease-out">
                      <div className="pt-3 flex items-center gap-2 text-[#D4AF37] text-sm font-bold uppercase tracking-widest">
                        View Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-white/50">
            No projects found in this category.
          </div>
        )}
      </div>
    </div>
  );
}