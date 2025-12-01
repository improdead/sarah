import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Jonathan Smith',
    role: 'Freelance UX UI Designer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    quote: '"Best Real-time Project Collaborator!"',
    text: 'As a freelancer, the FREE plan was an absolute game-changer. It gave me all the essential tools to organize my client.'
  },
  {
    name: 'Rubaba Dowla',
    role: 'Founder, DigiTech Agency',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    quote: '"Observe Task at a Glance!"',
    text: 'The Pro plan worked really hard to make sure our team was satisfied. The automation features and ad-ons.'
  },
  {
    name: 'Robert Fox',
    role: 'CEO, AppNovia LLC',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    quote: '"Time-saver to Engage with Team!"',
    text: 'This plan provides the robust tools and plugins required. The security features and dedicated personalized support.'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pronali-green text-lime-900 text-xs font-bold uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            What Our Client Says About Us
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Our mission has always been to build more than just a product; we aim to build lasting partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
                <div key={index} className="bg-white border border-slate-100 p-8 rounded-[32px] hover:shadow-xl transition-all duration-300">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                                <p className="text-xs text-slate-500">{item.role}</p>
                            </div>
                        </div>
                        <div className="flex gap-0.5 text-amber-400">
                            <Star size={14} fill="currentColor" />
                        </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {item.text}
                    </p>
                    <p className="font-bold text-slate-800 text-sm">
                        {item.quote}
                    </p>
                </div>
            ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-12">
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="w-2 h-2 rounded-full bg-pronali-purple"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;