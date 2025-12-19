
import React from 'react';
import { Download } from 'lucide-react';

const PricingCard = ({ title, price, description, isFeatured }: { title: string; price: string; description: string; isFeatured?: boolean }) => (
  <div className={`flex flex-col p-8 rounded-xl border-2 transition-all ${isFeatured ? 'border-accent bg-accent/5 scale-105 shadow-xl' : 'border-gray-100 bg-white hover:border-accent'}`}>
    <h3 className="text-lg font-bold uppercase tracking-widest text-gray-500 mb-4">{title}</h3>
    <div className="flex items-baseline gap-1 mb-6">
      <span className="text-5xl font-extrabold text-accent">{price}</span>
      <span className="text-2xl font-bold text-accent">$</span>
    </div>
    <p className="text-gray-500 mb-10 leading-relaxed">
      {description}
    </p>
    <button className="mt-auto bg-accent text-gray-900 px-6 py-4 rounded font-bold flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all shadow-md group">
      Download <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
    </button>
  </div>
);

const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
        <div className="md:w-1/3">
          <h2 className="text-4xl font-bold mb-6">
            Pricing <span className="text-accent underline-accent">of Book</span>
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Choose the format that fits your lifestyle. Whether you prefer a digital copy for your device or a premium hardcover for your bookshelf, we've got you covered.
          </p>
          <button className="mt-8 bg-accent text-gray-900 px-8 py-3 rounded font-bold hover:shadow-lg transition-all">
            Read More →
          </button>
        </div>
        
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <PricingCard 
            title="First Chapter" 
            price="0" 
            description="Get a taste of our vision with the full first chapter for free." 
          />
          <PricingCard 
            title="E-Book" 
            price="20" 
            description="Fully searchable PDF and EPUB versions for all your digital devices." 
            isFeatured
          />
          <PricingCard 
            title="Printed Books" 
            price="77" 
            description="Premium hardcover edition with exclusive maps and diagrams." 
          />
        </div>
      </div>
    </div>
  );
};

export default Pricing;
