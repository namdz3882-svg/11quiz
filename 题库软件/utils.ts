
import { Question } from "./types";

export const CHAPTER_NAMES: Record<string, string> = {
  '1': '第一章 中国国防',
  '2': '第二章 国家安全',
  '3': '第三章 军事思想',
  '4': '第四章 现代战争',
  '5': '第五章 信息化装备',
  'mobile': '综合测试题 (手机截图)'
};

export const formatQuestionLabel = (id: string): string => {
  if (!id) return '';
  
  if (id.startsWith('mobile-')) {
    return `手机截图题库 第${id.split('-')[1]}题`;
  }

  const parts = id.split('-');
  if (parts.length === 3) {
    const [chapter, type, index] = parts;
    const typeMap: Record<string, string> = {
      'f': '填空题',
      'c': '选择题', // Single or Multi from the PDF context usually grouped
      'j': '判断题'
    };
    return `第${chapter}章 ${typeMap[type] || '题目'} 第${index}题`;
  }

  return `题目 #${id}`;
};

export const getQuestionChapter = (id: string): string => {
  if (id.startsWith('mobile-')) return 'mobile';
  return id.split('-')[0];
};

export const sortQuestions = (questions: Question[]): Question[] => {
  return [...questions].sort((a, b) => {
    const chapA = getQuestionChapter(a.id);
    const chapB = getQuestionChapter(b.id);
    
    if (chapA !== chapB) return chapA.localeCompare(chapB);

    // If mobile, sort by index
    if (chapA === 'mobile') {
      const idxA = parseInt(a.id.split('-')[1]);
      const idxB = parseInt(b.id.split('-')[1]);
      return idxA - idxB;
    }

    // Sort by type: f (fill) < c (choice) < j (judge)
    const typeOrder: Record<string, number> = { 'f': 1, 'c': 2, 'j': 3 };
    const typeA = a.id.split('-')[1];
    const typeB = b.id.split('-')[1];
    if (typeOrder[typeA] !== typeOrder[typeB]) {
      return (typeOrder[typeA] || 99) - (typeOrder[typeB] || 99);
    }

    // Sort by index
    const idxA = parseInt(a.id.split('-')[2]);
    const idxB = parseInt(b.id.split('-')[2]);
    return idxA - idxB;
  });
};
