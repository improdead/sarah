import React from 'react';

const TrustedBy: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-slate-400 mb-8 uppercase tracking-widest">Companies that love our product</p>
          
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <h3 className="text-2xl font-bold text-slate-700 flex items-center gap-2"><span className="w-6 h-6 rounded-full border-2 border-slate-700"></span>goldline</h3>
             <h3 className="text-2xl font-bold text-slate-700 flex items-center gap-2">aven.</h3>
             <h3 className="text-2xl font-bold text-slate-700 flex items-center gap-2 font-serif italic">kanba</h3>
             <h3 className="text-2xl font-bold text-slate-700 flex items-center gap-2">kyan</h3>
             <h3 className="text-2xl font-bold text-slate-700 flex items-center gap-2">Spotify</h3>
          </div>
      </div>
    </section>
  );
};

export default TrustedBy;