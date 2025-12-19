
import React from 'react';
import { Phone, Mail, MapPin, Globe, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-white pt-20 pb-10" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col items-center text-center">
            <div className="bg-accent/10 p-4 rounded-full mb-6">
              <Phone size={32} className="text-accent" />
            </div>
            <h4 className="font-bold text-lg mb-2 uppercase tracking-widest">Call Us</h4>
            <p className="text-gray-400">(080) 123 456 7890</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="bg-accent/10 p-4 rounded-full mb-6">
              <Mail size={32} className="text-accent" />
            </div>
            <h4 className="font-bold text-lg mb-2 uppercase tracking-widest">Email</h4>
            <p className="text-gray-400">care@domain.com</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="bg-accent/10 p-4 rounded-full mb-6">
              <MapPin size={32} className="text-accent" />
            </div>
            <h4 className="font-bold text-lg mb-2 uppercase tracking-widest">Address</h4>
            <p className="text-gray-400">72, Wall Street, NY 20110</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="bg-accent/10 p-4 rounded-full mb-6">
              <Globe size={32} className="text-accent" />
            </div>
            <h4 className="font-bold text-lg mb-2 uppercase tracking-widest">Website</h4>
            <p className="text-gray-400">www.domain.com</p>
          </div>
        </div>
        
        <hr className="border-zinc-800 mb-12" />
        
        {/* Bottom Area */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-sm">
            © Copyright Pustak 2024. All Rights Reserved.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Youtube size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
