
import React from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { AnalysisResult } from '../types';

const AnalysisView: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result as AnalysisResult;

  if (!result) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">No Analysis Found</h2>
        <button onClick={() => navigate('/dashboard')} className="text-indigo-400 hover:underline">Return to Dashboard</button>
      </div>
    );
  }

  const overallScore = Math.round(
    Object.values(result.scores).reduce((a, b) => a + b, 0) / Object.keys(result.scores).length
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-700">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-4 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-black tracking-tight">Debrief Complete.</h1>
          <p className="text-gray-400">Analysis generated on {new Date().toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <div className="inline-flex flex-col items-center glass p-6 rounded-3xl border-indigo-500/30">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Overall</span>
            <span className="text-5xl font-black text-white">{overallScore}</span>
            <span className="text-xs font-bold text-gray-600">/ 100</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {Object.entries(result.scores).map(([key, score]) => (
          <div key={key} className="glass p-5 rounded-2xl">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black text-gray-500 tracking-wider uppercase">{key.replace(/_/g, ' ')}</span>
              <span className={`text-lg font-black ${score >= 8 ? 'text-green-500' : score >= 5 ? 'text-amber-500' : 'text-red-500'}`}>
                {score}/10
              </span>
            </div>
            <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${score >= 8 ? 'bg-green-500' : score >= 5 ? 'bg-amber-500' : 'bg-red-500'}`}
                style={{ width: `${score * 10}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          Critical Fixes
        </h2>

        {result.feedback.map((item, idx) => (
          <div key={idx} className="glass border-l-4 border-l-amber-500 p-8 rounded-3xl transition-all hover:scale-[1.01]">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full uppercase mb-2 inline-block tracking-widest">
                  Issue: {item.category.replace(/_/g, ' ')}
                </span>
                <h3 className="text-2xl font-bold">{item.reason}</h3>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-amber-500">{item.score}/10</span>
                <span className="text-[10px] text-gray-600 font-bold tracking-tighter uppercase">Rating</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  Viewer Psychology
                </h4>
                <p className="text-gray-300 leading-relaxed italic border-l-2 border-gray-800 pl-4">
                  "{item.viewer_psychology}"
                </p>
              </div>
              <div>
                <h4 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  Actionable Fix
                </h4>
                <p className="text-white font-medium mb-4">
                  {item.actionable_fix}
                </p>
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Example / Script Fix</p>
                  <p className="text-sm text-gray-300">
                    {item.example}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="mt-12 p-8 glass bg-indigo-900/10 border-indigo-500/20 rounded-3xl">
          <h2 className="text-xl font-bold mb-4">The Brutal Summary</h2>
          <p className="text-gray-300 leading-relaxed text-lg italic">
            "{result.summary}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
