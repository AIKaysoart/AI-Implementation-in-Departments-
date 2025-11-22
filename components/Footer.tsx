import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="mb-4 font-medium text-slate-200">AI Adoption Assistant</p>
        <p className="text-sm">
          Helping businesses unlock the power of Artificial Intelligence, one department at a time.
        </p>
        <div className="mt-8 pt-8 border-t border-slate-800 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} AI Adoption Assistant. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
