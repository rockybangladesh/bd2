
import React from 'react';

const AboutBook: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center gap-16">
        {/* Title & Text */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-10">
            About <span className="text-accent underline-accent">The Book</span>
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
            <p>
              <span className="text-accent font-bold">An Open Source City</span> provides an in-depth look at how civic engagement and digital infrastructure are merging to create smarter, more efficient urban environments. From public data to collaborative governance, this book maps out the architecture of tomorrow's metropolis.
            </p>
            <p>
              Discover why thousands of city planners, tech enthusiasts, and community leaders are turning to these principles to solve housing, transportation, and sustainability challenges in real-time.
            </p>
          </div>
          <button className="mt-10 bg-accent text-gray-900 px-8 py-3 rounded font-bold hover:shadow-lg transition-all">
            Read More →
          </button>
        </div>

        {/* Visual */}
        <div className="flex-1">
          <div className="relative group">
            <img 
              src="https://picsum.photos/seed/openbook/800/600" 
              alt="Open Book Visualization" 
              className="rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute -inset-4 border-2 border-accent/20 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutBook;
