
import React from 'react';
import { Facebook, Twitter, Instagram, Globe } from 'lucide-react';

const Author: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold mb-10">
            About <span className="text-accent underline-accent">the Author</span>
          </h2>
          
          <div className="prose prose-lg text-gray-600 space-y-6">
            <p>
              <span className="text-accent font-bold">John Doe</span> is a world-renowned urbanist and technology advocate with over 15 years of experience in civic engineering. His research focuses on the intersection of human-centered design and open-source ecosystems.
            </p>
            <p>
              He has advised major metropolises across three continents on how to leverage digital equity to improve public services. His work has been featured in major publications and he frequently speaks at international summits on urban innovation.
            </p>
          </div>
          
          <button className="mt-8 bg-transparent text-gray-900 font-bold border-b-2 border-accent hover:text-accent transition-colors pb-1 mb-8">
            Read More →
          </button>
          
          <div className="flex items-center gap-6 mb-10">
            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Twitter size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Globe size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Instagram size={24} /></a>
          </div>
          
          {/* Mock Signature */}
          <div className="opacity-80 grayscale">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b3/Signature_of_John_Doe.png" alt="Signature" className="h-16 w-auto" onError={(e) => { e.currentTarget.src = "https://picsum.photos/seed/signature/200/60"; }} />
          </div>
        </div>
        
        <div className="lg:w-1/2 relative">
          <div className="relative z-10">
             <img src="https://picsum.photos/seed/author/600/700" alt="Author" className="rounded-xl shadow-2xl" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 bg-accent -z-10 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Author;
