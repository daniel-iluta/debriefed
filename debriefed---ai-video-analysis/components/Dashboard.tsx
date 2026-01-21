
import React, { useState, useRef } from 'react';
import { Profile, UserPlan } from '../types';
import { useNavigate } from 'react-router-dom';
import { performAnalysis } from '../services/geminiService';

interface DashboardProps {
  profile: Profile;
}

const Dashboard: React.FC<DashboardProps> = ({ profile }) => {
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Security Check: File type and size
    if (!file.type.startsWith('video/')) {
      setError('Please upload a valid video file.');
      return;
    }
    
    const MAX_SIZE = profile.plan === UserPlan.PAID ? 500 * 1024 * 1024 : 50 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError(`File size too large. ${profile.plan === UserPlan.FREE ? 'Upgrade to Pro' : ''} for larger uploads.`);
      return;
    }

    // Plan Limit Check
    if (profile.plan === UserPlan.FREE && profile.analysis_count >= 2) {
      setError('Free plan limit reached (2 analyses). Please upgrade to continue.');
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(10);

    try {
      // 1. Simulate Supabase Storage Upload
      setUploadProgress(30);
      await new Promise(r => setTimeout(r, 1000));
      setUploadProgress(60);

      // 2. Call Edge Function / Gemini Analysis
      // In production, this would be: await supabase.functions.invoke('analyze-video', { body: { videoId } })
      const result = await performAnalysis(file, profile.plan);
      
      setUploadProgress(90);
      await new Promise(r => setTimeout(r, 500));
      setUploadProgress(100);

      // Navigate to results
      navigate(`/analysis/mock-id`, { state: { result } });
    } catch (err: any) {
      setError('Analysis failed. Please try again or check your internet connection.');
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Creator Dashboard</h1>
          <p className="text-gray-400">Welcome back. Ready for some feedback?</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-6 py-4 rounded-xl flex flex-col items-center">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Analyses Used</span>
            <span className="text-2xl font-black text-white">
              {profile.analysis_count} <span className="text-gray-600 font-normal text-sm">/ {profile.plan === UserPlan.FREE ? '2' : '∞'}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          <div 
            className={`relative glass border-2 border-dashed transition-all p-12 rounded-3xl flex flex-col items-center justify-center min-h-[400px] group
              ${isUploading ? 'border-indigo-500 bg-indigo-500/5' : 'border-gray-800 hover:border-indigo-500/50 hover:bg-gray-900/50 cursor-pointer'}
            `}
            onClick={() => !isUploading && fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="video/*" 
              onChange={handleFileUpload} 
              disabled={isUploading}
            />

            {isUploading ? (
              <div className="flex flex-col items-center w-full max-w-md">
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
                  <div 
                    className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-indigo-400">
                    {uploadProgress}%
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Analyzing Video...</h3>
                <p className="text-gray-400 text-center text-sm">
                  Our AI is currently watching your video and taking notes. This may take up to 60 seconds.
                </p>
                
                <div className="w-full h-1.5 bg-gray-800 rounded-full mt-8 overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-300" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 bg-indigo-600/10 border border-indigo-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Upload Video</h3>
                <p className="text-gray-400 mb-8 text-center max-w-sm">
                  Drag and drop or click to select your TikTok, Reel, or Short. 
                  (MP4, MOV supported)
                </p>
                <div className="flex gap-4">
                  <span className="text-xs text-gray-500 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Secure Upload
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    AI Ready
                  </span>
                </div>
              </>
            )}
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 animate-in fade-in slide-in-from-top-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </div>

        {/* Sidebar History */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl">
            <h4 className="text-lg font-bold mb-4">Recent Analyses</h4>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-800/50 cursor-pointer transition-colors group">
                  <div className="w-16 h-12 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={`https://picsum.photos/seed/${i}/100/100`} alt="Video Thumbnail" className="w-full h-full object-cover opacity-60" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold text-gray-200 truncate">Video_{i * 123}.mp4</p>
                    <p className="text-xs text-gray-500">2 days ago • Score: {85 - i * 5}/100</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
              <p className="text-center text-xs text-gray-500 py-2">No more records found.</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-3xl shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <h4 className="text-lg font-bold text-white mb-2">Want deeper insights?</h4>
            <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
              Upgrade to Debriefed Pro for advanced timestamped fixes and script rewrites.
            </p>
            <button 
              onClick={() => navigate('/pricing')}
              className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
            >
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
