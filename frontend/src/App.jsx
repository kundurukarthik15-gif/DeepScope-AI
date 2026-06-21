import React, { useState, useEffect } from 'react';
import { 
  Compass, Bookmark, Users, History, FileText, ChevronLeft, ChevronRight,
  ShieldCheck, Share2, Plus, Sparkles, LogOut, Info, Settings, Moon, Sun, AlertCircle
} from 'lucide-react';
import SearchHero from './components/SearchHero';
import ResearchProgress from './components/ResearchProgress';
import EmptyState from './components/EmptyState';
import AnswerCard from './components/AnswerCard';
import StatsGrid from './components/StatsGrid';
import SourcePanel from './components/SourcePanel';
import ImageGallery from './components/ImageGallery';
import Timeline from './components/Timeline';
import FollowupQuestions from './components/FollowupQuestions';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('quick');
  const [isSearching, setIsSearching] = useState(false);
  const [stages, setStages] = useState({});
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Local storage lists
  const [savedReports, setSavedReports] = useState([]);
  const [history, setHistory] = useState([]);

  // Load history and saved reports
  useEffect(() => {
    const saved = localStorage.getItem('deepscope_saved_reports');
    const hist = localStorage.getItem('deepscope_history');
    if (saved) setSavedReports(JSON.parse(saved));
    if (hist) setHistory(JSON.parse(hist));
  }, []);

  const handleSearch = async (searchQuery, searchMode = 'quick') => {
    if (!searchQuery.trim()) return;

    setQuery(searchQuery);
    setMode(searchMode);
    setIsSearching(true);
    setReport(null);
    setError(null);
    
    // Initialize pipeline stages
    const initialStages = {
      strategy: { status: 'pending' },
      sources: { status: 'pending' },
      scrape: { status: 'pending' },
      extract: { status: 'pending' },
      validate: { status: 'pending' },
      images: { status: 'pending' },
      generate: { status: 'pending' }
    };
    setStages(initialStages);

    // Add query to history list
    const updatedHistory = [
      { query: searchQuery, date: new Date().toLocaleTimeString(), mode: searchMode },
      ...history.filter(h => h.query !== searchQuery)
    ].slice(0, 10);
    setHistory(updatedHistory);
    localStorage.setItem('deepscope_history', JSON.stringify(updatedHistory));

    // Event Source connection for Server-Sent Events (SSE) progress streaming
    let eventSource;
    try {
      const streamUrl = `/api/research/stream?query=${encodeURIComponent(searchQuery)}&mode=${searchMode}`;
      console.log(`[Frontend] Connecting to stream: ${streamUrl}`);
      eventSource = new EventSource(streamUrl);

      eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        console.log('[Stream Update]', data);

        if (data.type === 'progress') {
          setStages(prev => ({
            ...prev,
            [data.stage]: {
              status: data.status,
              message: data.message,
              count: data.count,
              urls: data.urls,
              confidence: data.confidence
            }
          }));
        } else if (data.type === 'complete') {
          setReport(data.report);
          setIsSearching(false);
          eventSource.close();
        } else if (data.type === 'error') {
          setError(data.message);
          setIsSearching(false);
          eventSource.close();
        }
      };

      eventSource.onerror = (err) => {
        console.warn('[SSE Stream] Connection error, falling back to POST REST endpoint:', err);
        eventSource.close();
        // Fall back to standard POST
        executeRestFallback(searchQuery, searchMode);
      };

    } catch (e) {
      console.warn('[SSE Stream] Failed to initialize, falling back to POST REST endpoint:', e);
      executeRestFallback(searchQuery, searchMode);
    }
  };

  // REST Fallback in case SSE fails or is blocked
  const executeRestFallback = async (searchQuery, searchMode) => {
    // Client-side simulated progress ticker to keep UI moving nicely
    const stagesList = ['strategy', 'sources', 'scrape', 'extract', 'validate', 'images', 'generate'];
    let currentIdx = 0;
    
    const progressInterval = setInterval(() => {
      if (currentIdx < stagesList.length) {
        const stage = stagesList[currentIdx];
        setStages(prev => ({
          ...prev,
          [stage]: { status: 'processing', message: 'Synthesizing local intelligence layer...' }
        }));
        // complete previous
        if (currentIdx > 0) {
          const prevStage = stagesList[currentIdx - 1];
          setStages(prev => ({
            ...prev,
            [prevStage]: { status: 'completed' }
          }));
        }
        currentIdx++;
      } else {
        clearInterval(progressInterval);
      }
    }, 1500);

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery, mode: searchMode })
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        throw new Error(`Fallback fetch failed: ${response.statusText}`);
      }

      const reportData = await response.json();
      
      // Set all stages completed
      const finalStages = {};
      stagesList.forEach(s => { finalStages[s] = { status: 'completed' }; });
      setStages(finalStages);
      
      setReport(reportData);
      setIsSearching(false);
    } catch (err) {
      clearInterval(progressInterval);
      setError(err.message);
      setIsSearching(false);
    }
  };

  const handleSaveReport = (savedReport) => {
    const updated = [
      { ...savedReport, id: Date.now(), savedDate: new Date().toLocaleDateString() },
      ...savedReports
    ];
    setSavedReports(updated);
    localStorage.setItem('deepscope_saved_reports', JSON.stringify(updated));
  };

  const handleDeleteSavedReport = (id) => {
    const updated = savedReports.filter(r => r.id !== id);
    setSavedReports(updated);
    localStorage.setItem('deepscope_saved_reports', JSON.stringify(updated));
  };

  const handleSelectExample = (exQuery) => {
    setActiveTab('dashboard');
    handleSearch(exQuery, 'quick');
  };

  const handleReset = () => {
    setReport(null);
    setQuery('');
    setError(null);
  };

  return (
    <div className="flex min-h-screen bg-darkBg-950 text-slate-100 overflow-x-hidden font-sans">
      {/* Sidebar Panel */}
      <aside 
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-darkBg-950/80 backdrop-blur-xl border-r border-white/5 flex flex-col justify-between transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-0 -ml-64'
        }`}
      >
        <div className="space-y-6 p-5">
          {/* Logo and Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accentViolet to-accentCyan flex items-center justify-center shadow-lg shadow-cyan-500/10">
                🔭
              </div>
              <div>
                <span className="font-extrabold text-slate-200 tracking-tight text-base block">DeepScope AI</span>
                <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Context Studio</span>
              </div>
            </div>
          </div>

          {/* New Search CTA */}
          <button
            onClick={() => { setActiveTab('dashboard'); handleReset(); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-xs font-bold transition-all text-slate-200 hover:text-white"
          >
            <Plus size={14} /> New Research Studio
          </button>

          {/* Navigation Items */}
          <nav className="space-y-1">
            <button
              onClick={() => { setActiveTab('dashboard'); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'dashboard' ? 'bg-white/5 text-accentCyan' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
              }`}
            >
              <Compass size={16} /> Research Dashboard
            </button>

            <button
              onClick={() => { setActiveTab('saved'); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'saved' ? 'bg-white/5 text-accentCyan' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
              }`}
            >
              <Bookmark size={16} /> Saved Reports ({savedReports.length})
            </button>

            <button
              onClick={() => { setActiveTab('team'); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'team' ? 'bg-white/5 text-accentCyan' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
              }`}
            >
              <Users size={16} /> Team Collaboration
            </button>

            <button
              onClick={() => { setActiveTab('history'); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'history' ? 'bg-white/5 text-accentCyan' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
              }`}
            >
              <History size={16} /> Search History ({history.length})
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-5 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.01] border border-white/5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
            <div className="text-[10px] text-slate-400 font-mono flex-1">
              Context API: <span className="text-emerald-400 font-bold">Connected</span>
            </div>
          </div>
          <div className="text-[10px] text-slate-600 font-mono text-center">
            DeepScope v1.0.0 (Windows)
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className={`flex-1 transition-all duration-300 min-h-screen flex flex-col justify-between ${sidebarOpen ? 'pl-64' : 'pl-0'}`}>
        {/* Global Navigation Header */}
        <header className="sticky top-0 z-30 glass-panel border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
            >
              {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
            <div className="text-xs text-slate-400 font-medium">
              Research Agent Active Mode: <span className="font-extrabold uppercase text-slate-200 font-mono">{mode}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-white/5 bg-white/[0.01] text-[10px] font-mono text-slate-400">
              <ShieldCheck size={12} className="text-accentCyan" /> SSL & Data Privacy Active
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accentViolet/50 to-accentCyan/50 border border-white/20 flex items-center justify-center text-xs font-bold text-white cursor-pointer shadow-md">
              KS
            </div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 p-6 md:p-10 space-y-10 max-w-5xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <>
              {/* Hero Search Box */}
              {!isSearching && !report && (
                <div className="py-8 space-y-10">
                  <SearchHero onSearch={handleSearch} isSearching={isSearching} prefilledQuery={query} />
                  <EmptyState onSelectExample={handleSelectExample} />
                </div>
              )}

              {/* Live Progress Stage Pane */}
              {isSearching && (
                <div className="py-12">
                  <ResearchProgress stages={stages} error={error} />
                </div>
              )}

              {/* Research Report Outputs Panel */}
              {report && !isSearching && (
                <div className="space-y-10 animate-fade-in">
                  <div className="flex justify-between items-center">
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-xs font-bold text-slate-300 hover:text-white transition-all"
                    >
                      <ChevronLeft size={14} /> Back to Search
                    </button>
                    <div className="text-xs font-mono text-slate-500">
                      Report generated: {new Date().toLocaleDateString()}
                    </div>
                  </div>

                  {/* Executive Findings summary */}
                  <AnswerCard report={report} onSave={handleSaveReport} />

                  {/* Stats grids and graph curves */}
                  <StatsGrid stats={report.key_stats} />

                  {/* Crawled image items */}
                  {report.images && report.images.length > 0 && (
                    <ImageGallery images={report.images} />
                  )}

                  {/* Timeline representation */}
                  {report.timeline && report.timeline.length > 0 && (
                    <Timeline timeline={report.timeline} />
                  )}

                  {/* Citation listings */}
                  <SourcePanel sources={report.sources} />

                  {/* Related follow-up questions */}
                  <FollowupQuestions questions={report.followups} onSelectQuestion={(q) => handleSearch(q, mode)} />
                </div>
              )}
            </>
          )}

          {activeTab === 'saved' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
                  <Bookmark size={20} className="text-accentViolet" /> Saved Research Reports
                </h2>
                <p className="text-xs text-slate-400 mt-1">Review your historical saved research summaries</p>
              </div>

              {savedReports.length === 0 ? (
                <div className="glass-panel p-10 rounded-2xl text-center border border-white/5 space-y-3">
                  <div className="text-3xl">🗂️</div>
                  <h3 className="text-sm font-bold text-slate-300">No Saved Reports Yet</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    When you run a search report, click the "Save Research" button in the findings panel to store it here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedReports.map((saved, idx) => (
                    <div
                      key={idx}
                      className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-accentViolet/30 group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-mono bg-accentViolet/10 text-accentViolet px-2.5 py-0.5 rounded border border-accentViolet/20">
                            Saved {saved.savedDate}
                          </span>
                          <span className="font-bold text-accentCyan">{Math.round(saved.confidence * 100)}% Match</span>
                        </div>
                        <h3 className="font-bold text-slate-200 group-hover:text-accentViolet transition-colors line-clamp-2">
                          {saved.query}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                          {saved.answer}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-4 mt-4">
                        <button
                          onClick={() => {
                            setReport(saved);
                            setQuery(saved.query);
                            setActiveTab('dashboard');
                          }}
                          className="flex items-center gap-1 text-[11px] font-bold text-accentCyan hover:underline"
                        >
                          Open Report →
                        </button>
                        <button
                          onClick={() => handleDeleteSavedReport(saved.id)}
                          className="text-[11px] font-semibold text-red-500 hover:text-red-400"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
                  <Users size={20} className="text-accentBlue" /> Team Collaboration Hub
                </h2>
                <p className="text-xs text-slate-400 mt-1">Share workspace insights and research tasks with your organization</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="font-bold text-sm text-slate-200">Active Workspace Activity</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 text-xs bg-white/[0.01] p-3 rounded-xl border border-white/5">
                        <div className="w-7 h-7 rounded-full bg-accentViolet/20 text-accentViolet flex items-center justify-center font-bold">JD</div>
                        <div className="space-y-0.5 flex-1">
                          <p className="text-slate-300 font-semibold">Jane Doe shared a research link</p>
                          <p className="text-slate-500 font-mono text-[10px]">Topic: Market share of OpenAI vs Anthropic</p>
                          <span className="text-[10px] text-slate-600 block mt-1">20 minutes ago</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 text-xs bg-white/[0.01] p-3 rounded-xl border border-white/5">
                        <div className="w-7 h-7 rounded-full bg-accentCyan/20 text-accentCyan flex items-center justify-center font-bold">AM</div>
                        <div className="space-y-0.5 flex-1">
                          <p className="text-slate-300 font-semibold">Alex Miller verified 3 key statistics</p>
                          <p className="text-slate-500 font-mono text-[10px]">Topic: EV adoption curves in India</p>
                          <span className="text-[10px] text-slate-600 block mt-1">Yesterday</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-3">
                    <h3 className="font-bold text-xs font-mono uppercase tracking-wider text-slate-400">Invite Members</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Add team members to collaboratively evaluate scraped statistics and publish findings.
                    </p>
                    <div className="space-y-2">
                      <input
                        type="email"
                        placeholder="colleague@company.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none text-white focus:border-accentBlue"
                      />
                      <button className="w-full bg-accentBlue text-white rounded-xl py-2 text-xs font-bold hover:bg-accentBlue/80">
                        Send Studio Invite
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
                  <History size={20} className="text-accentCyan" /> Search History logs
                </h2>
                <p className="text-xs text-slate-400 mt-1">History of queries executed in this studio session</p>
              </div>

              {history.length === 0 ? (
                <div className="glass-panel p-10 rounded-2xl text-center border border-white/5 space-y-3">
                  <div className="text-3xl">⏱️</div>
                  <h3 className="text-sm font-bold text-slate-300">No History Available</h3>
                  <p className="text-xs text-slate-500">Your search queries will be cataloged here automatically.</p>
                </div>
              ) : (
                <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400 uppercase font-mono text-[10px]">
                        <th className="p-4">Query Name</th>
                        <th className="p-4">Mode</th>
                        <th className="p-4">Executed At</th>
                        <th className="p-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {history.map((h, index) => (
                        <tr key={index} className="hover:bg-white/[0.01] transition-colors">
                          <td className="p-4 font-medium text-slate-200">{h.query}</td>
                          <td className="p-4">
                            <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-mono border border-white/10">
                              {h.mode}
                            </span>
                          </td>
                          <td className="p-4 text-slate-500">{h.date}</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => {
                                handleSearch(h.query, h.mode);
                                setActiveTab('dashboard');
                              }}
                              className="text-accentCyan hover:underline font-bold"
                            >
                              Execute Again
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Global Footer */}
        <footer className="border-t border-white/5 py-6 px-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-darkBg-950/40 text-[10px] text-slate-500 font-mono mt-10">
          <div>
            © 2026 Context Research Studio — DeepScope AI
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Security Protocol</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Operation</span>
            <span className="hover:text-slate-300 cursor-pointer font-bold text-accentCyan flex items-center gap-1">
              <ShieldCheck size={10} /> Fully Encrypted Studio
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
