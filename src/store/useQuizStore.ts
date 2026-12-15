import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { COA_QUESTION_BANK } from '../data/coaBank';
import { getSectionTitle } from '../data/units';
import { buildSectionQuestions, computeQuizResults } from '../engine/quizEngine';
import type { ActiveQuizSession, SectionKey, ThemeMode } from '../types';

export const QUESTION_BANK = COA_QUESTION_BANK;

interface BestRecord {
  bestPercentage: number;
  attempts: number;
  lastScore: number;
  totalQuestions: number;
}

interface QuizStoreState {
  theme: ThemeMode;
  activeSession: ActiveQuizSession | null;
  bestScores: Partial<Record<SectionKey, BestRecord>>;

  toggleTheme: () => void;
  startSession: (section: SectionKey, shuffleOrder?: boolean) => void;
  toggleSessionShuffle: () => void;
  selectAndLockOption: (questionId: string, optionId: string) => void;
  toggleMarkForReview: (questionId: string) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitQuiz: () => void;
  exitSession: () => void;
  clearProgress: () => void;
}

function isValidSession(session: unknown): session is ActiveQuizSession {
  if (!session || typeof session !== 'object') return false;
  const s = session as Partial<ActiveQuizSession>;
  return (
    typeof s.id === 'string' &&
    typeof s.section === 'string' &&
    Array.isArray(s.questions) &&
    s.questions.length > 0 &&
    typeof s.currentIndex === 'number' &&
    s.currentIndex >= 0 &&
    s.currentIndex < s.questions.length &&
    typeof s.answers === 'object' &&
    s.answers !== null &&
    typeof s.markedForReview === 'object' &&
    s.markedForReview !== null
  );
}

const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      const raw = window.localStorage.getItem(name);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { state?: Partial<QuizStoreState> };
      if (!parsed || typeof parsed !== 'object' || !parsed.state) {
        window.localStorage.removeItem(name);
        return null;
      }
      const st = parsed.state;
      if (st.activeSession && !isValidSession(st.activeSession)) {
        st.activeSession = null;
      }
      if (st.theme !== 'light' && st.theme !== 'dark') {
        st.theme = 'light';
      }
      if (!st.bestScores || typeof st.bestScores !== 'object') {
        st.bestScores = {};
      }
      return JSON.stringify(parsed);
    } catch {
      try {
        window.localStorage.removeItem(name);
      } catch {
        // Ignore storage cleanup errors
      }
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      // Ignore quota or private-browsing storage errors
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      // Ignore storage removal errors
    }
  },
};

export const useQuizStore = create<QuizStoreState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      activeSession: null,
      bestScores: {},

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),

      startSession: (section, shuffleOrder = false) => {
        const effectiveShuffle = section === 'mixed' ? true : shuffleOrder;
        const questions = buildSectionQuestions(
          QUESTION_BANK,
          section,
          effectiveShuffle
        );
        const session: ActiveQuizSession = {
          id: `${section}-${Date.now()}`,
          section,
          sectionTitle: getSectionTitle(section),
          shuffleOrder: effectiveShuffle,
          questions,
          currentIndex: 0,
          answers: {},
          markedForReview: {},
          submitted: false,
          results: null,
        };

        set({ activeSession: session });
      },

      toggleSessionShuffle: () => {
        const session = get().activeSession;
        if (!session || session.submitted || session.section === 'mixed') return;
        const nextShuffle = !session.shuffleOrder;
        get().startSession(session.section, nextShuffle);
      },

      selectAndLockOption: (questionId, optionId) => {
        const session = get().activeSession;
        if (!session || session.submitted) return;
        // Lock after first selection: prevent changing an already answered question
        if (session.answers[questionId] !== undefined) return;

        set({
          activeSession: {
            ...session,
            answers: {
              ...session.answers,
              [questionId]: optionId,
            },
          },
        });
      },

      toggleMarkForReview: (questionId) => {
        const session = get().activeSession;
        if (!session || session.submitted) return;

        const current = !!session.markedForReview[questionId];
        set({
          activeSession: {
            ...session,
            markedForReview: {
              ...session.markedForReview,
              [questionId]: !current,
            },
          },
        });
      },

      goToQuestion: (index) => {
        const session = get().activeSession;
        if (!session) return;
        const clamped = Math.max(
          0,
          Math.min(index, session.questions.length - 1)
        );
        set({
          activeSession: {
            ...session,
            currentIndex: clamped,
          },
        });
      },

      nextQuestion: () => {
        const session = get().activeSession;
        if (!session) return;
        if (session.currentIndex < session.questions.length - 1) {
          set({
            activeSession: {
              ...session,
              currentIndex: session.currentIndex + 1,
            },
          });
        }
      },

      prevQuestion: () => {
        const session = get().activeSession;
        if (!session) return;
        if (session.currentIndex > 0) {
          set({
            activeSession: {
              ...session,
              currentIndex: session.currentIndex - 1,
            },
          });
        }
      },

      submitQuiz: () => {
        const session = get().activeSession;
        if (!session || session.submitted) return;

        const results = computeQuizResults(session.questions, session.answers);
        const prevBest = get().bestScores[session.section];
        const nextBest: BestRecord = {
          bestPercentage: Math.max(
            prevBest?.bestPercentage ?? 0,
            results.percentage
          ),
          attempts: (prevBest?.attempts ?? 0) + 1,
          lastScore: results.score,
          totalQuestions: results.totalQuestions,
        };

        set((state) => ({
          activeSession: {
            ...session,
            submitted: true,
            results,
          },
          bestScores: {
            ...state.bestScores,
            [session.section]: nextBest,
          },
        }));
      },

      exitSession: () => set({ activeSession: null }),

      clearProgress: () =>
        set({
          activeSession: null,
          bestScores: {},
        }),
    }),
    {
      name: 'coa-cse211-practice-v1',
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({
        theme: state.theme,
        activeSession: state.activeSession,
        bestScores: state.bestScores,
      }),
    }
  )
);
