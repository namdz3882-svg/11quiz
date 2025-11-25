
import React, { useState, useEffect } from 'react';
import { AppView, Question } from './types';
import { QUESTIONS } from './data';
import { getQuestionChapter, sortQuestions } from './utils';
import HomeView from './components/HomeView';
import QuizView from './components/QuizView';
import SearchView from './components/SearchView';
import MistakesView from './components/MistakesView';
import ChapterSelectView from './components/ChapterSelectView';
import FavoritesView from './components/FavoritesView';

// Fisher-Yates Shuffle
function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('HOME');
  // returnView tracks where to go back to after exiting the QuizView
  const [returnView, setReturnView] = useState<AppView>('HOME');
  
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [mistakeCounts, setMistakeCounts] = useState<Record<string, number>>({});
  const [resolvedMistakeIds, setResolvedMistakeIds] = useState<string[]>([]); // Temporary mistakes book
  const [answeredIds, setAnsweredIds] = useState<string[]>([]); // Track progress
  const [disputedIds, setDisputedIds] = useState<string[]>([]); // Track disputed questions
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]); // Track favorites
  const [quizQueue, setQuizQueue] = useState<Question[]>([]); // Current quiz session
  const [isQuizSession, setIsQuizSession] = useState(false); // True for main quiz, false for review

  // Load data from local storage on mount
  useEffect(() => {
    try {
      const savedMistakes = localStorage.getItem('aero_mistakes');
      if (savedMistakes) setMistakeIds(JSON.parse(savedMistakes));

      const savedMistakeCounts = localStorage.getItem('aero_mistake_counts');
      if (savedMistakeCounts) setMistakeCounts(JSON.parse(savedMistakeCounts));

      const savedAnswered = localStorage.getItem('aero_answered');
      if (savedAnswered) setAnsweredIds(JSON.parse(savedAnswered));
      
      const savedDisputes = localStorage.getItem('aero_disputes');
      if (savedDisputes) setDisputedIds(JSON.parse(savedDisputes));

      const savedFavorites = localStorage.getItem('aero_favorites');
      if (savedFavorites) setFavoriteIds(JSON.parse(savedFavorites));
      
    } catch (e) {
      console.error("Failed to load data", e);
    }
  }, []);

  // Persistence
  useEffect(() => {
    localStorage.setItem('aero_mistakes', JSON.stringify(mistakeIds));
  }, [mistakeIds]);

  useEffect(() => {
    localStorage.setItem('aero_mistake_counts', JSON.stringify(mistakeCounts));
  }, [mistakeCounts]);

  useEffect(() => {
    localStorage.setItem('aero_answered', JSON.stringify(answeredIds));
  }, [answeredIds]);

  useEffect(() => {
    localStorage.setItem('aero_disputes', JSON.stringify(disputedIds));
  }, [disputedIds]);

  useEffect(() => {
    localStorage.setItem('aero_favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const addMistake = (questionId: string) => {
    setMistakeIds(prev => {
      if (!prev.includes(questionId)) {
        return [...prev, questionId];
      }
      return prev;
    });
    setMistakeCounts(prev => ({
      ...prev,
      [questionId]: (prev[questionId] || 0) + 1
    }));
  };

  const markAsResolved = (questionId: string) => {
    // Move from mistakeIds to resolvedMistakeIds
    setMistakeIds(prev => prev.filter(id => id !== questionId));
    setResolvedMistakeIds(prev => {
      if (!prev.includes(questionId)) return [...prev, questionId];
      return prev;
    });
  };

  const markAsAnswered = (questionId: string) => {
    setAnsweredIds(prev => {
      if (!prev.includes(questionId)) return [...prev, questionId];
      return prev;
    });
  };

  const toggleDispute = (questionId: string) => {
    setDisputedIds(prev => {
      if (prev.includes(questionId)) {
        return prev.filter(id => id !== questionId);
      }
      return [...prev, questionId];
    });
  };

  const toggleFavorite = (questionId: string) => {
    setFavoriteIds(prev => {
      if (prev.includes(questionId)) {
        return prev.filter(id => id !== questionId);
      }
      return [...prev, questionId];
    });
  };

  const resetProgress = () => {
    if (confirm('确定要重置刷题进度吗？这将清空“已做题目”记录，所有题目将变为“未做”。')) {
      setAnsweredIds([]);
      setQuizQueue([]); // Also clear current queue if any
    }
  };

  const clearAllMistakes = () => {
    if (confirm('确定要清空所有待复习错题吗？')) {
      setMistakeIds([]);
    }
  };

  const handleSkip = (currentQuestion: Question) => {
     // Move current question to the end of the queue
     setQuizQueue(prev => {
       const rest = prev.filter(q => q.id !== currentQuestion.id);
       return [...rest, currentQuestion];
     });
  };

  const startQuiz = (mode: 'ALL' | 'NEW') => {
    setIsQuizSession(true);
    setReturnView('HOME'); // Standard quiz returns to Home
    let queue: Question[] = [];
    if (mode === 'NEW') {
      const unanswered = QUESTIONS.filter(q => !answeredIds.includes(q.id));
      if (unanswered.length === 0) {
        alert('恭喜！你已经刷完了所有题目。将为你开启随机复习模式。');
        queue = shuffleArray(QUESTIONS);
      } else {
        queue = shuffleArray(unanswered);
      }
    } else {
      queue = shuffleArray(QUESTIONS);
    }
    setQuizQueue(queue);
    setCurrentView('QUIZ');
  };

  const startChapterQuiz = (chapterId: string) => {
    setIsQuizSession(true);
    setReturnView('CHAPTER_SELECT'); // Chapter quiz returns to chapter list
    const chapterQuestions = QUESTIONS.filter(q => getQuestionChapter(q.id) === chapterId);
    const sortedQueue = sortQuestions(chapterQuestions);
    
    if (sortedQueue.length === 0) {
      alert('该章节暂无题目');
      return;
    }
    
    setQuizQueue(sortedQueue);
    setCurrentView('QUIZ');
  };

  const startFavoritesQuiz = () => {
    setIsQuizSession(true);
    setReturnView('HOME'); // User requested: "returns to main page" (主页面)
    const favQuestions = QUESTIONS.filter(q => favoriteIds.includes(q.id));
    
    if (favQuestions.length === 0) {
        alert('暂无收藏题目');
        return;
    }

    setQuizQueue(shuffleArray(favQuestions));
    setCurrentView('QUIZ');
  }

  const handleReview = (questionId: string, fromView: AppView) => {
    setIsQuizSession(false);
    setReturnView(fromView); // Return to where we came from (Favorites or Mistakes)
    const q = QUESTIONS.find(q => q.id === questionId);
    if (q) {
      setQuizQueue([q]);
      setCurrentView('QUIZ');
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'QUIZ':
        return (
          <QuizView 
            questions={quizQueue} 
            onExit={() => setCurrentView(returnView)} 
            onWrongAnswer={addMistake}
            onAnswered={markAsAnswered}
            onSkip={isQuizSession ? handleSkip : undefined}
            disputedIds={disputedIds}
            onToggleDispute={toggleDispute}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'SEARCH':
        return (
          <SearchView 
            questions={QUESTIONS} 
            onExit={() => setCurrentView('HOME')} 
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'MISTAKES':
        return (
          <MistakesView 
            questions={QUESTIONS} 
            mistakeIds={mistakeIds}
            mistakeCounts={mistakeCounts}
            resolvedMistakeIds={resolvedMistakeIds}
            onExit={() => setCurrentView('HOME')}
            onMistakeResolved={markAsResolved}
            onClearAll={clearAllMistakes}
            onReview={(id) => handleReview(id, 'MISTAKES')}
          />
        );
      case 'FAVORITES':
        return (
            <FavoritesView 
                questions={QUESTIONS}
                favoriteIds={favoriteIds}
                onExit={() => setCurrentView('HOME')}
                onToggleFavorite={toggleFavorite}
                onReview={(id) => handleReview(id, 'FAVORITES')}
                onStartAll={startFavoritesQuiz}
            />
        )
      case 'CHAPTER_SELECT':
        return (
          <ChapterSelectView 
            questions={QUESTIONS}
            answeredIds={answeredIds}
            onSelectChapter={startChapterQuiz}
            onExit={() => setCurrentView('HOME')}
          />
        );
      case 'HOME':
      default:
        return (
          <HomeView 
            onStartQuiz={startQuiz} 
            onStartChapterSelect={() => setCurrentView('CHAPTER_SELECT')}
            onStartSearch={() => setCurrentView('SEARCH')} 
            onOpenMistakes={() => setCurrentView('MISTAKES')}
            onOpenFavorites={() => setCurrentView('FAVORITES')}
            onResetProgress={resetProgress}
            mistakeCount={mistakeIds.length}
            favoritesCount={favoriteIds.length}
            totalQuestions={QUESTIONS.length}
            answeredCount={answeredIds.length}
          />
        );
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f3f4f6] sm:p-4 font-sans text-gray-900">
      {renderView()}
    </div>
  );
}
