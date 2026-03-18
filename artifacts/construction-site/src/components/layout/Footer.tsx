import { Link } from "wouter";
import { HardHat, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#111] text-white/70 pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <HardHat className="w-8 h-8 text-primary" />
                <span className="text-2xl font-black tracking-tighter text-white">
                  <span className="text-primary">IRON</span>CLAD
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Building the future with uncompromising quality, innovative engineering, and industrial strength.
              We construct legacies that stand the test of time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Projects', 'Services', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`}>
                    <span className="hover:text-primary transition-colors cursor-pointer flex items-center gap-2 text-sm">
                      <ArrowRight className="w-3 h-3" />
                      {item}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {['Commercial Building', 'Civil Infrastructure', 'Industrial Facilities', 'Project Management'].map((item) => (
                <li key={item} className="text-sm hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                   <ArrowRight className="w-3 h-3" />
                   {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">124 Industrial Pkwy, Suite 400<br/>Metro City, MC 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">+1 (555) 867-5309</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">build@ironclad.engineering</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} Ironclad Engineering. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
