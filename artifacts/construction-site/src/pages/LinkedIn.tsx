import { ThumbsUp, MessageSquare, Share2, Briefcase, Users, Link as LinkIcon, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function LinkedIn() {
  return (
    <div className="min-h-screen bg-[#F3F2EF] pt-24 pb-12 font-sans">
      {/* LinkedIn specific branding override hint */}
      <div className="bg-[#0A66C2] text-white text-center py-2 text-sm font-semibold sticky top-[72px] z-40 shadow-md">
        Connect with us professionally on our official network
      </div>

      <div className="max-w-[1128px] mx-auto px-4 sm:px-6 mt-8 flex flex-col lg:flex-row gap-6">
        
        {/* Main Content Column */}
        <div className="lg:w-3/4 space-y-4">
          
          {/* Company Profile Header Card */}
          <Reveal className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Banner Placeholder */}
            <div className="h-48 bg-gradient-to-r from-slate-800 via-[#0A66C2] to-slate-900 relative">
              <div className="absolute inset-0 bg-industrial-pattern opacity-20" />
            </div>
            
            <div className="px-6 pb-6 relative">
              {/* Logo Placeholder */}
              <div className="w-32 h-32 bg-white border-4 border-white rounded-sm shadow-md absolute -top-16 flex items-center justify-center">
                 <div className="w-full h-full bg-[#1A1A1A] flex items-center justify-center text-white font-black text-2xl">
                   <span className="text-primary">I</span>C
                 </div>
              </div>

              <div className="mt-20 flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Ironclad Engineering</h1>
                  <p className="text-lg text-gray-600 mt-1">Building the Future, One Structure at a time.</p>
                  <p className="text-sm text-gray-500 mt-2">Construction · Metro City, MC · 15,241 followers</p>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <button className="bg-[#0A66C2] hover:bg-[#004182] text-white px-5 py-1.5 rounded-full font-semibold transition-colors flex items-center gap-1">
                      <ExternalLink className="w-4 h-4" /> Follow
                    </button>
                    <button className="border border-[#0A66C2] text-[#0A66C2] hover:bg-blue-50 px-5 py-1.5 rounded-full font-semibold transition-colors">
                      Visit website
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* About Section */}
          <Reveal delay={100} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
              Ironclad Engineering is a premier industrial construction and civil engineering firm dedicated to building resilient, high-performance infrastructure. 
              
              With over 25 years of experience, we specialize in heavy civil works, commercial superstructures, and complex industrial facilities. Our team of expert engineers and project managers ensure that every project is delivered with uncompromising safety, quality, and precision.
            </p>
            <div className="grid grid-cols-2 gap-y-4 mt-6 text-sm">
              <div>
                <dt className="font-semibold text-gray-900">Website</dt>
                <dd className="text-[#0A66C2] hover:underline cursor-pointer">ironclad.engineering</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">Industry</dt>
                <dd className="text-gray-600">Construction & Civil Engineering</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">Company size</dt>
                <dd className="text-gray-600">501-1,000 employees</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">Headquarters</dt>
                <dd className="text-gray-600">Metro City, MC</dd>
              </div>
            </div>
          </Reveal>

          {/* Feed / Posts */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 px-2 mt-6">Recent Updates</h2>
            
            {[
              {
                text: "Thrilled to announce the topping out of the Nexus Tech Tower! A massive milestone for our commercial division. Thanks to the 400+ crew members who worked tirelessly and safely to reach this point. #Construction #Engineering #SafetyFirst",
                img: "from-slate-700 to-slate-500",
                likes: 342, comments: 45
              },
              {
                text: "We are hiring! Ironclad is looking for Senior Structural Engineers to join our growing infrastructure team. If you are passionate about building bridges that last centuries, apply today. Link in comments.",
                img: null,
                likes: 128, comments: 12
              },
              {
                text: "Sustainability in heavy industry isn't just a buzzword. Read our latest whitepaper on how we reduced concrete carbon emissions by 30% on the Apex Industrial Park project.",
                img: "from-emerald-800 to-emerald-600",
                likes: 512, comments: 89
              }
            ].map((post, i) => (
              <Reveal key={i} delay={150 + (i*50)} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 flex items-start gap-3">
                  <div className="w-12 h-12 bg-[#1A1A1A] rounded-sm flex items-center justify-center text-white font-bold shrink-0">IC</div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Ironclad Engineering</h3>
                    <p className="text-xs text-gray-500">15,241 followers</p>
                    <p className="text-xs text-gray-500">{i + 1}d • 🌐</p>
                  </div>
                </div>
                <div className="px-4 pb-2 text-sm text-gray-800 whitespace-pre-line">
                  {post.text}
                </div>
                {post.img && (
                  <div className={`w-full h-64 bg-gradient-to-br ${post.img} mt-2 flex items-center justify-center`}>
                    {/* Placeholder visual */}
                    <div className="text-white/50 border-2 border-white/20 p-8 rounded font-mono uppercase tracking-widest text-xl">Project Image</div>
                  </div>
                )}
                
                <div className="px-4 py-2 border-b border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                  <span className="flex items-center bg-blue-100 text-blue-600 rounded-full p-1"><ThumbsUp className="w-3 h-3" /></span>
                  {post.likes} • {post.comments} comments
                </div>
                
                <div className="px-2 py-2 flex justify-between">
                  {['Like', 'Comment', 'Share', 'Send'].map((action, j) => {
                    const icons = [ThumbsUp, MessageSquare, Share2, LinkIcon];
                    const Icon = icons[j];
                    return (
                      <button key={action} className="flex-1 flex items-center justify-center gap-2 text-gray-600 hover:bg-gray-100 py-3 rounded text-sm font-semibold transition-colors">
                        <Icon className="w-5 h-5" /> {action}
                      </button>
                    )
                  })}
                </div>
              </Reveal>
            ))}
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="lg:w-1/4 space-y-4">
          <Reveal delay={300} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Affiliated pages</h3>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-sm flex items-center justify-center text-white text-xs font-bold">ICE</div>
              <div>
                <h4 className="text-sm font-bold hover:text-[#0A66C2] cursor-pointer">Ironclad Equipment</h4>
                <p className="text-xs text-gray-500">Machinery</p>
                <button className="mt-2 border border-gray-600 text-gray-600 rounded-full px-4 py-1 text-sm font-semibold hover:bg-gray-100">Follow</button>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={400} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Employees</h3>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-semibold text-gray-700">642 on LinkedIn</span>
            </div>
            <button className="w-full text-center text-[#0A66C2] font-semibold text-sm hover:bg-blue-50 py-2 rounded transition-colors">
              See all employees
            </button>
          </Reveal>
        </div>

      </div>
    </div>
  );
}
