
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-accent/10 rounded-bl-[100px] hidden md:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-gray-500 font-medium mb-4 text-lg">The Foundation for</p>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              An <span className="text-accent underline-accent">Open</span> <br /> Source City
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Explore the future of urban living through collaboration and technology. A comprehensive guide on how open-source principles are rebuilding modern cities.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-8">
              <button className="bg-accent text-gray-900 px-8 py-4 rounded-md font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
                Buy Book ($77)
              </button>
              <button className="flex items-center gap-2 text-gray-700 font-bold hover:text-accent transition-colors">
                Subscribe for Free Chapter <ArrowRight size={20} />
              </button>
            </div>
            
            <div className="text-gray-400 text-sm italic">
              * $77 for a limited time only<br />
              * By purchasing agree to the Terms & Conditions
            </div>
          </div>

          {/* Right Visual */}
          <div className="flex-1 relative">
            <div className="relative z-10 w-full max-w-md mx-auto">
              <img 
                src="https://picsum.photos/seed/book1/600/800" 
                alt="Book Cover Front" 
                className="rounded-lg shadow-2xl transform md:-rotate-6 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/20 rounded-full -z-10 blur-3xl"></div>
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-accent/30 rounded-full -z-10 blur-3xl"></div>
            </div>
            {/* Decorative stacking */}
            <div className="absolute top-4 left-10 -z-10 w-full max-w-md h-full bg-gray-200 rounded-lg transform md:-rotate-12 translate-x-4"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
