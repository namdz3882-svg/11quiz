
import React, { useState } from 'react';
import { Question, QuestionType } from '../types';
import { ArrowLeft, Search, Filter, Star } from 'lucide-react';
import { formatQuestionLabel } from '../utils';

interface SearchViewProps {
  questions: Question[];
  onExit: () => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ questions, onExit, favoriteIds, onToggleFavorite }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<QuestionType | 'ALL'>('ALL');

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.content.toLowerCase().includes(searchTerm.toLowerCase()) || q.id.includes(searchTerm);
    const matchesType = filterType === 'ALL' || q.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex flex-col h-full w-full max-w-3xl mx-auto bg-white sm:rounded-2xl sm:shadow-xl overflow-hidden sm:my-8 sm:h-[90vh] border border-gray-100">
      <div className="bg-white/90 backdrop-blur-sm border-b border-gray-100 p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
            <input
              type="text"
              placeholder="搜索题目、编号或内容..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-50 rounded-2xl outline-none transition-all font-medium"
            />
          </div>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar pl-1">
          <button
            onClick={() => setFilterType('ALL')}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              filterType === 'ALL' ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100'
            }`}
          >
            全部 ({questions.length})
          </button>
          {Object.values(QuestionType).map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                filterType === type ? 'bg-red-600 text-white shadow-md shadow-red-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4 scroll-smooth">
        {filteredQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <div className="bg-white p-6 rounded-full shadow-sm mb-4">
               <Filter className="w-10 h-10 text-gray-300" />
            </div>
            <p className="font-medium text-gray-500">没有找到相关题目</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isFav = favoriteIds.includes(q.id);
            return (
              <div key={q.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold bg-gray-100 text-gray-500">
                      {formatQuestionLabel(q.id)}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                      q.type === QuestionType.Judge ? 'bg-purple-50 text-purple-700' :
                      q.type === QuestionType.Multi ? 'bg-orange-50 text-orange-700' :
                      q.type === QuestionType.Fill ? 'bg-yellow-50 text-yellow-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                      {q.type}
                    </span>
                  </div>
                  <button 
                    onClick={() => onToggleFavorite(q.id)}
                    className={`p-2 rounded-full transition-all ${isFav ? 'text-yellow-500 bg-yellow-50 ring-2 ring-yellow-100' : 'text-gray-200 hover:text-yellow-400 hover:bg-gray-50'}`}
                  >
                    <Star className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
                
                <div className="text-gray-900 font-bold text-lg mb-5 leading-relaxed">{q.content}</div>
                
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                  {q.type === QuestionType.Judge ? (
                    <div className="text-sm">
                      <span className="text-gray-400 mr-2 text-[10px] uppercase font-black tracking-wider">Answer</span>
                      <span className={`font-bold ${q.answer === 'Y' ? 'text-green-600' : 'text-red-600'}`}>
                        {q.answer === 'Y' ? '正确 (True)' : '错误 (False)'}
                      </span>
                    </div>
                  ) : q.type === QuestionType.Fill ? (
                    <div className="text-sm">
                      <span className="text-gray-400 mr-2 text-[10px] uppercase font-black tracking-wider">Answer</span>
                      <span className="font-bold text-gray-900 bg-white px-2 py-0.5 rounded border border-gray-200 shadow-sm">{q.answer}</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-sm grid gap-2">
                        {q.options?.map((opt, i) => {
                            const isCorrect = (Array.isArray(q.answer) ? q.answer.includes(String.fromCharCode(65+i)) : q.answer === String.fromCharCode(65+i));
                            return (
                                <div key={i} className={`flex gap-3 p-2 rounded-lg transition-colors ${
                                    isCorrect
                                    ? 'bg-white border border-green-200 shadow-sm' 
                                    : 'text-gray-500'
                                }`}>
                                    <span className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>{String.fromCharCode(65+i)}</span>
                                    <span className={isCorrect ? 'text-green-900 font-medium' : ''}>{opt}</span>
                                </div>
                            )
                        })}
                      </div>
                    </div>
                  )}
                  {q.explanation && (
                    <div className="mt-4 text-sm text-gray-600 border-t border-dashed border-gray-200 pt-3">
                      <div className="font-bold text-gray-400 text-[10px] uppercase mb-1">Explanation</div> 
                      <div className="leading-relaxed">{q.explanation}</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default SearchView;
