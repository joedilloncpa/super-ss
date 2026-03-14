"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { curriculum } from "@/data/curriculum";
import {
  loadProgress,
  AppProgress,
  isWeekComplete,
  isDayCompleted,
  isDayUnlocked,
  getTotalStars,
  getWeekStars,
  getNextDay,
} from "@/lib/progress";

const weekColors = [
  {
    bg: "from-violet-500 to-purple-600",
    light: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-700",
    dot: "bg-violet-500",
    badge: "bg-violet-100 text-violet-700",
  },
  {
    bg: "from-blue-500 to-cyan-500",
    light: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-700",
    dot: "bg-blue-500",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    bg: "from-emerald-500 to-green-500",
    light: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    bg: "from-pink-500 to-amber-500",
    light: "bg-pink-50",
    border: "border-pink-200",
    text: "text-pink-700",
    dot: "bg-pink-500",
    badge: "bg-pink-100 text-pink-700",
  },
];

function StarDisplay({ count, max }: { count: number; max: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={`text-lg ${i < count ? "opacity-100" : "opacity-20"}`}>
          ⭐
        </span>
      ))}
    </div>
  );
}

function DayDot({
  dayNumber,
  progress,
  colors,
}: {
  dayNumber: number;
  progress: AppProgress;
  colors: (typeof weekColors)[0];
}) {
  const completed = isDayCompleted(progress, dayNumber);
  const unlocked = isDayUnlocked(progress, dayNumber);
  const stars = progress.completedDays[dayNumber]?.stars ?? 0;
  const isNext = getNextDay(progress) === dayNumber;

  if (completed) {
    return (
      <Link href={`/day/${dayNumber}`} title={`Day ${dayNumber}`}>
        <div className={`w-10 h-10 rounded-full ${colors.dot} flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform`}>
          <span className="text-white text-sm font-bold">
            {stars === 3 ? "⭐" : stars === 2 ? "✓✓" : "✓"}
          </span>
        </div>
      </Link>
    );
  }

  if (isNext) {
    return (
      <Link href={`/day/${dayNumber}`} title={`Day ${dayNumber} — Next!`}>
        <div className={`w-10 h-10 rounded-full border-4 ${colors.border} bg-white flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform animate-pulse`}>
          <span className="text-base">▶️</span>
        </div>
      </Link>
    );
  }

  if (unlocked) {
    return (
      <Link href={`/day/${dayNumber}`} title={`Day ${dayNumber}`}>
        <div className={`w-10 h-10 rounded-full border-2 ${colors.border} bg-white flex items-center justify-center cursor-pointer hover:scale-110 transition-transform`}>
          <span className={`text-xs font-bold ${colors.text}`}>{dayNumber % 5 === 0 ? 5 : dayNumber % 5}</span>
        </div>
      </Link>
    );
  }

  return (
    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center opacity-50">
      <span className="text-gray-400 text-base">🔒</span>
    </div>
  );
}

export default function DashboardPage() {
  const [progress, setProgress] = useState<AppProgress>({ completedDays: {} });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setMounted(true);
  }, []);

  const totalStars = getTotalStars(progress);
  const completedCount = Object.keys(progress.completedDays).length;
  const nextDay = getNextDay(progress);
  const allDone = nextDay > 20;
  const percentComplete = Math.round((completedCount / 20) * 100);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 to-purple-50">
        <div className="text-4xl animate-bounce">🐍</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-pink-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-2 animate-float inline-block">🐍</div>
          <h1 className="text-4xl font-black text-violet-800 tracking-tight">
            Super S&apos;s!
          </h1>
          <p className="text-violet-500 font-semibold mt-1">
            Your speech superpower awaits!
          </p>
        </div>

        {/* Stats Bar */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mb-6 border border-violet-100">
          <div className="flex items-center justify-between mb-3">
            <div className="text-center">
              <div className="text-3xl font-black text-violet-700">{totalStars}</div>
              <div className="text-xs text-gray-500 font-semibold">Stars ⭐</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-violet-700">{completedCount}</div>
              <div className="text-xs text-gray-500 font-semibold">Days Done ✅</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-violet-700">{percentComplete}%</div>
              <div className="text-xs text-gray-500 font-semibold">Complete 🏆</div>
            </div>
          </div>
          {/* Progress bar */}
          <div className="bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-700"
              style={{ width: `${Math.max(4, percentComplete)}%` }}
            />
          </div>
          <div className="text-center mt-2 text-xs text-gray-400 font-semibold">
            {completedCount} / 20 days completed
          </div>
        </div>

        {/* Next Day CTA */}
        {!allDone && (
          <Link href={`/day/${nextDay}`}>
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl shadow-xl p-5 mb-6 text-white text-center hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="text-3xl mb-1">
                {nextDay === 1 ? "🚀" : "▶️"}
              </div>
              <div className="font-black text-xl">
                {nextDay === 1 ? "Start Your Journey!" : `Continue — Day ${nextDay}`}
              </div>
              <div className="text-violet-200 text-sm mt-1">
                {nextDay === 1
                  ? "Week 1: Snake School"
                  : `Week ${Math.ceil(nextDay / 5)}: ${curriculum[Math.ceil(nextDay / 5) - 1]?.title}`}
              </div>
            </div>
          </Link>
        )}

        {allDone && (
          <div className="bg-gradient-to-r from-amber-400 to-pink-500 rounded-3xl shadow-xl p-5 mb-6 text-white text-center">
            <div className="text-4xl mb-2">🏆</div>
            <div className="font-black text-2xl">SUPER S CHAMPION!</div>
            <div className="text-yellow-100 text-sm mt-1">
              You completed the whole program! Amazing!
            </div>
          </div>
        )}

        {/* Week Cards */}
        <div className="space-y-4">
          {curriculum.map((week, idx) => {
            const colors = weekColors[idx];
            const weekCompleted = isWeekComplete(progress, week.weekNumber);
            const weekStars = getWeekStars(progress, week.weekNumber);
            const firstDayOfWeek = (week.weekNumber - 1) * 5 + 1;
            const weekUnlocked = isDayUnlocked(progress, firstDayOfWeek);

            return (
              <div
                key={week.weekNumber}
                className={`rounded-3xl overflow-hidden shadow-lg border ${colors.border} ${
                  !weekUnlocked ? "opacity-60" : ""
                }`}
              >
                {/* Week header */}
                <div className={`bg-gradient-to-r ${colors.bg} p-4 text-white`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold opacity-80 uppercase tracking-wider">
                        Week {week.weekNumber}
                      </div>
                      <div className="text-xl font-black">
                        {week.emoji} {week.title}
                      </div>
                      <div className="text-sm opacity-90">{week.subtitle}</div>
                    </div>
                    <div className="text-right">
                      {weekCompleted && (
                        <div className={`${colors.badge} rounded-full px-3 py-1 text-xs font-bold`}>
                          {week.badgeEmoji} {week.badgeName}
                        </div>
                      )}
                      {!weekCompleted && weekUnlocked && (
                        <div className="bg-white bg-opacity-20 rounded-full px-3 py-1 text-xs font-bold">
                          In Progress
                        </div>
                      )}
                      {!weekUnlocked && (
                        <div className="bg-white bg-opacity-20 rounded-full px-3 py-1 text-xs font-bold">
                          🔒 Locked
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Week body */}
                <div className={`${colors.light} p-4`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-2">
                      {week.days.map((day) => (
                        <DayDot
                          key={day.dayNumber}
                          dayNumber={day.dayNumber}
                          progress={progress}
                          colors={colors}
                        />
                      ))}
                    </div>
                    <StarDisplay count={weekStars} max={15} />
                  </div>
                  <p className={`text-sm font-semibold ${colors.text}`}>
                    {week.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400 text-xs font-semibold">
          Made with ❤️ for Super S's everywhere! 🐍
        </div>
      </div>
    </div>
  );
}
