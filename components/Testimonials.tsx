
import React from 'react';
import { Star } from 'lucide-react';

const TestimonialCard = ({ name, role, photo, text }: { name: string; role: string; photo: string; text: string }) => (
  <div className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all rounded-lg">
    <div className="flex items-center gap-4 mb-6">
      <img src={photo} alt={name} className="w-16 h-16 rounded-full object-cover border-2 border-accent" />
      <div>
        <h4 className="font-bold text-lg">{name}</h4>
        <p className="text-sm text-gray-500 font-medium">{role}</p>
      </div>
    </div>
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} fill="#FFD200" color="#FFD200" />
      ))}
    </div>
    <p className="text-gray-600 italic leading-relaxed">
      "{text}"
    </p>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold mb-16 text-center">
        Reader <span className="text-accent underline-accent">Word for Us</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <TestimonialCard 
          name="John Doe"
          role="Founder @ TechCity"
          photo="https://picsum.photos/seed/p1/200/200"
          text="An essential read for anyone interested in the future of urban design. The insights on community-driven development are revolutionary. It changed my whole perspective."
        />
        <TestimonialCard 
          name="Sarah Smith"
          role="Urban Planner @ Municipal"
          photo="https://picsum.photos/seed/p2/200/200"
          text="Finally, a book that bridges the gap between digital policy and actual physical streetscapes. Practical, visionary, and extremely timely."
        />
      </div>
    </div>
  );
};

export default Testimonials;
