/* ============================================
   CodeCraft Academy — Progress Tracking
   XP System, Levels, Achievements, Streaks
   ============================================ */

const ProgressManager = (() => {
  const STORAGE_KEY = 'codecraft-progress';

  const LEVELS = [
    { name: 'Novice',      emoji: '🌱', minXP: 0 },
    { name: 'Apprentice',  emoji: '📘', minXP: 50 },
    { name: 'Builder',     emoji: '🔨', minXP: 150 },
    { name: 'Creator',     emoji: '🚀', minXP: 350 },
    { name: 'Master',      emoji: '👑', minXP: 600 }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_lesson',     name: 'First Steps',       emoji: '👣', desc: 'Complete your first lesson',               check: (p) => (p.completedLessons || []).length >= 1 },
    { id: 'html_half',        name: 'HTML Explorer',      emoji: '🔍', desc: 'Complete 4 HTML lessons',                  check: (p) => (p.completedLessons || []).filter(l => l.startsWith('html')).length >= 4 },
    { id: 'html_all',         name: 'HTML Master',        emoji: '🏆', desc: 'Complete all HTML lessons',                check: (p) => (p.completedLessons || []).filter(l => l.startsWith('html')).length >= 8 },
    { id: 'css_half',         name: 'Style Seeker',       emoji: '🎨', desc: 'Complete 4 CSS lessons',                   check: (p) => (p.completedLessons || []).filter(l => l.startsWith('css')).length >= 4 },
    { id: 'css_all',          name: 'CSS Master',         emoji: '💎', desc: 'Complete all CSS lessons',                 check: (p) => (p.completedLessons || []).filter(l => l.startsWith('css')).length >= 8 },
    { id: 'first_quiz',       name: 'Quiz Taker',         emoji: '📝', desc: 'Complete your first quiz',                 check: (p) => (p.quizzesCompleted || 0) >= 1 },
    { id: 'perfect_quiz',     name: 'Perfect Score',      emoji: '💯', desc: 'Get 100% on a quiz',                       check: (p) => p.perfectQuiz === true },
    { id: 'playground_used',  name: 'Code Explorer',      emoji: '🧪', desc: 'Use the code playground',                  check: (p) => p.playgroundUsed === true },
    { id: 'three_day_streak', name: 'On a Roll',          emoji: '🔥', desc: 'Maintain a 3-day learning streak',         check: (p) => (p.streak || 0) >= 3 },
    { id: 'hundred_xp',      name: 'Century',             emoji: '⭐', desc: 'Earn 100 XP',                              check: (p) => (p.xp || 0) >= 100 }
  ];

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    updateNavXPDisplay();
  }

  function addXP(amount, reason) {
    const progress = getProgress();
    progress.xp = Math.max(0, (progress.xp || 0) + amount);
    saveProgress(progress);

    // Check for new achievements
    if (amount > 0) {
      checkAchievements(progress);
    }

    // Show toast
    if (typeof showToast === 'function') {
      const prefix = amount > 0 ? '+' : '';
      showToast('⚡', `${prefix}${amount} XP`, reason);
    }

    return progress.xp;
  }

  function completeLesson(lessonId) {
    const progress = getProgress();
    if (!progress.completedLessons) progress.completedLessons = [];

    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
      saveProgress(progress);
      addXP(20, `Completed lesson: ${lessonId}`);
      updateStreak();
    }
  }

  function isLessonCompleted(lessonId) {
    const progress = getProgress();
    return (progress.completedLessons || []).includes(lessonId);
  }

  function completeQuiz(topic, score, total) {
    const progress = getProgress();
    progress.quizzesCompleted = (progress.quizzesCompleted || 0) + 1;

    if (score === total) {
      progress.perfectQuiz = true;
    }

    // Save best score
    if (!progress.quizScores) progress.quizScores = {};
    const key = `quiz_${topic}`;
    if (!progress.quizScores[key] || score > progress.quizScores[key]) {
      progress.quizScores[key] = score;
    }

    saveProgress(progress);
    addXP(Math.round(25 * (score / total)), `Quiz: ${topic} — ${score}/${total}`);
    updateStreak();
  }

  function markPlaygroundUsed() {
    const progress = getProgress();
    if (!progress.playgroundUsed) {
      progress.playgroundUsed = true;
      saveProgress(progress);
      addXP(5, 'First time using the playground!');
    }
  }

  function updateStreak() {
    const progress = getProgress();
    const today = new Date().toDateString();

    if (progress.lastActiveDate === today) return;

    const yesterday = new Date(Date.now() - 86400000).toDateString();

    if (progress.lastActiveDate === yesterday) {
      progress.streak = (progress.streak || 0) + 1;
    } else if (progress.lastActiveDate !== today) {
      progress.streak = 1;
    }

    progress.lastActiveDate = today;
    saveProgress(progress);
    checkAchievements(progress);
  }

  function checkAchievements(progress) {
    if (!progress.unlockedAchievements) progress.unlockedAchievements = [];

    let newUnlock = false;
    ACHIEVEMENTS.forEach(ach => {
      if (!progress.unlockedAchievements.includes(ach.id) && ach.check(progress)) {
        progress.unlockedAchievements.push(ach.id);
        newUnlock = true;

        if (typeof showToast === 'function') {
          setTimeout(() => {
            showToast(ach.emoji, 'Achievement Unlocked!', `${ach.name} — ${ach.desc}`);
          }, 1500);
        }
      }
    });

    if (newUnlock) {
      saveProgress(progress);
    }
  }

  function getLevel() {
    const progress = getProgress();
    const xp = progress.xp || 0;

    let level = LEVELS[0];
    for (const l of LEVELS) {
      if (xp >= l.minXP) level = l;
    }

    // Calculate progress to next level
    const currentIdx = LEVELS.indexOf(level);
    const nextLevel = LEVELS[currentIdx + 1];
    let progressToNext = 1;

    if (nextLevel) {
      progressToNext = (xp - level.minXP) / (nextLevel.minXP - level.minXP);
    }

    return { ...level, xp, progressToNext, nextLevel };
  }

  function getCompletionStats() {
    const progress = getProgress();
    const completed = progress.completedLessons || [];
    const htmlCompleted = completed.filter(l => l.startsWith('html')).length;
    const cssCompleted = completed.filter(l => l.startsWith('css')).length;

    return {
      html: { completed: htmlCompleted, total: 8, percent: Math.round((htmlCompleted / 8) * 100) },
      css:  { completed: cssCompleted,  total: 8, percent: Math.round((cssCompleted / 8) * 100) },
      overall: {
        completed: htmlCompleted + cssCompleted,
        total: 16,
        percent: Math.round(((htmlCompleted + cssCompleted) / 16) * 100)
      }
    };
  }

  function getAchievements() {
    const progress = getProgress();
    const unlocked = progress.unlockedAchievements || [];

    return ACHIEVEMENTS.map(ach => ({
      ...ach,
      unlocked: unlocked.includes(ach.id)
    }));
  }

  function resetProgress() {
    localStorage.removeItem(STORAGE_KEY);
    updateNavXPDisplay();
  }

  function updateNavXPDisplay() {
    const badge = document.getElementById('nav-xp');
    if (badge) {
      const progress = getProgress();
      badge.textContent = `${progress.xp || 0} XP`;
    }
  }

  // Public API
  return {
    getProgress,
    addXP,
    completeLesson,
    isLessonCompleted,
    completeQuiz,
    markPlaygroundUsed,
    getLevel,
    getCompletionStats,
    getAchievements,
    resetProgress,
    LEVELS,
    ACHIEVEMENTS
  };
})();
