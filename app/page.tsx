"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

type Personality = "zen" | "owl" | "health" | "pragmatist";

interface Answer {
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface Result {
  name: string;
  coffee: string;
  tagline: string;
  description: string;
  image: string;
}

const questions: Question[] = [
  {
    question: "Pick a classic movie genre:",
    answers: [
      { text: "Art house / indie film", personality: "zen" },
      { text: "Sci-fi or horror — the weirder the better", personality: "owl" },
      { text: "Action or sports movie", personality: "health" },
      { text: "A reliable comedy — no surprises needed", personality: "pragmatist" },
    ],
  },
  {
    question: "Which Netflix binge is your vibe?",
    answers: [
      { text: "A quiet nature documentary", personality: "zen" },
      { text: "A dark thriller you watch at 2am", personality: "owl" },
      { text: "A fitness or adventure reality show", personality: "health" },
      { text: "Whatever's trending — no time to browse", personality: "pragmatist" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Telekinesis — move things with your mind", personality: "zen" },
      { text: "Night vision — own the dark", personality: "owl" },
      { text: "Super speed — always on the move", personality: "health" },
      { text: "Time control — get everything done", personality: "pragmatist" },
    ],
  },
  {
    question: "Your ideal vacation?",
    answers: [
      { text: "A silent meditation retreat in the mountains", personality: "zen" },
      { text: "Tokyo at midnight — neon lights, street food", personality: "owl" },
      { text: "Hiking the Appalachian Trail", personality: "health" },
      { text: "A well-planned city tour, max efficiency", personality: "pragmatist" },
    ],
  },
  {
    question: "Pick a fictional character:",
    answers: [
      { text: "Yoda — patience and wisdom", personality: "zen" },
      { text: "Batman — rules the night", personality: "owl" },
      { text: "Captain America — peak human performance", personality: "health" },
      { text: "Ron Swanson — get it done, no nonsense", personality: "pragmatist" },
    ],
  },
];

const results: Record<Personality, Result> = {
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    description:
      "You find beauty in simplicity. While others chase complexity, you know that the best things in life are pure and uncluttered. Your coffee should be the same — no frills, no fuss, just perfectly crafted beans and hot water.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
  },
  owl: {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional.",
    description:
      "The world gets interesting after dark, and you're always there for it. Late-night deep dives, 2am inspiration, sunrise from the wrong side — you need a coffee that keeps up with your nocturnal ambitions.",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop",
  },
  health: {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip.",
    description:
      "You treat your body like a temple and your coffee is no exception. Clean energy, plant-based options, and something that fuels your next adventure without the guilt. You've probably already worked out today.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
  },
  pragmatist: {
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work.",
    description:
      "You don't have time for a 12-step pour-over ritual. Life moves fast, and you need coffee that keeps pace. Large, strong, and ready now — because you've got things to do.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
  },
};

function useFireworks() {
  useEffect(() => {
    const colors = ["#d4a574", "#e0b88a", "#f5d5a0", "#c4956a", "#faf5f0", "#ff9f5a"];

    // First burst
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { x: 0.3, y: 0.4 },
      colors,
    });

    // Second burst
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { x: 0.7, y: 0.35 },
        colors,
      });
    }, 300);

    // Third burst
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 120,
        origin: { x: 0.5, y: 0.3 },
        colors,
      });
    }, 600);
  }, []);
}

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (personality: Personality, index: number) => {
    setSelectedAnswer(index);
    const newAnswers = [...answers, personality];

    setTimeout(() => {
      setSelectedAnswer(null);
      if (currentQuestion < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setAnswers(newAnswers);
        setScreen("result");
      }
    }, 400);
  };

  const getResult = (): Result => {
    const counts: Record<Personality, number> = { zen: 0, owl: 0, health: 0, pragmatist: 0 };
    const order: Personality[] = [];

    answers.forEach((a) => {
      if (counts[a] === 0) order.push(a);
      counts[a]++;
    });

    let maxCount = 0;
    let winner: Personality = order[0];
    for (const p of order) {
      if (counts[p] > maxCount) {
        maxCount = counts[p];
        winner = p;
      }
    }

    return results[winner];
  };

  const handleRetake = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--background)" }}>
        <div className="w-full max-w-lg text-center">
          <p
            className="mb-6 text-sm font-medium tracking-[0.25em] uppercase"
            style={{ color: "var(--muted)" }}
          >
            Basecamp Coffee
          </p>
          <h1
            className="mb-4 text-5xl font-bold leading-tight tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            What&apos;s Your Coffee
            <br />
            <span style={{ color: "var(--accent)" }}>Personality?</span>
          </h1>
          <p className="mb-10 text-lg" style={{ color: "var(--muted)" }}>
            Answer 5 quick questions. Discover your perfect brew.
          </p>
          <button
            onClick={handleStart}
            className="rounded-lg px-10 py-4 text-lg font-semibold transition-all duration-200 hover:scale-105 cursor-pointer"
            style={{
              background: "var(--accent)",
              color: "var(--background)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
          >
            Start the Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion) / questions.length) * 100;

    return (
      <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--background)" }}>
        <div className="w-full max-w-lg">
          {/* Progress bar */}
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="mb-10 h-1 w-full overflow-hidden rounded-full" style={{ background: "var(--card-border)" }}>
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                background: "var(--accent)",
              }}
            />
          </div>

          {/* Question */}
          <h2
            className="mb-8 text-3xl font-bold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            {q.question}
          </h2>

          {/* Answers */}
          <div className="flex flex-col gap-3">
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality, i)}
                className="w-full rounded-xl px-6 py-4 text-left text-base font-medium transition-all duration-200 cursor-pointer"
                style={{
                  background: selectedAnswer === i ? "var(--accent)" : "var(--card-bg)",
                  border: `1px solid ${selectedAnswer === i ? "var(--accent)" : "var(--card-border)"}`,
                  color: selectedAnswer === i ? "var(--background)" : "var(--foreground)",
                }}
                onMouseEnter={(e) => {
                  if (selectedAnswer !== i) {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.background = "#1f1a16";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedAnswer !== i) {
                    e.currentTarget.style.borderColor = "var(--card-border)";
                    e.currentTarget.style.background = "var(--card-bg)";
                  }
                }}
              >
                {answer.text}
              </button>
            ))}
          </div>

          {/* Branding */}
          <p
            className="mt-10 text-center text-xs tracking-[0.2em] uppercase"
            style={{ color: "var(--card-border)" }}
          >
            Basecamp Coffee
          </p>
        </div>
      </div>
    );
  }

  // Result Screen
  return <ResultScreen getResult={getResult} onRetake={handleRetake} />;
}

function ResultScreen({ getResult, onRetake }: { getResult: () => Result; onRetake: () => void }) {
  useFireworks();
  const result = getResult();

  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--background)" }}>
      <div className="w-full max-w-lg text-center">
        <p
          className="mb-4 text-sm font-medium tracking-[0.25em] uppercase"
          style={{ color: "var(--muted)" }}
        >
          Your result
        </p>
        <h1
          className="mb-2 text-5xl font-bold tracking-tight"
          style={{ color: "var(--accent)" }}
        >
          {result.name}
        </h1>
        <p
          className="mb-8 text-xl italic"
          style={{ color: "var(--muted)" }}
        >
          &ldquo;{result.tagline}&rdquo;
        </p>

        {/* Coffee image */}
        <div className="mb-8 overflow-hidden rounded-xl">
          <img
            src={result.image}
            alt={result.coffee}
            className="w-full h-48 object-cover"
          />
        </div>

        <div
          className="mb-8 rounded-xl p-8 text-left"
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
          }}
        >
          <p
            className="mb-1 text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: "var(--muted)" }}
          >
            Your perfect brew
          </p>
          <p
            className="mb-4 text-2xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            {result.coffee}
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {result.description}
          </p>
        </div>

        <button
          onClick={onRetake}
          className="rounded-lg px-8 py-3 text-base font-semibold transition-all duration-200 hover:scale-105 cursor-pointer"
          style={{
            background: "var(--accent)",
            color: "var(--background)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
        >
          Retake Quiz
        </button>

        <p
          className="mt-10 text-xs tracking-[0.2em] uppercase"
          style={{ color: "var(--card-border)" }}
        >
          Basecamp Coffee
        </p>
      </div>
    </div>
  );
}
