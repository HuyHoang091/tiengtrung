import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { calculateSRS, isDue, getQualityFromAnswer } from '../engine/srs';

const LearningContext = createContext(null);

const today = () => new Date().toISOString().split('T')[0];
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().split('T')[0]; };

export function LearningProvider({ children }) {
  const [progressMap, setProgressMap] = useState({});
  const [settings, setSettingsState] = useState({ dailyGoal: 20, currentStreak: 0, longestStreak: 0, lastStudyDate: null });
  const [todaySession, setTodaySession] = useState({ wordsStudied: 0, wordsCorrect: 0, date: today() });
  const [allSessions, setAllSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [prog, sett, sessions] = await Promise.all([
        api.getAllProgress(), api.getSettings(), api.getAllSessions()
      ]);
      if (prog) {
        const map = {};
        prog.forEach(p => { map[p.hanzi] = p; });
        setProgressMap(map);
      }
      if (sett) {
        setSettingsState(sett);
        if (sett.lastStudyDate && sett.lastStudyDate < yesterday()) {
          api.updateSettings({ currentStreak: 0 });
          setSettingsState(s => ({ ...s, currentStreak: 0 }));
        }
      }
      if (sessions) {
        setAllSessions(sessions);
        const todayS = sessions.find(s => s.date === today());
        if (todayS) setTodaySession(todayS);
      }
    } catch (e) { console.warn('Load failed:', e); }
    setLoading(false);
  }

  const recordAnswer = useCallback(async (hanzi, pinyin, meaning, level, isCorrect, difficulty = 'normal') => {
    const quality = getQualityFromAnswer(isCorrect, difficulty);
    const existing = progressMap[hanzi];
    const srs = calculateSRS(quality, existing);
    const updated = {
      hanzi, pinyin, meaning, level, ...srs,
      correctCount: (existing?.correctCount || 0) + (isCorrect ? 1 : 0),
      wrongCount: (existing?.wrongCount || 0) + (isCorrect ? 0 : 1),
    };

    if (existing?.id) {
      api.updateProgress(existing.id, updated);
      setProgressMap(prev => ({ ...prev, [hanzi]: { ...prev[hanzi], ...updated } }));
    } else {
      const created = await api.createProgress(updated);
      if (created) setProgressMap(prev => ({ ...prev, [hanzi]: created }));
    }

    setTodaySession(prev => {
      const sess = { ...prev, date: today(), wordsStudied: prev.wordsStudied + 1, wordsCorrect: prev.wordsCorrect + (isCorrect ? 1 : 0) };
      if (prev.id) api.updateSession(prev.id, sess);
      else api.createSession(sess).then(c => { if (c) setTodaySession(p => ({ ...p, id: c.id })); });
      return sess;
    });

    setSettingsState(prev => {
      if (prev.lastStudyDate === today()) return prev;
      let streak = 1;
      if (prev.lastStudyDate === yesterday()) streak = prev.currentStreak + 1;
      const upd = { lastStudyDate: today(), currentStreak: streak, longestStreak: Math.max(prev.longestStreak, streak) };
      api.updateSettings(upd);
      return { ...prev, ...upd };
    });
  }, [progressMap]);

  const getWordsForReview = useCallback(() => Object.values(progressMap).filter(p => isDue(p.nextReview)), [progressMap]);

  const value = {
    progressMap, settings, todaySession, allSessions, loading,
    recordAnswer, getWordsForReview,
    getWordProgress: useCallback((hanzi) => progressMap[hanzi] || null, [progressMap]),
    totalLearned: Object.keys(progressMap).length,
    dueCount: Object.values(progressMap).filter(p => isDue(p.nextReview)).length,
    setSettings: async (updates) => {
      setSettingsState(prev => ({ ...prev, ...updates }));
      api.updateSettings(updates);
    },
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export const useLearning = () => {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used within LearningProvider');
  return ctx;
};
