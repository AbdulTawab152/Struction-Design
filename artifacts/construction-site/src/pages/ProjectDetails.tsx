import { useParams, Link } from "wouter";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, MapPin, User, Calendar, DollarSign, Maximize2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Nexus Tech Tower",
    cat: "Commercial",
    location: "Downtown Metro",
    client: "TechCorp Global",
    date: "March 2023",
    budget: "$48M",
    area: "285,000",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
    ],
    scope: "A landmark 42-story mixed-use tower in the heart of downtown, featuring premium office floors, retail at grade, and a rooftop observatory. Our team managed over 800 workers across concurrent trades, delivering on schedule despite complex urban logistics. The structure uses a reinforced concrete core with a diagrid steel exoskeleton, achieving LEED Platinum certification.",
    tags: ["High-Rise", "LEED Platinum", "Structural Steel", "Urban Construction"]
  },
  {
    id: 2,
    title: "Riverstone Bridge",
    cat: "Infrastructure",
    location: "West Valley",
    client: "State DOT",
    date: "July 2022",
    budget: "$120M",
    area: "42,000",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80",
    ],
    scope: "A 1.2km cable-stayed bridge spanning the West Valley gorge, replacing an aging structure. The project involved deep foundation work in challenging geological conditions, custom precast deck panels, and an accelerated construction timeline using off-site fabrication. The iconic asymmetric pylon has become an architectural landmark for the region.",
    tags: ["Cable-Stayed", "Civil Engineering", "Precast Concrete", "Seismic Design"]
  },
  {
    id: 3,
    title: "Apex Industrial Park",
    cat: "Industrial",
    location: "North Sector",
    client: "Apex Logistics",
    date: "November 2023",
    budget: "$35M",
    area: "520,000",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80",
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=900&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80",
    ],
    scope: "A 520,000 sq ft state-of-the-art logistics and warehousing complex featuring tilt-up concrete construction, 36-foot clear heights, cross-dock loading, and integrated solar roofing. The park accommodates 6 individual tenants with shared utility infrastructure and EV charging stations throughout the site.",
    tags: ["Tilt-Up Construction", "Industrial", "Sustainability", "Logistics"]
  },
  {
    id: 4,
    title: "Skyline Residences",
    cat: "Residential",
    location: "East Bay",
    client: "Vertex Development",
    date: "September 2023",
    budget: "$62M",
    area: "195,000",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=900&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    ],
    scope: "A luxury residential tower featuring 320 premium units across 28 floors. The project included a five-level underground parking structure, resort-style amenity deck, and a cantilevered sky lounge at level 25. Post-tensioned concrete slabs with flat-plate construction minimized floor-to-floor heights while maximizing unit ceiling heights.",
    tags: ["High-Rise Residential", "Post-Tensioned", "Luxury", "Amenity Design"]
  },
  {
    id: 5,
    title: "Harbor Freight Terminal",
    cat: "Industrial",
    location: "Port District",
    client: "Harbor Authority",
    date: "April 2022",
    budget: "$89M",
    area: "380,000",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=900&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80",
      "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=900&q=80",
    ],
    scope: "A deep-water freight terminal capable of handling super-Panamax vessels, featuring 4 berths, 3 container cranes, and a fully automated yard management system. Marine civil works included sheet pile bulkheads, dredging to -55 feet, and specialized corrosion-resistant concrete for the marine environment.",
    tags: ["Marine Civil", "Heavy Industrial", "Port Infrastructure", "Automation"]
  },
  {
    id: 6,
    title: "City General Hospital",
    cat: "Commercial",
    location: "Medical Center",
    client: "City Health Authority",
    date: "January 2024",
    budget: "$210M",
    area: "440,000",
    image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=900&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
    ],
    scope: "A new 600-bed acute care hospital with a Level 1 Trauma Center, 18 operating theatres, and a comprehensive cancer care wing. The seismically essential facility was designed to remain operational in a major seismic event. Complex MEP systems represent 40% of project cost, including 100% redundant critical systems and a 5MW on-site backup power plant.",
    tags: ["Healthcare", "Seismic", "Mission Critical", "Complex MEP"]
  },
  {
    id: 7,
    title: "Elevate Highway Extension",
    cat: "Infrastructure",
    location: "Route 90",
    client: "Metro Transit Authority",
    date: "June 2023",
    budget: "$340M",
    area: "N/A",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80",
    ],
    scope: "A 22km elevated highway extension connecting the outer suburbs to the city center, reducing commute times by 35%. The project used balanced cantilever construction for 14 major spans over existing roadways, with zero lane closures required during active construction. Night-shift crews worked 7 days a week for 36 consecutive months.",
    tags: ["Elevated Highway", "Balanced Cantilever", "Urban Infrastructure", "Accelerated"]
  },
  {
    id: 8,
    title: "Lumina Luxury Lofts",
    cat: "Residential",
    location: "Uptown",
    client: "Lumina Group",
    date: "August 2023",
    budget: "$28M",
    area: "95,000",
    image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=900&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    ],
    scope: "An adaptive reuse project converting a historic 1920s textile warehouse into 85 luxury loft residences. The challenge lay in preserving the original brick facade and timber-and-steel structural system while inserting modern residential floor plates and MEP infrastructure. The project received a heritage conservation award upon completion.",
    tags: ["Adaptive Reuse", "Heritage", "Residential", "Luxury"]
  },
  {
    id: 9,
    title: "Central Transit Hub",
    cat: "Infrastructure",
    location: "Downtown Core",
    client: "City Transit Authority",
    date: "December 2023",
    budget: "$180M",
    area: "210,000",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80",
    ],
    scope: "A new intermodal transit hub integrating bus, light rail, and commuter rail services under a single 210,000 sq ft concourse. The signature feature is a 180-meter long parametric roof structure composed of 2,400 unique GFRC panels. The project achieved an 18-month schedule compression through extensive prefabrication and parallel work packaging.",
    tags: ["Transit", "Parametric Design", "GFRC", "Intermodal"]
  },
];

export function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const projectId = parseInt(id || "1");
  const project = PROJECTS_DATA.find(p => p.id === projectId) || PROJECTS_DATA[0];
  
  // Find next project in the loop
  const nextIdx = PROJECTS_DATA.findIndex(p => p.id === projectId) + 1;
  const nextProject = nextIdx < PROJECTS_DATA.length ? PROJECTS_DATA[nextIdx] : PROJECTS_DATA[0];
  
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  // Reset gallery when project changes
  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [projectId]);

  return (
    <div className="min-h-screen bg-[#0F172A] font-['Space_Grotesk',sans-serif] pb-0">
      {/* Mini-Hero */}
      <div className="relative w-full h-[70vh] flex flex-col items-center justify-center pt-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(" + project.image + ")" }}
        />
        <div className="absolute inset-0 bg-[#0F172A]/75 backdrop-blur-sm" />
        
        <div className="absolute top-24 left-6 md:left-12 z-20">
          <Link href="/projects">
            <button className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 cursor-pointer">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-semibold tracking-wide uppercase">All Projects</span>
            </button>
          </Link>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <Reveal>
            <div className="inline-block mb-6 px-4 py-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 backdrop-blur-md">
              <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm">{project.cat}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              {project.title}
            </h1>
            <div className="flex items-center justify-center gap-2 text-white/80 text-lg bg-white/5 backdrop-blur-md border border-white/10 inline-flex px-6 py-2 rounded-full mx-auto">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              {project.location}
            </div>
          </Reveal>
        </div>
      </div>

      {/* 2-Column Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          
          {/* Left Column - Gallery & Scope */}
          <div className="lg:col-span-3 space-y-12">
            <Reveal>
              <div className="space-y-4">
                {/* Main Image */}
                <div className="w-full h-[400px] sm:h-[480px] rounded-xl overflow-hidden shadow-2xl border border-white/10">
                  <img 
                    src={project.gallery[activeGalleryIdx]} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                </div>
                
                {/* Thumbnails */}
                <div className="flex gap-4">
                  {project.gallery.map((img, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setActiveGalleryIdx(idx)}
                      className={"w-1/3 h-20 sm:h-24 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-300 " + (activeGalleryIdx === idx ? 'border-[#D4AF37] opacity-100' : 'border-transparent opacity-50 hover:opacity-100')}
                    >
                      <img src={img} alt={"Thumbnail " + (idx + 1)} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex flex-col items-start gap-2">
                  Scope of Work
                  <div className="w-16 h-1 bg-[#D4AF37] rounded-full"></div>
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  {project.scope}
                </p>
                
                <div className="flex flex-wrap gap-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 text-[#D4AF37] text-sm font-semibold tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column - Project Specs */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 space-y-8">
              <Reveal delay={300}>
                <div className="bg-[#1E293B] border border-[#D4AF37]/20 rounded-xl p-8 shadow-xl">
                  <h3 className="text-2xl font-bold text-white mb-6">Project Specs</h3>
                  <div className="w-full h-px bg-[#D4AF37]/20 mb-6"></div>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 border-b border-white/5 pb-6">
                      <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-1">Client</div>
                        <div className="text-white font-semibold text-lg">{project.client}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 border-b border-white/5 pb-6">
                      <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-1">Completion</div>
                        <div className="text-white font-semibold text-lg">{project.date}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 border-b border-white/5 pb-6">
                      <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                        <DollarSign className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-1">Budget</div>
                        <div className="text-white font-semibold text-lg">{project.budget}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 pb-2">
                      <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                        <Maximize2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-1">Total Area</div>
                        <div className="text-white font-semibold text-lg">{project.area} sq ft</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={400}>
                <Link href="/contact">
                  <button className="w-full py-4 px-6 rounded-lg border-2 border-[#D4AF37] text-[#D4AF37] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0F172A] transition-all duration-300 flex items-center justify-center gap-3 group cursor-pointer">
                    Contact About Project
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </Reveal>
            </div>
          </div>

        </div>
      </div>

      {/* Next Project Section */}
      <Reveal>
        <Link href={"/projects/" + nextProject.id}>
          <div className="group relative h-72 md:h-80 w-full overflow-hidden cursor-pointer mt-10">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
              style={{ backgroundImage: "url(" + nextProject.image + ")" }} />
            <div className="absolute inset-0 bg-[#0F172A]/80 group-hover:bg-[#0F172A]/60 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4 font-bold">Next Project</span>
              <h3 className="text-4xl md:text-5xl font-black group-hover:text-[#D4AF37] transition-colors duration-300">{nextProject.title}</h3>
              <div className="flex items-center gap-2 mt-6 text-white/60 text-sm font-semibold uppercase tracking-widest group-hover:text-white transition-colors">
                View Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </div>
        </Link>
      </Reveal>
    </div>
  );
}