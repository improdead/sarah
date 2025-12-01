import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-16 relative bg-blue-600 overflow-hidden">
      {/* Background Decor Elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-blue-400/30 rounded-full blur-xl animate-bounce-slow"></div>
      <div className="absolute top-40 right-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Top Tag */}
        <div className="flex justify-center mb-6">
          <span className="text-blue-100 font-semibold tracking-wider text-xs uppercase bg-blue-500/50 px-4 py-1.5 rounded-full backdrop-blur-sm border border-blue-400/50">
            More than just automation
          </span>
        </div>

        {/* Headlines */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto">
          Comprehensive <span className="text-yellow-300">CPG</span> <br />
          Workflow Automation
        </h1>
        
        <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          Every aspect of your supply chain, powered by AI agents that never sleep.
          Efficiently handle forecasting, inventory, and logistics.
        </p>

        {/* CTA */}
        <div className="flex justify-center mb-16">
          <button className="bg-white text-blue-600 px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-blue-50 transition-all flex items-center gap-2 shadow-xl shadow-blue-900/20">
            Get free Demo <ArrowRight size={16} />
          </button>
        </div>

        {/* Dashboard Image */}
        <div className="relative w-full max-w-[1000px] mx-auto rounded-xl overflow-hidden shadow-2xl bg-white border-4 border-white/20">
             {/* Browser Header Mockup */}
             <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center gap-2">
                 <div className="flex gap-1.5">
                     <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                 </div>
                 <div className="flex-1 text-center">
                     <div className="inline-block bg-white px-3 py-0.5 rounded text-[10px] text-slate-400 border border-slate-200">hellosarah.ai</div>
                 </div>
             </div>
             
             {/* Image */}
             <img 
               src="https://www.hellosarah.ai/_next/image?url=%2Fimages%2Fdashboard.webp&w=3840&q=75" 
               alt="Sarah AI Dashboard" 
               className="w-full h-auto block"
             />
        </div>
      </div>

      {/* Curved Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="fill-white w-full h-auto">
              <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
          </svg>
      </div>
    </section>
  );
};

export default Hero;