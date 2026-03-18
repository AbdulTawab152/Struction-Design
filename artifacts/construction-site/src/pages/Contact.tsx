import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully",
        description: "An Ironclad representative will contact you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero */}
      <div className="bg-[#1A1A1A] py-20 border-b-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Partner with us for your next major engineering or construction project. We're ready to build.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <Reveal>
            <SectionHeader title="Headquarters" subtitle="Visit Us" />
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold uppercase tracking-wider mb-1">Main Office</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    124 Industrial Pkwy, Suite 400<br />
                    Metro City, MC 90210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold uppercase tracking-wider mb-1">Direct Line</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    +1 (555) 867-5309<br />
                    Mon-Fri: 7am - 6pm
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold uppercase tracking-wider mb-1">Email inquiries</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    build@ironclad.engineering<br />
                    bids@ironclad.engineering
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-slate-200 rounded-sm border border-border relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-industrial-pattern opacity-10" />
              <div className="text-center z-10">
                <MapPin className="w-10 h-10 text-muted-foreground mx-auto mb-2 opacity-50" />
                <span className="text-muted-foreground font-semibold uppercase tracking-widest text-sm">Interactive Map Placeholder</span>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={200}>
            <div className="bg-card border border-border p-8 md:p-10 rounded-sm shadow-xl">
              <h3 className="text-2xl font-black uppercase tracking-wide mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name *</label>
                    <input required type="text" className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-sm px-4 py-3 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Company</label>
                    <input type="text" className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-sm px-4 py-3 outline-none transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address *</label>
                    <input required type="email" className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-sm px-4 py-3 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                    <input type="tel" className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-sm px-4 py-3 outline-none transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Service Required</label>
                  <select className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-sm px-4 py-3 outline-none transition-all appearance-none">
                    <option>Commercial Building</option>
                    <option>Civil Infrastructure</option>
                    <option>Architectural Design</option>
                    <option>Project Management</option>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Project Details *</label>
                  <textarea required rows={5} className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-sm px-4 py-3 outline-none transition-all resize-none"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold tracking-widest uppercase py-4 rounded-sm transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit Request"}
                  {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
