import { describe, expect, it } from 'vitest';
import { COA_QUESTION_BANK } from '../data/coaBank';
import { UNITS } from '../data/units';
import {
  buildSectionQuestions,
  computeQuizResults,
  generateMixedPractice,
  getUnitQuestions,
  toSessionQuestion,
} from './quizEngine';

describe('COA Question Bank Integrity', () => {
  it('verifies all five unit question counts (29 + 30 + 38 + 31 + 30 = 158)', () => {
    expect(UNITS.map((u) => u.questionCount)).toEqual([29, 30, 38, 31, 30]);
    expect(COA_QUESTION_BANK).toHaveLength(158);

    for (const u of UNITS) {
      const unitQs = getUnitQuestions(COA_QUESTION_BANK, u.id);
      expect(unitQs).toHaveLength(u.questionCount);
    }
  });

  it('verifies every question has 4 options, valid correctIndex, and non-empty explanation', () => {
    const ids = new Set<string>();
    for (const q of COA_QUESTION_BANK) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }
  });
});

describe('Quiz Engine (DS-aligned)', () => {
  it('generates Mixed Practice with exactly 4 questions per unit (20 total, no duplicates)', () => {
    const mixed = generateMixedPractice(COA_QUESTION_BANK);
    expect(mixed).toHaveLength(20);

    const uniqueIds = new Set(mixed.map((q) => q.id));
    expect(uniqueIds.size).toBe(20);

    const countsByUnit = new Map<number, number>();
    for (const q of mixed) {
      countsByUnit.set(q.unit, (countsByUnit.get(q.unit) ?? 0) + 1);
    }
    expect(countsByUnit.get(1)).toBe(4);
    expect(countsByUnit.get(2)).toBe(4);
    expect(countsByUnit.get(3)).toBe(4);
    expect(countsByUnit.get(4)).toBe(4);
    expect(countsByUnit.get(5)).toBe(4);
  });

  it('preserves correctOptionId mapping when options are randomized', () => {
    for (const q of COA_QUESTION_BANK.slice(0, 30)) {
      const sq = toSessionQuestion(q, true);
      const expectedText = q.options[q.correctIndex];
      const matchedOpt = sq.options.find((o) => o.id === sq.correctOptionId);
      expect(matchedOpt).toBeDefined();
      expect(matchedOpt?.text).toBe(expectedText);
    }
  });

  it('computes score, percentage, accuracy, and unitBreakdown accurately', () => {
    const sessionQuestions = buildSectionQuestions(
      COA_QUESTION_BANK,
      'mixed',
      true
    );
    expect(sessionQuestions).toHaveLength(20);

    const answers: Record<string, string> = {};
    // 10 correct, 5 incorrect, 5 unattempted
    for (let i = 0; i < 10; i++) {
      answers[sessionQuestions[i].id] = sessionQuestions[i].correctOptionId;
    }
    for (let i = 10; i < 15; i++) {
      const wrong = sessionQuestions[i].options.find(
        (o) => o.id !== sessionQuestions[i].correctOptionId
      )!;
      answers[sessionQuestions[i].id] = wrong.id;
    }

    const results = computeQuizResults(sessionQuestions, answers);
    expect(results.totalQuestions).toBe(20);
    expect(results.attemptedCount).toBe(15);
    expect(results.correctCount).toBe(10);
    expect(results.incorrectCount).toBe(5);
    expect(results.unattemptedCount).toBe(5);
    expect(results.score).toBe(10);
    expect(results.percentage).toBe(50);
    expect(results.accuracy).toBe(67);
    expect(results.unitBreakdown).toHaveLength(5);
  });
});
