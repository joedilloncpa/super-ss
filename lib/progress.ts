export interface DayProgress {
  stars: number; // 1, 2, or 3
  completedAt: string; // ISO date string
}

export interface AppProgress {
  completedDays: Record<number, DayProgress>;
}

const STORAGE_KEY = "super-ss-progress";

function defaultProgress(): AppProgress {
  return { completedDays: {} };
}

export function loadProgress(): AppProgress {
  if (typeof window === "undefined") return defaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return JSON.parse(raw) as AppProgress;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: AppProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeDay(dayNumber: number, stars: number): AppProgress {
  const progress = loadProgress();
  progress.completedDays[dayNumber] = {
    stars,
    completedAt: new Date().toISOString(),
  };
  saveProgress(progress);
  return progress;
}

export function isDayCompleted(
  progress: AppProgress,
  dayNumber: number
): boolean {
  return dayNumber in progress.completedDays;
}

export function isDayUnlocked(
  progress: AppProgress,
  dayNumber: number
): boolean {
  if (dayNumber === 1) return true;
  return isDayCompleted(progress, dayNumber - 1);
}

export function getNextDay(progress: AppProgress): number {
  // Returns the next day to do (1-20). Returns 21 if all done.
  for (let i = 1; i <= 20; i++) {
    if (!isDayCompleted(progress, i)) return i;
  }
  return 21;
}

export function getTotalStars(progress: AppProgress): number {
  return Object.values(progress.completedDays).reduce(
    (sum, d) => sum + d.stars,
    0
  );
}

export function getWeekStars(
  progress: AppProgress,
  weekNumber: number
): number {
  const start = (weekNumber - 1) * 5 + 1;
  const end = start + 4;
  let total = 0;
  for (let i = start; i <= end; i++) {
    if (progress.completedDays[i]) {
      total += progress.completedDays[i].stars;
    }
  }
  return total;
}

export function isWeekComplete(
  progress: AppProgress,
  weekNumber: number
): boolean {
  const start = (weekNumber - 1) * 5 + 1;
  const end = start + 4;
  for (let i = start; i <= end; i++) {
    if (!isDayCompleted(progress, i)) return false;
  }
  return true;
}

export function getCompletedDaysCount(progress: AppProgress): number {
  return Object.keys(progress.completedDays).length;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
