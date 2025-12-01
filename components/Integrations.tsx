import React from 'react';
import { Code2, Settings, Users, Zap } from 'lucide-react';

const Integrations: React.FC = () => {
  return (
    <section className="py-24 bg-[#1E293B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step 1 */}
        <div className="flex flex-col md:flex-row gap-12 mb-24 border-b border-slate-700 pb-24 last:border-0 last:pb-0">
            <div className="w-full md:w-5/12 pt-8">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-6 font-bold text-xl shadow-lg shadow-blue-500/30">
                    <Code2 size={24} />
                </div>
                <div className="text-blue-400 font-bold text-sm tracking-wider uppercase mb-2">Step 1</div>
                <h3 className="text-3xl font-bold mb-4">Integration that happens quick</h3>
                <p className="text-slate-400 leading-relaxed text-lg">
                    With our intuitive interface and comprehensive documentation, you can seamlessly connect Sarah AI to your existing supply chain ERPs without any technical headaches.
                </p>
                <div className="mt-8 flex gap-3">
                    <span className="px-3 py-1 bg-slate-800 rounded text-xs text-slate-300 font-mono border border-slate-700">API Key</span>
                    <span className="px-3 py-1 bg-slate-800 rounded text-xs text-slate-300 font-mono border border-slate-700">Webhook</span>
                </div>
            </div>
            <div className="w-full md:w-7/12">
                <div className="bg-slate-900 rounded-xl border border-slate-700 p-1 shadow-2xl">
                    <div className="bg-[#0F172A] rounded-lg p-6 overflow-hidden">
                        <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-4 text-xs text-slate-500">integration_setup.js</span>
                        </div>
                        <pre className="font-mono text-xs md:text-sm text-blue-300 overflow-x-auto">
{`const sarah = require('sarah-ai-sdk');

// Initialize with your API Key
const client = new sarah.Client({
  apiKey: process.env.SARAH_API_KEY,
  environment: 'production'
});

await client.connect({
  source: 'Shopify',
  sync: ['inventory', 'orders']
});

console.log('Sarah AI Agent Connected 🚀');`}
                        </pre>
                    </div>
                </div>
            </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col md:flex-row-reverse gap-12 mb-24 border-b border-slate-700 pb-24">
            <div className="w-full md:w-5/12 pt-8">
                <div className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center mb-6 font-bold text-xl shadow-lg">
                    <Settings size={24} />
                </div>
                <div className="text-blue-400 font-bold text-sm tracking-wider uppercase mb-2">Step 2</div>
                <h3 className="text-3xl font-bold mb-4">Configure your Agent</h3>
                <p className="text-slate-400 leading-relaxed text-lg">
                    Once you have completed the integration, create a feature in the dashboard. Define thresholds for reordering, shipping rules, and alert preferences.
                </p>
            </div>
            <div className="w-full md:w-7/12">
                 <div className="bg-white rounded-xl shadow-2xl p-6 text-slate-900">
                      <div className="flex items-center gap-2 mb-6 text-slate-400 text-sm">
                          <Settings size={16} /> Configure Agent Rules
                      </div>
                      <div className="space-y-4">
                          <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">Agent Name</label>
                              <div className="bg-slate-50 border border-slate-200 rounded p-2 text-sm">Inventory_Guardian_01</div>
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">Trigger Action</label>
                              <div className="flex gap-2">
                                  <div className="flex-1 bg-blue-50 border border-blue-200 text-blue-700 rounded p-2 text-sm flex justify-between items-center">
                                      Reorder Stock <span className="text-[10px] bg-blue-200 px-1 rounded">Active</span>
                                  </div>
                                  <div className="flex-1 bg-slate-50 border border-slate-200 text-slate-400 rounded p-2 text-sm">
                                      Alert Manager
                                  </div>
                              </div>
                          </div>
                      </div>
                 </div>
            </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-5/12 pt-8">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mb-6 font-bold text-xl border border-slate-500">
                    <Users size={24} />
                </div>
                <div className="text-blue-400 font-bold text-sm tracking-wider uppercase mb-2">Step 3</div>
                <h3 className="text-3xl font-bold mb-4">Setup your target audience</h3>
                <p className="text-slate-400 leading-relaxed text-lg">
                    Seamlessly tailor your operations to specific regions or customer segments. Ensure the right stock reaches the right audience at the right time.
                </p>
            </div>
             <div className="w-full md:w-7/12">
                <div className="bg-white rounded-xl shadow-2xl p-1 overflow-hidden">
                     <div className="bg-slate-50 p-6 border-b border-slate-100">
                         <div className="flex justify-between items-center">
                             <h4 className="font-bold text-slate-800">Target Audience</h4>
                             <button className="bg-blue-600 text-white text-xs px-3 py-1 rounded font-bold">Upload CSV</button>
                         </div>
                     </div>
                     <div className="p-6">
                         <div className="flex gap-4 mb-4">
                             <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-200">All Users</button>
                             <button className="text-slate-500 px-4 py-2 text-sm font-medium">Select Users</button>
                         </div>
                         <div className="border border-slate-200 rounded-lg p-4 bg-white">
                             <div className="text-xs font-bold text-slate-500 mb-2">Select Enterprise</div>
                             <div className="flex flex-wrap gap-2">
                                 <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">Microsoft X</span>
                                 <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">Uber X</span>
                                 <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">Nykaa X</span>
                             </div>
                         </div>
                     </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Integrations;