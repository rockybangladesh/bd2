
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBook from './components/AboutBook';
import Highlights from './components/Highlights';
import Chapters from './components/Chapters';
import BannerCTA from './components/BannerCTA';
import Testimonials from './components/Testimonials';
import WhyDownload from './components/WhyDownload';
import Pricing from './components/Pricing';
import Author from './components/Author';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about-book" className="py-20">
          <AboutBook />
        </section>

        <section id="highlights" className="py-20 bg-gray-50">
          <Highlights />
        </section>

        <section id="chapters" className="py-20">
          <Chapters />
        </section>

        <BannerCTA />

        <section id="review" className="py-20">
          <Testimonials />
        </section>

        <WhyDownload />

        <section id="pricing" className="py-20 bg-white">
          <Pricing />
        </section>

        <section id="author" className="py-20 bg-gray-50">
          <Author />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
