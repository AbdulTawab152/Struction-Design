import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Commercial", "Infrastructure", "Industrial", "Residential"];

const PROJECTS = [
  { id: 1, title: "Nexus Tech Tower", cat: "Commercial", location: "Downtown Metro", color: "from-slate-800 to-slate-700", height: "h-96" },
  { id: 2, title: "Riverstone Bridge", cat: "Infrastructure", location: "West Valley", color: "from-stone-700 to-stone-600", height: "h-72" },
  { id: 3, title: "Apex Industrial Park", cat: "Industrial", location: "North Sector", color: "from-zinc-800 to-zinc-700", height: "h-80" },
  { id: 4, title: "Skyline Residences", cat: "Residential", location: "East Bay", color: "from-neutral-800 to-neutral-700", height: "h-96" },
  { id: 5, title: "Harbor Freight Terminal", cat: "Industrial", location: "Port District", color: "from-gray-800 to-gray-700", height: "h-64" },
  { id: 6, title: "City General Hospital", cat: "Commercial", location: "Medical Center", color: "from-slate-700 to-slate-600", height: "h-80" },
  { id: 7, title: "Elevate Highway Ext", cat: "Infrastructure", location: "Route 90", color: "from-stone-800 to-stone-700", height: "h-96" },
  { id: 8, title: "Lumina Luxury Lofts", cat: "Residential", location: "Uptown", color: "from-zinc-700 to-zinc-600", height: "h-72" },
  { id: 9, title: "Central Transit Hub", cat: "Infrastructure", location: "Downtown", color: "from-gray-700 to-gray-600", height: "h-80" },
];

export function Projects() {
  const [activeCat, setActiveCat] = useState("All");

  const filteredProjects = PROJECTS.filter(
    (p) => activeCat === "All" || p.cat === activeCat
  );

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Page Header */}
      <div className="bg-[#1A1A1A] py-20 border-b-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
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
                "px-6 py-2 rounded-sm font-semibold tracking-wider uppercase text-sm transition-all",
                activeCat === cat
                  ? "bg-primary text-white shadow-md"
                  : "bg-card border border-border text-muted-foreground hover:border-primary hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Masonry Grid Simulation */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 100} className="break-inside-avoid">
              <div className="group relative overflow-hidden rounded-sm bg-card shadow-sm hover:shadow-xl transition-all border border-border/50">
                {/* Image Placeholder */}
                <div className={cn("w-full bg-gradient-to-br transition-transform duration-700 group-hover:scale-105", project.color, project.height)}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity">
                  <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                    {project.cat}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-white/70 text-sm mb-4 flex items-center gap-1">
                    {project.location}
                  </p>
                  
                  {/* Hidden CTA that slides up */}
                  <div className="overflow-hidden">
                    <button className="text-white text-sm font-bold uppercase tracking-widest border-b-2 border-primary pb-1 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
