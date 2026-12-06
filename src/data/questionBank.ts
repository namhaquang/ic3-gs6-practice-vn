import { Question, QuestionFormat, UserAnswer } from '../types/ic3';
import { CUSTOM_QUESTIONS } from './customQuestions';
import { IIG_QUESTIONS } from './iigQuestions';
import { PDF_VISUAL_QUESTIONS } from './pdfVisualQuestions';

// Total: 86 IIG + 550 Custom + 48 PDF Visual = 684 Questions
export const ALL_QUESTIONS: Question[] = [
  ...IIG_QUESTIONS,
  ...CUSTOM_QUESTIONS,
  ...PDF_VISUAL_QUESTIONS,
];

export const FORMAT_LABELS: Record<QuestionFormat, string> = {
  single: 'Chọn 1 đáp án',
  multiple: 'Chọn nhiều đáp án',
  matrix: 'Bảng Đúng / Sai',
  matching: 'Ghép cặp / Kéo thả',
  hotspot: 'Thực hành Giao diện UI',
  ordering: 'Sắp xếp thứ tự',
};

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function isQuestionAnswered(q: Question, userAns: UserAnswer): boolean {
  if (userAns === undefined || userAns === null) return false;
  switch (q.type) {
    case 'single':
      return typeof userAns === 'number';
    case 'hotspot':
      return typeof userAns === 'string' && userAns.length > 0;
    case 'multiple':
      return Array.isArray(userAns) && userAns.length > 0;
    case 'matrix': {
      if (typeof userAns !== 'object' || Array.isArray(userAns)) return false;
      const record = userAns as Record<number, boolean>;
      return Object.keys(record).length > 0;
    }
    case 'matching':
      return Array.isArray(userAns) && userAns.some((v) => v !== undefined);
    case 'ordering':
      return Array.isArray(userAns) && userAns.length === q.items.length;
    default:
      return false;
  }
}

export function evaluateAnswer(q: Question, userAns: UserAnswer): boolean {
  if (userAns === undefined || userAns === null) return false;

  switch (q.type) {
    case 'single':
      return userAns === q.answer;
    case 'hotspot':
      return userAns === q.correctZone;
    case 'multiple': {
      if (!Array.isArray(userAns) || userAns.length !== q.answer.length) return false;
      const a = [...(userAns as number[])].sort((x, y) => x - y);
      const b = [...q.answer].sort((x, y) => x - y);
      return a.every((v, i) => v === b[i]);
    }
    case 'matrix': {
      if (typeof userAns !== 'object' || Array.isArray(userAns)) return false;
      const record = userAns as Record<number, boolean>;
      return q.rows.every((row, idx) => record[idx] === row.ans);
    }
    case 'matching': {
      if (!Array.isArray(userAns)) return false;
      return q.answer.every((val, idx) => userAns[idx] === val);
    }
    case 'ordering': {
      if (!Array.isArray(userAns)) return false;
      return q.answer.every((val, idx) => userAns[idx] === val);
    }
    default:
      return false;
  }
}
