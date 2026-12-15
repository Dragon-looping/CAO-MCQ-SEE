import type { Question } from '../types';
import { EXPLANATIONS } from './explanations';
import { ALL_QUESTIONS } from './questions';
import { UNIT_BY_ID } from './units';

export const COA_QUESTION_BANK: Question[] = ALL_QUESTIONS.map((raw) => {
  const correctIndex = raw.options.findIndex(
    (o) => o.id === raw.correctOptionId
  );
  return {
    id: raw.id,
    unit: raw.unitId,
    unitTitle: UNIT_BY_ID[raw.unitId].title,
    number: raw.sourceNumber,
    question: raw.question,
    options: [
      raw.options[0].text,
      raw.options[1].text,
      raw.options[2].text,
      raw.options[3].text,
    ],
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    explanation: EXPLANATIONS[raw.id] ?? '',
  };
});
