import React, { useState, useRef } from 'react';
import { Upload, FileText, Wand2, FileCode2, Loader2, Link as LinkIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function QuizGenerator() {
  const [activeTab, setActiveTab] = useState('upload'); // upload, paste
  const [isGenerating, setIsGenerating] = useState(false);
  const [fileName, setFileName] = useState('');
  const [textContent, setTextContent] = useState('');
  const [numQuestions, setNumQuestions] = useState("10");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  const handleGenerate = () => {
    if (activeTab === 'upload' && !fileName) return alert("Please select a file to upload first!");
    if (activeTab === 'paste' && !textContent.trim()) return alert("Please paste text content first!");
    
    setIsGenerating(true);
    // Simulate AI parsing delay
    setTimeout(() => {
      setIsGenerating(false);
      navigate('/test', { state: { 
        customTitle: activeTab === 'upload' ? `${fileName} Quiz` : 'Custom AI Document Quiz',
        numQuestions: parseInt(numQuestions)
      }});
    }, 2000);
  };

  const handleCreateLink = () => {
    if (activeTab === 'upload' && !fileName) return alert("Please select a file to upload first!");
    if (activeTab === 'paste' && !textContent.trim()) return alert("Please paste text content first!");
    const title = activeTab === 'upload' ? `${fileName} Quiz` : 'Custom AI Document Quiz';
    const linkStr = `${window.location.origin}/test?linkQuiz=${encodeURIComponent(title)}&q=${numQuestions}`;
    navigator.clipboard.writeText(linkStr);
    alert(`Shareable link copied to clipboard!\n${linkStr}`);
  };

  return (
    <div className="relative min-h-full w-full flex flex-col mb-4">

      {/* 🧠 Brain Icon */}
      <div className="absolute right-10 top-10 text-6xl md:text-8xl animate-bounce pointer-events-none opacity-20">
        🧠
      </div>

      {/* ✨ Sparkles */}
      <div className="absolute top-20 left-20 text-yellow-300 text-xl animate-ping pointer-events-none">✦</div>
      <div className="absolute top-40 right-1/4 text-yellow-400 text-lg animate-ping pointer-events-none" style={{ animationDelay: '0.5s' }}>✦</div>
      <div className="absolute bottom-32 left-1/4 text-yellow-300 text-xl animate-ping pointer-events-none" style={{ animationDelay: '1s' }}>✦</div>

      {/* CONTENT ON TOP */}
      <div className="relative z-10 max-w-4xl w-full mx-auto space-y-8 animate-slide-up my-auto pt-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-wide mb-4">
            AI Quiz Generator
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Generate smart quizzes instantly with AI. Upload course materials or paste notes, and let AI do the rest.
          </p>
        </div>

        {/* Glassmorphic Card */}
        <div className="card w-full p-2">
          {/* Tabs */}
          <div className="flex bg-black/20 p-1.5 rounded-2xl mb-2">
            <button 
              onClick={() => setActiveTab('upload')}
              className={`flex-1 py-3.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 ${activeTab === 'upload' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              <Upload className="w-4 h-4" /> Upload Document
            </button>
            <button 
               onClick={() => setActiveTab('paste')}
              className={`flex-1 py-3.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 ${activeTab === 'paste' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              <FileText className="w-4 h-4" /> Paste Text
            </button>
          </div>

          <div className="p-6 md:p-8 bg-black/20 rounded-2xl border border-white/5 space-y-6">
            {activeTab === 'upload' ? (
              <div 
                className="border-2 border-dashed border-white/30 rounded-2xl p-12 text-center hover:border-purple-400 hover:bg-white/5 transition-all cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileUpload}
                />
                <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(139,92,246,0.6)] group-hover:shadow-[0_0_30px_rgba(139,92,246,0.8)]">
                  <FileCode2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{fileName || "Drag & Drop your PDF/Notes"}</h3>
                <p className="text-gray-400 mb-6 font-medium">{fileName ? 'Click to change file' : 'Supports .pdf, .docx, .txt (Max 10MB)'}</p>
                <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-medium border border-white/20 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-sm">
                  {fileName ? 'Ready to Generate' : 'Browse Files'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <textarea 
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  className="w-full h-64 bg-black/30 border border-white/20 rounded-2xl p-6 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none text-white placeholder-gray-400 backdrop-blur-md shadow-inner"
                  placeholder="Paste your study notes, textbook chapters, or articles here..."
                ></textarea>
              </div>
            )}

            <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex w-full md:w-auto items-center gap-4">
                  <div className="flex-1 md:flex-none">
                    <label className="block text-xs text-gray-300 mb-1.5 uppercase tracking-wider font-bold ml-1">Questions</label>
                    <div className="relative">
                      <select 
                        value={numQuestions}
                        onChange={(e) => setNumQuestions(e.target.value)}
                        className="w-full bg-black/40 border border-white/20 text-white py-2.5 pl-4 pr-10 rounded-xl font-medium outline-none focus:ring-2 focus:ring-purple-400 appearance-none shadow-sm cursor-pointer"
                      >
                        <option value="5" className="bg-indigo-900 text-white">5 MCQ</option>
                        <option value="10" className="bg-indigo-900 text-white">10 MCQ</option>
                        <option value="20" className="bg-indigo-900 text-white">20 MCQ</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white">
                        <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 md:flex-none">
                    <label className="block text-xs text-gray-300 mb-1.5 uppercase tracking-wider font-bold ml-1">Difficulty</label>
                    <div className="relative">
                      <select className="w-full bg-black/40 border border-white/20 text-white py-2.5 pl-4 pr-10 rounded-xl font-medium outline-none focus:ring-2 focus:ring-purple-400 appearance-none shadow-sm cursor-pointer">
                        <option className="bg-indigo-900 text-white">Adaptive</option>
                        <option className="bg-indigo-900 text-white">Hard</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white">
                        <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
               </div>
               
               <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
                 <button 
                   onClick={handleCreateLink}
                   disabled={isGenerating}
                   className="flex-1 py-3.5 px-6 flex items-center justify-center gap-2 group text-white border-2 border-white/20 font-bold text-base cursor-pointer rounded-xl transition-all duration-300 hover:bg-white/10 active:scale-[0.98]"
                 >
                   <LinkIcon className="w-5 h-5" /> Create Link
                 </button>
                 <button 
                   onClick={handleGenerate}
                   disabled={isGenerating}
                   className={`flex-1 py-3.5 px-8 flex items-center justify-center gap-2 group text-white border-none font-bold text-lg cursor-pointer rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.4)] ${isGenerating ? 'bg-indigo-400 cursor-not-allowed opacity-80' : 'bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]'}`}
                 >
                   {isGenerating ? (
                     <><Loader2 className="w-5 h-5 animate-spin" /> Digesting...</>
                   ) : (
                     <><Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Generate Test</>
                   )}
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
