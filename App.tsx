import React, { useState, useRef } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import ReportView from './components/ReportView';
import Footer from './components/Footer';
import { generateAdoptionFramework } from './services/geminiService';
import { AdoptionFramework, GenerationState } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    status: 'idle',
    data: null,
    errorMessage: null
  });

  const [currentRole, setCurrentRole] = useState<string>("");
  
  // To scroll to results
  const resultRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (input: string) => {
    setState({ status: 'loading', data: null, errorMessage: null });
    setCurrentRole(input);

    try {
      const data = await generateAdoptionFramework(input);
      setState({ status: 'success', data, errorMessage: null });
      
      // Small delay to allow DOM to update then scroll
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      
    } catch (err: any) {
      setState({ 
        status: 'error', 
        data: null, 
        errorMessage: err.message || "An unexpected error occurred." 
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header />

      <main className="flex-1 w-full">
        
        {/* Hero / Input Area */}
        <div className="bg-white pb-10">
           <InputSection 
             onGenerate={handleGenerate} 
             isLoading={state.status === 'loading'} 
           />
        </div>

        {/* Error State */}
        {state.status === 'error' && (
          <div className="max-w-2xl mx-auto mt-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 animate-fade-in">
            <AlertCircle className="w-6 h-6 flex-shrink-0" />
            <p>{state.errorMessage}</p>
          </div>
        )}

        {/* Results Area */}
        <div ref={resultRef} className="pt-10 bg-slate-50 min-h-[500px]">
          {state.status === 'loading' && (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-slate-500 font-medium animate-pulse">Analyzing department workflow...</p>
            </div>
          )}

          {state.status === 'success' && state.data && (
            <ReportView data={state.data} role={currentRole} />
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default App;
