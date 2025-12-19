
import React from 'react';

const BannerCTA: React.FC = () => {
  return (
    <div className="bg-accent py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center md:text-left">
          More than 3000 people read the book <br className="hidden md:block" /> Get your copy now!
        </h2>
        <button className="bg-black text-white px-12 py-4 rounded-md font-bold text-lg hover:bg-gray-800 transition-all shadow-xl">
          Get Now
        </button>
      </div>
    </div>
  );
};

export default BannerCTA;
