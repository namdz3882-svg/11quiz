
import React from 'react';
import { Search, Shield, AlertCircle, RotateCcw, Sparkles, Trash2, ListOrdered, Bookmark, ChevronRight } from 'lucide-react';

interface HomeViewProps {
  onStartQuiz: (mode: 'ALL' | 'NEW') => void;
  onStartChapterSelect: () => void;
  onStartSearch: () => void;
  onOpenMistakes: () => void;
  onOpenFavorites: () => void;
  onResetProgress: () => void;
  mistakeCount: number;
  favoritesCount: number;
  totalQuestions: number;
  answeredCount: number;
}

const HomeView: React.FC<HomeViewProps> = ({ 
  onStartQuiz, 
  onStartChapterSelect,
  onStartSearch, 
  onOpenMistakes, 
  onOpenFavorites,
  onResetProgress,
  mistakeCount,
  favoritesCount,
  totalQuestions,
  answeredCount
}) => {
  const progressPercentage = Math.round((answeredCount / totalQuestions) * 100) || 0;

  return (
    <div className="flex flex-col items-center min-h-[90vh] px-5 py-8 max-w-md mx-auto w-full font-sans">
      
      {/* Header Section */}
      <div className="text-center space-y-4 mb-8 w-full">
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 bg-red-200 rounded-full blur-xl opacity-50"></div>
          <div className="relative bg-gradient-to-br from-red-600 to-red-800 p-4 rounded-3xl shadow-xl shadow-red-200 ring-4 ring-white">
            <Shield className="w-10 h-10 text-yellow-400 fill-current" />
          </div>
          <div className="absolute -bottom-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-900 text-[10px] font-black px-3 py-1 rounded-full shadow-md tracking-wider border border-white whitespace-nowrap">
            2025军理
          </div>
        </div>
        <div className="pt-2">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">中国军事理论知识库</h1>
          <p className="text-xs font-medium text-gray-500 mt-2 opacity-90 max-w-[260px] mx-auto leading-relaxed">
            强化国防观念，掌握军事知识。<br/>
            涵盖国防历史、法规、现代化建设及军事思想。
          </p>
        </div>
      </div>

      {/* Progress Card */}
      <div className="w-full bg-gradient-to-br from-white to-red-50 p-6 rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(220,38,38,0.15)] border border-red-100 relative overflow-hidden mb-8 group">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-red-100 to-transparent rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none opacity-60"></div>
        
        <div className="flex justify-between items-end mb-4 relative z-10">
          <div className="flex flex-col">
             <span className="text-xs font-bold text-red-400 tracking-wider uppercase mb-1">学习进度</span>
             <span className="text-3xl font-black text-gray-800 flex items-baseline">
                {progressPercentage}
                <span className="text-sm text-gray-400 ml-1 font-bold">%</span>
             </span>
          </div>
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-1 mb-1">
                <span className="text-sm font-bold text-gray-600">{answeredCount}</span>
                <span className="text-xs text-gray-400">/ {totalQuestions}</span>
             </div>
             <button 
               onClick={onResetProgress}
               className="text-[10px] text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
             >
               <Trash2 className="w-3 h-3" /> 重置
             </button>
          </div>
        </div>
        
        <div className="w-full bg-gray-100 rounded-full h-3.5 overflow-hidden shadow-inner relative z-10 ring-1 ring-gray-200/50">
          <div 
            className="bg-gradient-to-r from-red-500 to-red-600 h-full rounded-full transition-all duration-1000 ease-out relative shadow-[0_0_10px_rgba(220,38,38,0.4)]" 
            style={{ width: `${progressPercentage}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full animate-[shimmer_2s_infinite]"></div>
          </div>
        </div>
      </div>

      {/* Main Actions Grid */}
      <div className="w-full space-y-6">
        
        {/* Primary Tasks */}
        <div>
           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 pl-1 flex items-center gap-2">
             <span className="w-1 h-4 bg-red-500 rounded-full"></span>
             开始刷题
           </h3>
           
           <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onStartQuiz('NEW')}
              className="relative overflow-hidden bg-gradient-to-br from-red-600 to-red-700 text-white p-5 rounded-3xl shadow-lg shadow-red-200 transition-all transform hover:scale-[1.02] active:scale-95 flex flex-col justify-between h-32 border-t border-red-400 group"
            >
              <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-30 transition-opacity transform group-hover:rotate-12">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
              <div className="bg-white/20 w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                 <Sparkles className="w-6 h-6 text-yellow-300 fill-yellow-300" />
              </div>
              <div>
                <span className="block text-lg font-bold">攻克新题</span>
                <span className="text-[11px] text-red-100 opacity-90 font-medium">推送未学内容</span>
              </div>
            </button>

            <button
              onClick={onStartChapterSelect}
              className="relative overflow-hidden bg-gradient-to-br from-amber-400 to-orange-500 text-white p-5 rounded-3xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95 flex flex-col justify-between h-32 border-t border-orange-300 group"
            >
              <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-30 transition-opacity transform group-hover:rotate-12">
                <ListOrdered className="w-16 h-16 text-white" />
              </div>
              <div className="bg-white/20 w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                 <ListOrdered className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="block text-lg font-bold">章节练习</span>
                <span className="text-[11px] text-orange-100 opacity-90 font-medium">按教材顺序复习</span>
              </div>
            </button>
          </div>

          <button
              onClick={() => onStartQuiz('ALL')}
              className="w-full mt-4 bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-900 p-4 rounded-3xl shadow-sm border border-indigo-100 transition-all transform active:scale-[0.98] flex items-center justify-between group hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="bg-white p-2.5 rounded-2xl shadow-sm text-indigo-600 group-hover:scale-110 transition-transform">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block font-bold">全库随机复习</span>
                  <span className="text-xs text-indigo-600/70 font-medium">巩固记忆，查漏补缺</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-indigo-300 group-hover:text-indigo-500 transition-colors" />
          </button>
        </div>

        {/* Tools Grid */}
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 pl-1 flex items-center gap-2">
             <span className="w-1 h-4 bg-yellow-500 rounded-full"></span>
             常用工具
           </h3>
           
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={onOpenMistakes}
              className="bg-rose-50 hover:bg-rose-100 text-rose-900 p-3 py-4 rounded-3xl shadow-sm border border-rose-100 transition-all active:scale-95 flex flex-col items-center justify-center gap-2 relative group"
            >
              <div className="p-3 bg-white rounded-2xl text-rose-500 group-hover:scale-110 transition-transform shadow-sm ring-1 ring-rose-100">
                <AlertCircle className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold mt-1">错题本</span>
              {mistakeCount > 0 && (
                <span className="absolute top-2 right-2 bg-rose-500 text-white text-[10px] h-5 min-w-[1.25rem] px-1 flex items-center justify-center rounded-full font-bold shadow-md ring-2 ring-white">
                  {mistakeCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenFavorites}
              className="bg-amber-50 hover:bg-amber-100 text-amber-900 p-3 py-4 rounded-3xl shadow-sm border border-amber-100 transition-all active:scale-95 flex flex-col items-center justify-center gap-2 relative group"
            >
              <div className="p-3 bg-white rounded-2xl text-amber-500 group-hover:scale-110 transition-transform shadow-sm ring-1 ring-amber-100">
                <Bookmark className="w-6 h-6 fill-current" />
              </div>
              <span className="text-xs font-bold mt-1">我的收藏</span>
              {favoritesCount > 0 && (
                <span className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] h-5 min-w-[1.25rem] px-1 flex items-center justify-center rounded-full font-bold shadow-md ring-2 ring-white">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={onStartSearch}
              className="bg-sky-50 hover:bg-sky-100 text-sky-900 p-3 py-4 rounded-3xl shadow-sm border border-sky-100 transition-all active:scale-95 flex flex-col items-center justify-center gap-2 group"
            >
              <div className="p-3 bg-white rounded-2xl text-sky-500 group-hover:scale-110 transition-transform shadow-sm ring-1 ring-sky-100">
                <Search className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold mt-1">搜索</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-10 pb-4 text-center opacity-40">
        <p className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">富国强军 · 众志成城</p>
      </div>
    </div>
  );
};

export default HomeView;
