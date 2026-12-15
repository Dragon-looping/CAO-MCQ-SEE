// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { useQuizStore } from './useQuizStore';

describe('useQuizStore (DS-aligned)', () => {
  beforeEach(() => {
    localStorage.clear();
    useQuizStore.setState({
      theme: 'light',
      activeSession: null,
      bestScores: {},
    });
  });

  it('locks answer on first selection and prevents changing it', () => {
    useQuizStore.getState().startSession('unit-1', false);
    const session = useQuizStore.getState().activeSession!;
    expect(session.questions).toHaveLength(29);

    const q = session.questions[0];
    const firstOpt = q.options[0].id;
    const secondOpt = q.options[1].id;

    useQuizStore.getState().selectAndLockOption(q.id, firstOpt);
    expect(useQuizStore.getState().activeSession?.answers[q.id]).toBe(
      firstOpt
    );

    // Attempt to change answer — should remain locked to firstOpt
    useQuizStore.getState().selectAndLockOption(q.id, secondOpt);
    expect(useQuizStore.getState().activeSession?.answers[q.id]).toBe(
      firstOpt
    );
  });

  it('supports sequential/shuffled toggle, mark for review, navigation, and results submission', () => {
    useQuizStore.getState().startSession('unit-2', false);
    expect(useQuizStore.getState().activeSession?.shuffleOrder).toBe(false);

    useQuizStore.getState().toggleSessionShuffle();
    expect(useQuizStore.getState().activeSession?.shuffleOrder).toBe(true);

    const q0 = useQuizStore.getState().activeSession!.questions[0];
    useQuizStore.getState().toggleMarkForReview(q0.id);
    expect(
      useQuizStore.getState().activeSession?.markedForReview[q0.id]
    ).toBe(true);

    useQuizStore.getState().selectAndLockOption(q0.id, q0.correctOptionId);
    useQuizStore.getState().nextQuestion();
    expect(useQuizStore.getState().activeSession?.currentIndex).toBe(1);

    useQuizStore.getState().prevQuestion();
    expect(useQuizStore.getState().activeSession?.currentIndex).toBe(0);

    useQuizStore.getState().submitQuiz();
    const state = useQuizStore.getState();
    expect(state.activeSession?.submitted).toBe(true);
    expect(state.activeSession?.results?.correctCount).toBe(1);
    expect(state.bestScores['unit-2']?.attempts).toBe(1);
  });

  it('starts Mixed Practice with 20 questions and supports theme toggle', () => {
    useQuizStore.getState().toggleTheme();
    expect(useQuizStore.getState().theme).toBe('dark');

    useQuizStore.getState().startSession('mixed');
    const session = useQuizStore.getState().activeSession!;
    expect(session.questions).toHaveLength(20);
  });

  it('recovers safely from corrupted localStorage data', async () => {
    localStorage.setItem('coa-cse211-practice-v1', '{corrupted-json');
    await useQuizStore.persist.rehydrate();
    expect(useQuizStore.getState().activeSession).toBeNull();
    expect(useQuizStore.getState().theme).toBe('light');
    expect(localStorage.getItem('coa-cse211-practice-v1')).toBeNull();
  });
});
