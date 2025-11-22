import React from 'react';
import { AdoptionFramework } from '../types';
import { 
  Lightbulb, 
  Target, 
  Layers, 
  Zap, 
  CheckCircle2, 
  UserCheck,
  ArrowRight
} from 'lucide-react';

interface ReportViewProps {
  data: AdoptionFramework;
  role: string;
}

const ReportView: React.FC<ReportViewProps> = ({ data, role }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 pb-20 space-y-12 animate-fade-in">
      
      {/* 1. Insight Summary */}
      <section className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-indigo-900 uppercase tracking-wide mb-2">
              Department Insight
            </h3>
            <h2 className="text-3xl font-bold text-slate-900 mb-4 capitalize">
              {role}
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              {data.departmentSummary}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Implementation Opportunities */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-indigo-600" />
          <h2 className="text-2xl font-bold text-slate-800">High-Impact Opportunities</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.opportunities.map((opportunity, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
              <p className="text-slate-700 font-medium">{opportunity}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Tool Categories */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-6 h-6 text-indigo-600" />
          <h2 className="text-2xl font-bold text-slate-800">Recommended Tool Categories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.toolCategories.map((tool, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm flex flex-col h-full">
              <div className="h-2 bg-indigo-500 w-full"></div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{tool.categoryName}</h3>
                <p className="text-slate-600 text-sm leading-relaxed flex-1">{tool.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quick Wins */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Zap className="w-6 h-6 text-amber-500" />
          <h2 className="text-2xl font-bold text-slate-800">7-Day Quick Wins</h2>
        </div>
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 opacity-10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
            
            <div className="space-y-6 relative z-10">
              {data.quickWins.map((win, idx) => (
                <div key={idx} className="flex gap-4">
                   <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white border border-indigo-400">
                        {idx + 1}
                      </div>
                      {idx !== data.quickWins.length - 1 && <div className="w-0.5 h-full bg-slate-700 my-2"></div>}
                   </div>
                   <div className="pb-6">
                      <h4 className="text-lg font-medium text-indigo-100">Day {idx * 2 + 1}-{idx * 2 + 2}</h4>
                      <p className="text-slate-300 mt-1">{win}</p>
                   </div>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* 5. Final CTA - Solomon Odoi */}
      <section className="bg-white border-2 border-indigo-600 rounded-2xl p-8 md:p-10 shadow-2xl text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-indigo-600 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity"></div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <UserCheck className="w-10 h-10 text-indigo-700" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Ready to Transform Your Department?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
                If you'd like hands-on guidance, implementation support, or department-wide AI training, I recommend working with <span className="font-bold text-slate-900">Solomon Odoi</span>. He specializes in helping Ghanaian businesses adopt AI the right way — fast, practical, and tailored to your workflow.
            </p>
            <a 
              href="https://wa.me/message/OLLXNTMS3GC3E1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
                Book Training with Solomon
                <ArrowRight className="w-5 h-5" />
            </a>
        </div>
      </section>

    </div>
  );
};

export default ReportView;