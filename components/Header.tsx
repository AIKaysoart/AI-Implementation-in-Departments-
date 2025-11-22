import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-4 text-center border-b border-slate-200 bg-white sticky top-0 z-10 shadow-sm">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            AI Adoption Assistant
          </h1>
        </div>
        <p className="text-slate-500 text-sm md:text-base max-w-lg">
          Generate a customized AI implementation framework for your specific business department in seconds.
        </p>
      </div>
    </header>
  );
};

export default Header;
