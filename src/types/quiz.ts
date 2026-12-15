export type OptionId = 'a' | 'b' | 'c' | 'd';

export type UnitId = 1 | 2 | 3 | 4 | 5;

export interface QuestionOption {
  id: OptionId;
  text: string;
}

export interface Question {
  id: string;
  unitId: UnitId;
  sourceNumber: number;
  question: string;
  options: QuestionOption[];
  correctOptionId: OptionId;
}
