
import React from 'react';

const Chapters: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold mb-12">
        Chapter <span className="text-accent underline-accent">One</span>
      </h2>
      
      <div className="bg-white border-y border-gray-100 py-12 mb-12">
        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-gray-100 pb-6 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 italic">The Title of Chapter One is here</h3>
          <div className="text-gray-400 font-medium">Page 01 - 25</div>
        </div>
        
        <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
          <p className="first-letter:text-6xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-accent">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc nisl orci, fringilla et eleifend quis, varius in erat. Praesent porta lacus nec mollis varius. Duis imperdiet nunc felis mollis bibendum. Aliquam a aliquet massa. Mauris faucibus pharetra sagittis. Vivamus rutrum sem vitae sapien convallis porta. Sed iaculis ligula quis mauris eleifend, id malesuada lacus consequat. Mauris tempus odio et lacus facilisis, ac maximus enim molestie. 
          </p>
          <p>
            Curabitur luctus, ex sed aliquet suscipit, est leo dapibus nisi, ac volutpat odio urna eget tellus. Cras nec eleifend mi. Aenean sit amet fermentum risus, nec ullamcorper mauris. Fusce placerat at est ac dignissim. Praesent eget velit porta, ornare eros vel, luctus neque. Ut pretium leo sed blandit ornare. Vivamus laoreet faucibus dolor tempor porttitor. Cras quam ipsum, interdum a purus id, suscipit ultrices urna. 
          </p>
          <p>
            Nullam at felis quis lorem placerat iaculis at eget nunc. Vivamus id nibh id leo convallis consequat a ut turpis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam quis velit id urna lobortis fringilla. Proin ac augue efficitur, suscipit ligula et, varius metus. Sed vitae nisi eleifend nulla lacinia porttitor. Vivamus id ipsum in quam sagittis sollicitudin id eu nunc. In scelerisque tellus eu turpis mollis vestibulum. 
          </p>
        </div>
      </div>

      <div className="bg-gray-50 p-8 md:p-12 rounded-xl text-center">
        <h4 className="text-xl font-bold mb-6">For Free Chapter, Subscribe Our Newsletter</h4>
        <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
          <input 
            type="email" 
            placeholder="Your Email Address" 
            className="flex-grow px-6 py-4 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            required
          />
          <button className="bg-accent text-gray-900 px-10 py-4 rounded-md font-bold shadow-md hover:bg-yellow-400 transition-colors">
            Subscribe →
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chapters;
