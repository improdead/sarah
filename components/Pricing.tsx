import React from 'react';
import { Check, X } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                    Best in Class <br/>
                    <span className="text-yellow-300 italic">Features</span>
                </h2>
                <div className="w-24 h-1 bg-yellow-300 rounded mt-2"></div>
            </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
            <div className="min-w-[800px]">
                {/* Header */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <div className="col-span-1"></div>
                    <div className="col-span-1 text-center">
                        <div className="bg-white rounded-t-2xl p-6 pb-2">
                            <h3 className="font-bold text-blue-900 text-lg">Sarah AI</h3>
                            <p className="text-xs text-blue-500">Per User / Per Year</p>
                        </div>
                    </div>
                    <div className="col-span-1 text-center pt-6">
                        <h3 className="font-bold text-white text-lg opacity-90">LaunchDarkly</h3>
                        <p className="text-xs text-blue-200">Per User / Per Year</p>
                    </div>
                    <div className="col-span-1 text-center pt-6">
                        <h3 className="font-bold text-white text-lg opacity-90">DemoStack</h3>
                        <p className="text-xs text-blue-200">Per User / Per Year</p>
                    </div>
                </div>

                {/* Rows Container */}
                <div className="space-y-2">
                    {[
                        "Custom Checkout",
                        "Smart Forecasting",
                        "Inventory Auto-Sync",
                        "Multi-Channel Logistics",
                        "Agentic Operations",
                        "Integrations"
                    ].map((feature, i) => (
                        <div key={i} className="grid grid-cols-4 gap-4 items-center">
                            {/* Feature Name */}
                            <div className="col-span-1 py-4">
                                <span className="text-white font-medium pl-4">{feature}</span>
                            </div>

                            {/* Sarah AI Column (White Card Effect) */}
                            <div className="col-span-1 bg-white flex justify-center py-4 first:rounded-t-none last:rounded-b-2xl shadow-sm relative z-10 mx-2">
                                <div className="w-8 h-8 rounded-full bg-teal-400 flex items-center justify-center">
                                    <Check size={16} className="text-white" strokeWidth={3} />
                                </div>
                            </div>

                            {/* Competitor 1 */}
                            <div className="col-span-1 flex justify-center py-4 border-b border-blue-500/30">
                                {i < 2 ? (
                                    <div className="w-8 h-8 rounded-full bg-blue-500/50 flex items-center justify-center border border-blue-400">
                                        <Check size={16} className="text-white" />
                                    </div>
                                ) : (
                                    <div className="w-8 h-8 rounded-full bg-blue-800/50 flex items-center justify-center">
                                         <X size={16} className="text-blue-300" />
                                    </div>
                                )}
                            </div>

                            {/* Competitor 2 */}
                            <div className="col-span-1 flex justify-center py-4 border-b border-blue-500/30">
                                {i === 0 ? (
                                    <div className="w-8 h-8 rounded-full bg-blue-500/50 flex items-center justify-center border border-blue-400">
                                        <Check size={16} className="text-white" />
                                    </div>
                                ) : (
                                    <div className="w-8 h-8 rounded-full bg-blue-800/50 flex items-center justify-center">
                                         <X size={16} className="text-blue-300" />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;