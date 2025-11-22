import React, { useState } from 'react';
import { Search, ArrowRight, Briefcase, User, Loader2 } from 'lucide-react';

interface InputSectionProps {
  onGenerate: (input: string) => void;
  isLoading: boolean;
}

const SUGGESTIONS = [
  "Marketing Director",
  "HR Manager",
  "Sales Team Lead",
  "Finance Officer",
  "Operations Supervisor",
  "CEO"
];

const InputSection: React.FC<InputSectionProps> = ({ onGenerate, isLoading }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onGenerate(inputValue);
    }
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-6 py-12">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <h2 className="text-xl font-semibold text-slate-800 mb-6 text-center">
          What is your role or department?
        </h2>

        <form onSubmit={handleSubmit} className="relative flex items-center">
          <div className="absolute left-4 text-slate-400">
            <Briefcase className="w-6 h-6" />
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            placeholder="e.g., 'Logistics Manager' or 'Customer Support'"
            className="w-full pl-12 pr-36 py-4 text-lg bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-400 text-slate-800"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-medium rounded-lg px-6 flex items-center gap-2 transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="hidden sm:inline">Thinking...</span>
              </>
            ) : (
              <>
                <span>Generate</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3 text-center">
            Popular Roles
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInputValue(suggestion)}
                disabled={isLoading}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm rounded-full transition-colors cursor-pointer border border-slate-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InputSection;
