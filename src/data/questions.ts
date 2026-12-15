import type { Question, UnitId } from '../types/quiz';
import { UNIT_1_QUESTIONS } from './unit1';
import { UNIT_2_QUESTIONS } from './unit2';
import { UNIT_3_QUESTIONS } from './unit3';
import { UNIT_4_QUESTIONS } from './unit4';
import { UNIT_5_QUESTIONS } from './unit5';

export const ALL_QUESTIONS: Question[] = [
  ...UNIT_1_QUESTIONS,
  ...UNIT_2_QUESTIONS,
  ...UNIT_3_QUESTIONS,
  ...UNIT_4_QUESTIONS,
  ...UNIT_5_QUESTIONS,
];

export const QUESTIONS_BY_UNIT: Record<UnitId, Question[]> = {
  1: UNIT_1_QUESTIONS,
  2: UNIT_2_QUESTIONS,
  3: UNIT_3_QUESTIONS,
  4: UNIT_4_QUESTIONS,
  5: UNIT_5_QUESTIONS,
};

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);
