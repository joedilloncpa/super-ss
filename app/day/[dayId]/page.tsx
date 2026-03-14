"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { getDay, getWeek, ExerciseStep, WordItem } from "@/data/curriculum";
import {
  loadProgress,
  completeDay,
  isDayUnlocked,
  AppProgress,
} from "@/lib/progress";

// ─── Confetti ───────────────────────────────────────────────────────────────
function Confetti() {
  const colors = [
    "#FF6B6B","#FFE66D","#4ECDC4","#A855F7","#EC4899","#10B981","#3B82F6","#F59E0B",
  ];
  const pieces = Array.from({ length: 60 });
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}px`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 1.5}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
            width: `${8 + Math.random() * 12}px`,
            height: `${8 + Math.random() * 12}px`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  );
}

// ─── Star Rating ─────────────────────────────────────────────────────────────
function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const labels = ["", "I tried! 😊", "Pretty good! 😄", "Amazing! 🤩"];
  return (
    <div className="text-center">
      <div className="flex justify-center gap-4 mb-3">
        {[1, 2, 3].map((star) => (
          <button
            key={star}
            onClick={() => onChange(star)}
            className={`text-5xl transition-all duration-200 ${
              value >= star
                ? "scale-110 drop-shadow-lg"
                : "opacity-30 hover:opacity-60 hover:scale-105"
            }`}
          >
            ⭐
          </button>
        ))}
      </div>
      {value > 0 && (
        <div className="text-xl font-bold text-violet-700 animate-pop-in">
          {labels[value]}
        </div>
      )}
    </div>
  );
}

// ─── Word Card ────────────────────────────────────────────────────────────────
function WordCard({
  word,
  onTap,
  done,
}: {
  word: WordItem;
  onTap: () => void;
  done: boolean;
}) {
  return (
    <button
      onClick={onTap}
      className={`relative w-full rounded-2xl border-2 p-4 text-center transition-all duration-200 select-none ${
        done
          ? "bg-green-50 border-green-400 shadow-green-100 shadow-lg scale-[0.98]"
          : "bg-white border-violet-200 hover:border-violet-400 hover:shadow-lg active:scale-95 shadow-sm"
      }`}
    >
      <div className="text-3xl mb-1">{word.emoji}</div>
      <div
        className={`text-lg font-black tracking-wide ${
          done ? "text-green-600" : "text-violet-800"
        }`}
      >
        {word.word}
      </div>
      {done && (
        <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
          ✓
        </div>
      )}
      {!done && (
        <div className="text-xs text-violet-400 font-semibold mt-1">
          tap when said ▸
        </div>
      )}
    </button>
  );
}

// ─── Step Renders ────────────────────────────────────────────────────────────

function StepIntro({
  step,
  dayTitle,
  weekEmoji,
  weekGradient,
  onNext,
}: {
  step: ExerciseStep;
  dayTitle: string;
  weekEmoji: string;
  weekGradient: string;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center animate-slide-up">
      <div
        className="w-full rounded-3xl p-8 text-white mb-6 shadow-2xl"
        style={{ background: `linear-gradient(135deg, ${weekGradient})` }}
      >
        <div className="text-6xl mb-4 animate-float inline-block">{weekEmoji}</div>
        <h1 className="text-3xl font-black mb-2">{step.title || dayTitle}</h1>
        <p className="text-white/90 text-lg leading-relaxed font-semibold">
          {step.content}
        </p>
      </div>
      <button
        onClick={onNext}
        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-black text-xl py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
      >
        Let&apos;s go! 🚀
      </button>
    </div>
  );
}

function StepLesson({
  step,
  onNext,
}: {
  step: ExerciseStep;
  onNext: () => void;
}) {
  return (
    <div className="animate-slide-up">
      <div className="bg-white rounded-3xl shadow-lg border border-violet-100 p-6 mb-4">
        <h2 className="text-2xl font-black text-violet-800 mb-4">{step.title}</h2>
        {step.content && (
          <p className="text-gray-700 font-semibold leading-relaxed mb-4">{step.content}</p>
        )}
        {step.sections?.map((section, i) => (
          <div key={i} className="mb-4 last:mb-0">
            <div className="font-black text-violet-700 mb-1">{section.heading}</div>
            <div className="text-gray-600 leading-relaxed font-semibold bg-violet-50 rounded-xl p-3">
              {section.body}
            </div>
          </div>
        ))}
        {step.tip && (
          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="text-amber-800 font-bold text-sm leading-relaxed">{step.tip}</p>
          </div>
        )}
      </div>
      <button
        onClick={onNext}
        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-black text-xl py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
      >
        Got it! →
      </button>
    </div>
  );
}

function StepPracticeWords({
  step,
  onNext,
}: {
  step: ExerciseStep;
  onNext: () => void;
}) {
  const [tapped, setTapped] = useState<Set<number>>(new Set());
  const words = step.words ?? [];
  const allDone = tapped.size === words.length;

  return (
    <div className="animate-slide-up">
      <div className="bg-white rounded-3xl shadow-lg border border-violet-100 p-5 mb-4">
        <h2 className="text-xl font-black text-violet-800 mb-1">{step.title}</h2>
        {step.instruction && (
          <p className="text-gray-500 font-semibold text-sm mb-4 leading-relaxed">
            {step.instruction}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          {words.map((word, i) => (
            <WordCard
              key={i}
              word={word}
              done={tapped.has(i)}
              onTap={() => setTapped((prev) => new Set([...prev, i]))}
            />
          ))}
        </div>
      </div>

      <div className="text-center text-sm font-bold text-violet-500 mb-3">
        {tapped.size} / {words.length} words said ⭐
      </div>

      <button
        onClick={onNext}
        disabled={!allDone}
        className={`w-full font-black text-xl py-4 rounded-2xl shadow-lg transition-all ${
          allDone
            ? "bg-green-500 hover:bg-green-600 text-white hover:shadow-xl active:scale-95"
            : "bg-gray-200 text-gray-400 cursor-not-allowed"
        }`}
      >
        {allDone ? "All done! 🎉 Next →" : `Say all ${words.length} words to continue`}
      </button>
    </div>
  );
}

function StepPracticeSentences({
  step,
  onNext,
}: {
  step: ExerciseStep;
  onNext: () => void;
}) {
  const sentences = step.sentences ?? [];
  const [index, setIndex] = useState(0);
  const [said, setSaid] = useState(false);
  const done = index >= sentences.length;

  const handleSaid = () => {
    setSaid(false);
    if (index < sentences.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setIndex(sentences.length); // all done
    }
  };

  if (done) {
    return (
      <div className="animate-slide-up">
        <div className="bg-green-50 border-2 border-green-300 rounded-3xl p-8 text-center mb-4">
          <div className="text-5xl mb-3">🎉</div>
          <h2 className="text-2xl font-black text-green-700">All sentences done!</h2>
          <p className="text-green-600 font-semibold mt-2">You said every one. Incredible!</p>
        </div>
        <button
          onClick={onNext}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-black text-xl py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          Keep going! →
        </button>
      </div>
    );
  }

  return (
    <div className="animate-slide-up">
      <div className="bg-white rounded-3xl shadow-lg border border-violet-100 p-5 mb-4">
        <h2 className="text-xl font-black text-violet-800 mb-1">{step.title}</h2>
        {step.instruction && (
          <p className="text-gray-500 font-semibold text-sm mb-4">{step.instruction}</p>
        )}

        {/* Progress dots */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {sentences.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full flex-1 min-w-4 transition-all ${
                i < index
                  ? "bg-green-400"
                  : i === index
                  ? "bg-violet-500"
                  : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        <div className="bg-violet-50 rounded-2xl p-6 text-center">
          <div className="text-lg font-black text-violet-800 leading-relaxed">
            {sentences[index]}
          </div>
        </div>

        <div className="text-center mt-3 text-xs text-gray-400 font-semibold">
          {index + 1} of {sentences.length}
        </div>
      </div>

      <button
        onClick={handleSaid}
        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-black text-xl py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
      >
        {index < sentences.length - 1 ? "I said it! → Next" : "I said it! 🎉 Done!"}
      </button>
    </div>
  );
}

function StepRate({
  step,
  onNext,
}: {
  step: ExerciseStep;
  onNext: (stars: number) => void;
}) {
  const [stars, setStars] = useState(0);
  return (
    <div className="animate-slide-up">
      <div className="bg-white rounded-3xl shadow-lg border border-violet-100 p-6 mb-4 text-center">
        <h2 className="text-2xl font-black text-violet-800 mb-2">{step.title}</h2>
        <p className="text-gray-500 font-semibold mb-6">
          Tap the stars to rate how you did today!
        </p>
        <StarRating value={stars} onChange={setStars} />
      </div>
      <button
        onClick={() => onNext(stars)}
        disabled={stars === 0}
        className={`w-full font-black text-xl py-4 rounded-2xl shadow-lg transition-all ${
          stars > 0
            ? "bg-violet-600 hover:bg-violet-700 text-white hover:shadow-xl active:scale-95"
            : "bg-gray-200 text-gray-400 cursor-not-allowed"
        }`}
      >
        {stars > 0 ? "Save my stars! →" : "Tap a star first ⭐"}
      </button>
    </div>
  );
}

function StepComplete({
  step,
  stars,
  dayNumber,
  weekEmoji,
  badgeName,
  isWeekEnd,
  onGoHome,
}: {
  step: ExerciseStep;
  stars: number;
  dayNumber: number;
  weekEmoji: string;
  badgeName: string;
  isWeekEnd: boolean;
  onGoHome: () => void;
}) {
  const [showConfetti, setShowConfetti] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="animate-slide-up">
      {showConfetti && <Confetti />}
      <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl shadow-2xl p-8 text-white text-center mb-4">
        <div className="text-6xl mb-4 animate-bounce-slow">{isWeekEnd ? "🏆" : "🌟"}</div>
        <h2 className="text-3xl font-black mb-2">{step.title || "Amazing work!"}</h2>
        <p className="text-white/90 font-semibold leading-relaxed mb-6">{step.content}</p>

        {/* Stars earned */}
        <div className="bg-white/20 rounded-2xl p-4 mb-4">
          <div className="text-sm font-bold text-white/80 mb-2">Stars earned today:</div>
          <div className="flex justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <span
                key={s}
                className={`text-4xl transition-all ${
                  s <= stars ? "animate-star-pop" : "opacity-20"
                }`}
                style={{ animationDelay: `${s * 0.15}s` }}
              >
                ⭐
              </span>
            ))}
          </div>
        </div>

        {isWeekEnd && (
          <div className="bg-white/20 rounded-2xl p-3 mb-4">
            <div className="text-sm font-bold text-white/80">Badge Unlocked!</div>
            <div className="text-2xl font-black">
              {weekEmoji} {badgeName}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onGoHome}
        className="w-full bg-white hover:bg-gray-50 text-violet-700 font-black text-xl py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 border-2 border-violet-200"
      >
        🏠 Back to Home
      </button>
    </div>
  );
}

// ─── Main Exercise Page ───────────────────────────────────────────────────────

export default function DayPage() {
  const params = useParams();
  const router = useRouter();
  const dayNumber = parseInt(params.dayId as string, 10);

  const [progress, setProgress] = useState<AppProgress>({ completedDays: {} });
  const [mounted, setMounted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [earnedStars, setEarnedStars] = useState(0);

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setMounted(true);
  }, []);

  const day = getDay(dayNumber);
  const week = day ? getWeek(day.weekNumber) : undefined;

  const handleNext = useCallback(
    (stars?: number) => {
      if (!day) return;
      const currentStep = day.steps[stepIndex];

      if (currentStep.type === "rate" && stars !== undefined) {
        setEarnedStars(stars);
        const updated = completeDay(dayNumber, stars);
        setProgress(updated);
      }

      if (stepIndex < day.steps.length - 1) {
        setStepIndex((i) => i + 1);
      }
    },
    [day, stepIndex, dayNumber]
  );

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-violet-50">
        <div className="text-4xl animate-bounce">🐍</div>
      </div>
    );
  }

  if (!day || !week) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-violet-50 p-6">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h1 className="text-2xl font-black text-violet-800 mb-2">Day not found!</h1>
          <button
            onClick={() => router.push("/")}
            className="bg-violet-600 text-white font-bold px-6 py-3 rounded-xl mt-4"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (!isDayUnlocked(progress, dayNumber)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-violet-50 p-6">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-2xl font-black text-violet-800 mb-2">Day {dayNumber} is locked!</h1>
          <p className="text-gray-500 font-semibold mb-4">
            Complete Day {dayNumber - 1} first!
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-violet-600 text-white font-bold px-6 py-3 rounded-xl"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const step = day.steps[stepIndex];
  const totalSteps = day.steps.length;
  const isWeekEnd = day.dayNumber % 5 === 0;
  const progressPercent = Math.round((stepIndex / (totalSteps - 1)) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-pink-50">
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Top bar */}
        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={() => router.push("/")}
            className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-violet-600 font-black hover:bg-violet-50 transition-colors flex-shrink-0"
          >
            ←
          </button>
          <div className="flex-1">
            <div className="text-xs text-violet-500 font-bold">
              Week {week.weekNumber} · Day {day.dayNumber}
            </div>
            <div className="text-sm font-black text-violet-800 leading-tight">{day.title}</div>
          </div>
          <div className="text-sm font-bold text-violet-400">
            {stepIndex + 1}/{totalSteps}
          </div>
        </div>

        {/* Progress bar */}
        <div className="bg-white/60 rounded-full h-2 mb-6 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>

        {/* Step content */}
        <div key={stepIndex}>
          {step.type === "intro" && (
            <StepIntro
              step={step}
              dayTitle={day.title}
              weekEmoji={week.emoji}
              weekGradient={`${week.gradientFrom}, ${week.gradientTo}`}
              onNext={handleNext}
            />
          )}
          {step.type === "lesson" && (
            <StepLesson step={step} onNext={handleNext} />
          )}
          {step.type === "practice_words" && (
            <StepPracticeWords step={step} onNext={handleNext} />
          )}
          {step.type === "practice_sentences" && (
            <StepPracticeSentences step={step} onNext={handleNext} />
          )}
          {step.type === "rate" && (
            <StepRate step={step} onNext={handleNext} />
          )}
          {step.type === "complete" && (
            <StepComplete
              step={step}
              stars={earnedStars}
              dayNumber={dayNumber}
              weekEmoji={week.emoji}
              badgeName={week.badgeName}
              isWeekEnd={isWeekEnd}
              onGoHome={() => router.push("/")}
            />
          )}
        </div>
      </div>
    </div>
  );
}
