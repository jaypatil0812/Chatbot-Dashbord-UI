import React, { useState, useMemo } from 'react';
import { Sparkles, Loader2, X, MessageSquare } from 'lucide-react';
import AttentionChart from './AttentionChart';
import RecentFeed from './RecentFeed';
import StatCard from './StatCard';
import TopicBubbles from './TopicBubbles';
import { DAILY_STATS, MOCK_POSTS, TOPICS } from '../../constants/dashboard-data';
import { analyzePerformance } from '../../services/dashboard-ai';

interface DeepDiveDashboardProps {
  isDarkMode: boolean;
}

const DeepDiveDashboard: React.FC<DeepDiveDashboardProps> = ({ isDarkMode }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsights, setAiInsights] = useState<string | null>(null);
  const [showInsightsModal, setShowInsightsModal] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const handleGenerateInsights = async () => {
    setIsAnalyzing(true);
    setShowInsightsModal(true);
    setAiInsights(null);
    const result = await analyzePerformance(MOCK_POSTS, DAILY_STATS);
    setAiInsights(result);
    setIsAnalyzing(false);
  };

  const filteredPosts = useMemo(() => {
    if (!selectedTopic) return MOCK_POSTS;
    return MOCK_POSTS.filter(post => post.topic.toLowerCase() === selectedTopic.toLowerCase());
  }, [selectedTopic]);

  const handleTopicSelect = (topicName: string) => {
    setSelectedTopic(prev => prev === topicName ? null : topicName);
  };

  return (
    <div className="flex flex-col min-h-screen md:min-h-0 md:h-full md:overflow-hidden gap-4 relative pb-20 md:pb-0">
      {/* Toolbar */}
      <div className="flex justify-between items-center bg-[#101010] p-3 rounded-xl border border-white/10 shadow-sm flex-none">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-gray-700 dark:text-white uppercase tracking-widest">Dashboard</h2>
        </div>
        <button
          onClick={handleGenerateInsights}
          disabled={isAnalyzing}
          className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-4 py-1.5 rounded-full text-xs font-bold shadow-md transition-all hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
          <span>{isAnalyzing ? "Processing..." : "Generate Analysis"}</span>
        </button>
      </div>

      <div className="flex-1 w-full flex flex-col gap-6 md:gap-4 min-h-0">

        {/* Top Row */}
        <div className="flex flex-col gap-6 md:grid md:grid-cols-1 lg:grid-cols-4 md:gap-4 md:h-[45%] md:min-h-0 md:shrink-0">
          <div className="w-full h-[300px] md:h-full lg:col-span-3 bg-[#101010] rounded-[20px] border border-white/10 shadow-sm p-1 flex flex-col overflow-hidden">
            <AttentionChart data={DAILY_STATS} isDarkMode={isDarkMode} />
          </div>

          <div className="flex flex-col gap-6 md:grid md:grid-cols-2 lg:flex lg:flex-col lg:col-span-1 md:gap-4 md:h-full">
            {/* Posts Output Card */}
            <div className="bg-[#101010] p-6 rounded-[20px] border border-white/10 shadow-sm flex flex-col justify-between h-auto md:h-full min-h-[160px] relative overflow-hidden group hover:border-white transition-all duration-300">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <h3 className="text-[#8e8e93] font-semibold text-[10px] uppercase tracking-widest mb-2">POSTS OUTPUT</h3>
                  <span className="text-5xl font-semibold text-gray-200 tracking-tighter leading-none">10</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#0a0a0a] px-3 py-1.5 rounded-full border border-white/10">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-gray-200">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  </svg>
                  <span className="text-xs font-bold text-gray-200">+12%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-6 pt-4 border-t border-white/10">
                <div>
                  <div className="text-[#8e8e93] text-[10px] font-semibold uppercase tracking-wider mb-1.5">AVG / WEEK</div>
                  <div className="text-xl font-bold text-gray-200">4.2</div>
                </div>
                <div>
                  <div className="text-[#8e8e93] text-[10px] font-semibold uppercase tracking-wider mb-1.5">EFFICIENCY</div>
                  <div className="text-xl font-bold text-gray-200">HIGH</div>
                </div>
              </div>
            </div>

            {/* Engagements Card */}
            <div className="bg-[#101010] p-6 rounded-[20px] border border-white/10 shadow-sm flex flex-col justify-between h-auto md:h-full min-h-[160px] relative overflow-hidden group hover:border-white transition-all duration-300">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <h3 className="text-[#8e8e93] font-semibold text-[10px] uppercase tracking-widest mb-2">ENGAGEMENTS</h3>
                  <span className="text-5xl font-semibold text-gray-200 tracking-tighter leading-none">19.9k</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#0a0a0a] px-3 py-1.5 rounded-full border border-white/10">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-gray-200">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  </svg>
                  <span className="text-xs font-bold text-gray-200">+8.4%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-6 pt-4 border-t border-white/10">
                <div>
                  <div className="text-[#8e8e93] text-[10px] font-semibold uppercase tracking-wider mb-1.5">LIKES</div>
                  <div className="text-xl font-bold text-gray-200">18,420</div>
                </div>
                <div>
                  <div className="text-[#8e8e93] text-[10px] font-semibold uppercase tracking-wider mb-1.5">COMMS</div>
                  <div className="text-xl font-bold text-gray-200">1,447</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col gap-6 md:grid md:grid-cols-1 lg:grid-cols-3 md:gap-4 md:flex-1 md:min-h-0">
          <div className="w-full h-auto md:h-full md:min-h-0 lg:col-span-2">
            <RecentFeed items={filteredPosts} title={selectedTopic ? `Your Posts: ${selectedTopic}` : "Your Posts"} />
          </div>

          <div className="hidden md:block w-full h-auto md:h-full md:min-h-0 lg:col-span-1">
            <TopicBubbles topics={TOPICS} onTopicSelect={handleTopicSelect} activeTopic={selectedTopic} />
          </div>
        </div>
      </div>

      {/* AI Insights Modal */}
      {showInsightsModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200 rounded-[20px]">
          <div className="bg-[#101010] rounded-[20px] shadow-2xl w-full max-w-2xl max-h-[90%] flex flex-col animate-in zoom-in-95 duration-200 border border-white/10">
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-2 text-black dark:text-gray-200">
                <Sparkles size={20} />
                <h3 className="font-semibold text-lg">AI Analysis</h3>
              </div>
              <button
                onClick={() => setShowInsightsModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-[#1a1a1a] text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400 dark:text-[#8e8e93]">
                  <Loader2 size={40} className="animate-spin mb-4 text-black dark:text-gray-200" />
                  <p className="text-sm font-bold uppercase tracking-widest">Running Intelligence Audit...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex flex-col items-start gap-3">
                    <div className="bg-gray-100 dark:bg-[#121212] p-4 rounded-[20px] rounded-tl-none border border-white/10 max-w-[90%]">
                      <div className="text-gray-800 dark:text-white text-sm font-medium leading-relaxed prose prose-invert prose-sm">
                        {aiInsights?.split('\n').map((line, i) => (
                          <p key={i} className={line.startsWith('-') || line.startsWith('*') ? 'ml-4' : 'mb-2 last:mb-0'}>
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!isAnalyzing && (
              <div className="p-4 bg-gray-50 dark:bg-[#050505] rounded-b-2xl border-t border-white/10 flex justify-end gap-3">
                <button
                  onClick={() => setShowInsightsModal(false)}
                  className="px-6 py-2 border border-white/10 text-gray-500 dark:text-[#8e8e93] rounded-lg text-xs font-semibold uppercase tracking-widest transition-all hover:bg-gray-100 dark:hover:bg-white/5 active:scale-95"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => setShowInsightsModal(false)}
                  className="flex items-center gap-2 px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-xs font-semibold uppercase tracking-widest transition-transform active:scale-95 shadow-lg shadow-black/10"
                >
                  <MessageSquare size={14} />
                  Continue in chat
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeepDiveDashboard;
