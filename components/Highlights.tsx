
import React from 'react';

const HighlightCard = ({ title, text }: { title: string; text: string }) => (
  <div className="flex flex-col space-y-4 p-6 bg-white border-l-4 border-accent shadow-sm hover:shadow-md transition-shadow">
    <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
    <p className="text-gray-600 leading-relaxed">
      {text}
    </p>
    <a href="#" className="text-sm font-bold text-gray-900 hover:text-accent transition-colors">
      Read More →
    </a>
  </div>
);

const Highlights: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold mb-16">
        Highlight of <span className="text-accent underline-accent">The Book</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <HighlightCard 
          title="Success Stories" 
          text="Case studies of cities like Barcelona and Tallinn that have successfully implemented open-source urban platforms to increase transparency and public participation."
        />
        <HighlightCard 
          title="Tips & Tricks" 
          text="Practical frameworks for local governments to transition from legacy proprietary systems to flexible, modular open-source digital infrastructure."
        />
        <HighlightCard 
          title="Innovation Ideas" 
          text="Forward-thinking concepts about decentralized utility management, blockchain-based voting systems, and real-time civic feedback loops."
        />
      </div>
    </div>
  );
};

export default Highlights;
