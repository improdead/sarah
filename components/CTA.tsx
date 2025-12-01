import React from 'react';
import { ArrowRight, Calendar, Video, PlayCircle } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
        {/* Background dots pattern placeholder if needed, using simple css radial-gradient in style tag or just whitespace */}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
                {/* Decorative Shapes */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                    <div>
                        <div className="w-12 h-12 text-yellow-300 mb-6 animate-spin-slow">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Schedule your <br/>
                            <span className="text-yellow-300">free demo</span> <br/>
                            Session with us
                        </h2>
                        <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg mt-4 flex items-center gap-2">
                            Book a Call <ArrowRight size={20} />
                        </button>
                    </div>

                    <div className="bg-white rounded-[2rem] p-8 shadow-xl">
                        <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
                            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                                S
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">Sarah AI</h4>
                                <p className="text-xs text-slate-400">Welcome to this scheduling embed</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-4 border border-slate-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/50 transition-colors cursor-pointer group">
                                <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center shrink-0">
                                    <Video size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-blue-600">Discovery Call</h5>
                                    <p className="text-xs text-slate-500 leading-relaxed">
                                        This is an example of an event you would use to schedule time with potential customers.
                                    </p>
                                </div>
                                <ArrowRight size={16} className="ml-auto text-slate-300 group-hover:text-blue-500 mt-2" />
                            </div>

                            <div className="flex items-start gap-4 p-4 border border-slate-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/50 transition-colors cursor-pointer group">
                                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                    <PlayCircle size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-blue-600">Product Demo</h5>
                                    <p className="text-xs text-slate-500 leading-relaxed">
                                        See Sarah AI in action. We'll walk through a specific workflow tailored to your needs.
                                    </p>
                                </div>
                                <ArrowRight size={16} className="ml-auto text-slate-300 group-hover:text-blue-500 mt-2" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default CTA;