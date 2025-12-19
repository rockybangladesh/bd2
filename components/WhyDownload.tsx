
import React from 'react';
import { CheckCircle } from 'lucide-react';

const WhyDownload: React.FC = () => {
  return (
    <div className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/bg-library/1920/1080" 
          className="w-full h-full object-cover opacity-10"
          alt="Library Background"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img 
              src="https://picsum.photos/seed/why/600/800" 
              alt="Hands holding book" 
              className="rounded-2xl shadow-2xl"
            />
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-extrabold mb-8">
              Why People <span className="text-accent underline-accent">Download This E-Book?</span>
            </h2>
            
            <ul className="space-y-6">
              {[
                "Gain exclusive access to 10+ urban planning frameworks used globally.",
                "Learn how to reduce city IT costs by up to 40% using open source.",
                "Understand the security protocols for open civic data management.",
                "Join a global community of 5000+ urban innovators.",
                "Practical checklists for starting your own community projects."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <CheckCircle className="text-accent shrink-0 mt-1" size={24} />
                  <p className="text-gray-700 text-lg leading-snug">{item}</p>
                </li>
              ))}
            </ul>
            
            <button className="mt-12 text-accent font-bold text-lg border-b-2 border-accent hover:text-gray-900 hover:border-gray-900 transition-all">
              Read More →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyDownload;
