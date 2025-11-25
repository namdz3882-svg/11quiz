
import React from 'react';
import { ArrowLeft, CheckCircle, Book, ListOrdered } from 'lucide-react';
import { CHAPTER_NAMES, getQuestionChapter } from '../utils';
import { Question } from '../types';

interface ChapterSelectViewProps {
  questions: Question[];
  answeredIds: string[];
  onSelectChapter: (chapterId: string) => void;
  onExit: () => void;
}

const ChapterSelectView: React.FC<ChapterSelectViewProps> = ({
  questions,
  answeredIds,
  onSelectChapter,
  onExit
}) => {
  // Group stats
  const chapterStats = React.useMemo(() => {
    const stats: Record<string, { total: number; answered: number }> = {};
    
    // Initialize known chapters
    Object.keys(CHAPTER_NAMES).forEach(key => {
      stats[key] = { total: 0, answered: 0 };
    });

    questions.forEach(q => {
      const chapId = getQuestionChapter(q.id);
      if (!stats[chapId]) stats[chapId] = { total: 0, answered: 0 };
      
      stats[chapId].total++;
      if (answeredIds.includes(q.id)) {
        stats[chapId].answered++;
      }
    });

    return stats;
  }, [questions, answeredIds]);

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto bg-white sm:rounded-2xl sm:shadow-xl overflow-hidden sm:my-8 sm:h-[85vh] border border-orange-100">
      <div className="bg-white border-b border-gray-100 p-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 text-orange-600">
            <div className="bg-orange-50 p-1.5 rounded-lg">
               <ListOrdered className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg text-gray-800">章节练习</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {Object.entries(CHAPTER_NAMES).map(([id, name]) => {
          const stat = chapterStats[id] || { total: 0, answered: 0 };
          if (stat.total === 0) return null; // Skip empty chapters

          const progress = Math.round((stat.answered / stat.total) * 100);
          const isComplete = stat.answered > 0 && stat.answered === stat.total;

          return (
            <button
              key={id}
              onClick={() => onSelectChapter(id)}
              className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all text-left group relative overflow-hidden active:scale-[0.98]"
            >
              {isComplete && (
                <div className="absolute top-2 right-2 text-green-500 opacity-20 group-hover:opacity-100 transition-opacity">
                  <CheckCircle className="w-6 h-6" />
                </div>
              )}
              
              <div className="flex justify-between items-start mb-2 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">
                    {id === 'mobile' ? '综合' : `Ch.${id}`}
                  </span>
                  <h3 className="font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{name}</h3>
                </div>
              </div>

              <div className="space-y-1 relative z-10">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>进度</span>
                  <span>{stat.answered} / {stat.total}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      isComplete ? 'bg-green-500' : 'bg-orange-500'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ChapterSelectView;
