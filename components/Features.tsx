import React from 'react';
import { 
  TrendingUp, 
  Package, 
  Truck, 
  BarChart3, 
  ShoppingCart, 
  Wallet,
  ArrowRight
} from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Header */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900 mb-8 leading-tight">
            Say goodbye to bottlenecks in <span className="text-blue-600">Operations</span> <br className="hidden md:block" />
            Manage your supply chain effortlessly with <span className="text-blue-600">Sarah AI</span>
          </h2>
          
          {/* Decorative Arrow SVG */}
          <div className="flex justify-center -mt-2">
            <svg width="240" height="60" viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-300 transform rotate-2">
              <path d="M20 10C60 10 100 45 160 45C200 45 220 20 230 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 8"/>
              <path d="M220 10L230 15L220 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Feature 1: Demand Forecasting (Zig) */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
            <div className="w-full md:w-1/2">
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-lg">
                    {/* Mockup */}
                    <div className="bg-white rounded-lg shadow-sm p-4 border border-slate-100">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-bold text-slate-700">Demand Prediction</h4>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">High Accuracy</span>
                        </div>
                        <div className="space-y-3">
                            <div className="h-2 bg-slate-100 rounded w-full">
                                <div className="h-full bg-blue-500 rounded w-3/4"></div>
                            </div>
                            <div className="h-2 bg-slate-100 rounded w-full">
                                <div className="h-full bg-purple-500 rounded w-1/2"></div>
                            </div>
                            <div className="h-2 bg-slate-100 rounded w-full">
                                <div className="h-full bg-yellow-500 rounded w-5/6"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold text-blue-900 mb-4">Empower your teams to <span className="text-blue-600">forecast</span>, not guess</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    AI-powered predictions that adapt to market dynamics in real-time. Reduce dependencies, accelerate decision making and save costs by knowing exactly what to order.
                </p>
                <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-3 text-slate-700 font-medium">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div> Seasonal Trend Analysis
                    </li>
                    <li className="flex items-center gap-3 text-slate-700 font-medium">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div> Competitor Signal Tracking
                    </li>
                </ul>
            </div>
        </div>

        {/* Feature 2: No-Tech Config (Zag) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16 mb-32">
            <div className="w-full md:w-1/2">
                 <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-lg relative overflow-hidden">
                     {/* Decorative arrow */}
                     <div className="absolute top-4 right-4 text-slate-300">
                         <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                             <path d="M10,90 Q50,10 90,50" />
                         </svg>
                     </div>
                     
                    {/* Mockup */}
                    <div className="bg-white rounded-lg shadow-sm p-4 border border-slate-100">
                        <div className="flex items-center gap-3 border-b border-slate-50 pb-3 mb-3">
                             <div className="w-8 h-8 rounded bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">GL</div>
                             <div>
                                 <div className="text-xs font-bold text-slate-700">GitLab Integration</div>
                                 <div className="text-[10px] text-slate-400">Status: Active</div>
                             </div>
                             <div className="ml-auto text-xs font-mono text-slate-500">$15800</div>
                        </div>
                        <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">AS</div>
                             <div>
                                 <div className="text-xs font-bold text-slate-700">Asana Sync</div>
                                 <div className="text-[10px] text-slate-400">Status: Pending</div>
                             </div>
                             <div className="ml-auto text-xs font-mono text-slate-500">$1366.60</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold text-blue-900 mb-4">No-Tech Expertise Needed <br/> <span className="text-blue-600">Configure Workflows Easily</span></h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    Tailor your operations for different channels needs by enabling features based on priority, region, or account type without a developer.
                </p>
                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                    Know More
                </button>
            </div>
        </div>

        {/* Feature 3: Revenue (Zig) */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
            <div className="w-full md:w-1/2">
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-lg">
                     <div className="flex gap-4">
                         <div className="bg-white p-4 rounded-xl shadow-sm flex-1 border border-slate-100">
                             <div className="text-xs text-slate-400 mb-1">Stock Features</div>
                             <div className="font-bold text-slate-700">Beta</div>
                             <div className="mt-4 flex justify-between items-center">
                                 <span className="text-[10px] text-slate-400">Enable</span>
                                 <div className="w-8 h-4 bg-slate-200 rounded-full relative">
                                     <div className="absolute left-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                                 </div>
                             </div>
                         </div>
                         <div className="bg-white p-4 rounded-xl shadow-sm flex-1 border-2 border-blue-500 relative transform scale-110">
                             <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Active</div>
                             <div className="text-xs text-slate-400 mb-1">Analytics</div>
                             <div className="font-bold text-slate-700">Advance</div>
                             <div className="mt-4 flex justify-between items-center">
                                 <span className="text-[10px] text-red-400 font-bold">Trial</span>
                                 <div className="w-8 h-4 bg-blue-500 rounded-full relative">
                                     <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                                 </div>
                             </div>
                         </div>
                     </div>
                </div>
            </div>
            <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold text-blue-900 mb-4">Avoid Revenue Leakage <br/> <span className="text-blue-600">Track inventory costs efficiently</span></h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    Monitor the status of each SKU & never miss out on collecting payment for fulfilled orders or overlooking potential conversion opportunities from trial products.
                </p>
                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                    Start Trial Now
                </button>
            </div>
        </div>

        {/* Bottom Grid Header */}
        <div className="mt-32 mb-12">
            <h3 className="text-3xl font-bold text-blue-900 mb-2">Take advantage from the top <br/> <span className="text-blue-600">in-category</span> features</h3>
            <div className="h-1.5 w-24 bg-yellow-400 rounded-full mt-6"></div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
                { title: 'Logistics Optimization', desc: 'Smart routing and delivery scheduling for maximum efficiency', icon: Truck, bg: 'bg-blue-600', text: 'text-white' },
                { title: 'Performance Analytics', desc: 'Real-time insights and KPI tracking across all operations', icon: BarChart3, bg: 'bg-white', text: 'text-slate-900', border: true },
                { title: 'Order Operations', desc: 'Streamlined order processing from placement to fulfillment', icon: ShoppingCart, bg: 'bg-blue-600', text: 'text-white' },
                { title: 'Cashflow Mgmt', desc: 'Intelligent financial planning and cash position optimization', icon: Wallet, bg: 'bg-white', text: 'text-slate-900', border: true },
             ].map((item, idx) => (
                 <div key={idx} className={`${item.bg} rounded-[2rem] p-8 ${item.border ? 'border border-slate-200 shadow-sm' : 'shadow-xl shadow-blue-900/10'} flex flex-col h-full hover:-translate-y-1 transition-transform duration-300`}>
                     <div className={`w-14 h-14 rounded-full ${item.bg === 'bg-white' ? 'bg-blue-50 text-blue-600' : 'bg-white/20 text-white'} flex items-center justify-center mb-6`}>
                         <item.icon size={28} />
                     </div>
                     <h4 className={`font-bold text-xl ${item.text} mb-3`}>{item.title}</h4>
                     <p className={`text-sm ${item.bg === 'bg-white' ? 'text-slate-500' : 'text-blue-100'} leading-relaxed mb-8 flex-1`}>
                         {item.desc}
                     </p>
                     <div className="mt-auto">
                        <button className={`p-2 rounded-full ${item.bg === 'bg-white' ? 'bg-blue-50 text-blue-600' : 'bg-white/10 text-white hover:bg-white/20'} transition-colors`}>
                            <ArrowRight size={20} />
                        </button>
                     </div>
                 </div>
             ))}
        </div>

      </div>
    </section>
  );
};

export default Features;