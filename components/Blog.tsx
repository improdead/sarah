import React from 'react';

const blogPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tag: 'Latest',
    title: "The Synergy Equation: Unlocking Your Team's Collective Power",
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tag: 'Latest',
    title: 'The Art of Alignment: How Great Teams Achieve Shared Goals',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    tag: 'Latest',
    title: 'Building Bridges: Enhancing Cross-Functional Teamwork',
  }
];

const Blog: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-pronali-green text-lime-900 text-xs font-bold uppercase tracking-wider mb-4">
                Our Blogs
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
                Get Smarter with Our Recent Posts
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                Recent posts are crafted to be more than just content—they are a resource designed to empower you with actionable knowledge and fresh perspectives.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {blogPosts.map((post) => (
                <div key={post.id} className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-[32px] h-80">
                        <img 
                            src={post.image} 
                            alt={post.title} 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                        
                        <div className="absolute top-6 left-6">
                            <span className="bg-pronali-green text-lime-900 text-xs font-bold px-3 py-1 rounded-full uppercase">
                                {post.tag}
                            </span>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6">
                            <h3 className="text-white font-bold text-xl leading-snug">
                                {post.title}
                            </h3>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="text-center">
             <button className="bg-[#8B5CF6] text-white font-bold px-8 py-4 rounded-full hover:bg-[#7C3AED] transition-colors shadow-lg shadow-purple-200">
                 Read More Articles
             </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;