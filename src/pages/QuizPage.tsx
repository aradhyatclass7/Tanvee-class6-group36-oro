import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/birds';
import { FeatherMotif } from '../components/FieldGuideArt';

const BEST_SCORE_KEY = 'telangana_birds_quiz_best_v1';

interface QuizAnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
}

export function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_KEY);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed)) setBestScore(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const total = QUIZ_QUESTIONS.length;
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  const handleChoose = (optionIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);
    const correct = optionIdx === currentQuestion.correctIndex;
    if (correct) setScore((prev) => prev + 1);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: optionIdx,
        isCorrect: correct,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      const nextBest = bestScore === null ? score : Math.max(bestScore, score);
      setBestScore(nextBest);
      try {
        window.localStorage.setItem(BEST_SCORE_KEY, String(nextBest));
      } catch {
        // Ignore storage restrictions
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setAnswers([]);
    setFinished(false);
  };

  const getRankMessage = (finalScore: number) => {
    if (finalScore === total) {
      return {
        title: 'Master Telangana Birdwatcher!',
        note: 'Amazing job! You answered every single question correctly—you are ready to guide the whole class.',
      };
    }
    if (finalScore >= 7) {
      return {
        title: 'Sharp-Eyed Naturalist',
        note: 'Wonderful score! You know Telangana’s birds, their foods, and their habitats really well.',
      };
    }
    if (finalScore >= 4) {
      return {
        title: 'Growing Explorer',
        note: 'Nice try! Re-read a couple of bird plates in the Species section and try again to beat your score.',
      };
    }
    return {
      title: 'Curious Beginner',
      note: 'Great first step! Explore the Species page to learn fun facts about all 8 birds, then take another round.',
    };
  };

  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / total) * 100);

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-10">
      <div className="mb-8">
        <p className="text-xs font-mono text-[#1b6b93] tracking-wider mb-1">
          Interactive Knowledge Check
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1e2b22]">
          Telangana Birds Quiz
        </h1>
        <p className="text-base text-[#4b5a4f] mt-2">
          Test what you know about our state bird, wetlands, food habits, and clever bird
          behaviour in 10 quick questions.
        </p>
      </div>

      {/* Progress Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-[#4b5a4f] mb-2 tabular-nums">
          <span>
            {finished ? 'Quiz Complete' : `Question ${currentIndex + 1} of ${total}`}
          </span>
          <span>
            Score: <strong className="text-[#1e2b22]">{score}</strong> / {total}
            {bestScore !== null && ` · Best: ${bestScore}`}
          </span>
        </div>
        <div className="w-full h-2 bg-[#e5decb] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2a5b40] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {!finished ? (
        <section
          key={currentQuestion.id}
          className="card-reveal bg-[#fcfaf4] border border-[#d5ccba] rounded-xl p-6 sm:p-8"
        >
          <p className="text-xs font-mono text-[#a86416] mb-2">
            Topic: {currentQuestion.topic}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1e2b22] leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="mt-6 space-y-3" role="group" aria-label="Quiz options">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isRightOption = idx === currentQuestion.correctIndex;
              const letter = String.fromCharCode(65 + idx);

              let optionStyles =
                'bg-[#fcfaf4] border-[#d5ccba] text-[#1e2b22] hover:border-[#1b6b93] hover:bg-[#f2ece0]';
              if (hasAnswered) {
                if (isRightOption) {
                  optionStyles = 'bg-[#e4f0e7] border-[#2a5b40] text-[#1a3d2a]';
                } else if (isSelected) {
                  optionStyles = 'bg-[#f8e6e3] border-[#9b372c] text-[#6d2219]';
                } else {
                  optionStyles = 'bg-[#f6f2e8] border-[#e2dac8] text-[#6c786f]';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleChoose(idx)}
                  disabled={hasAnswered}
                  className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${optionStyles} ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b6b93]`}
                >
                  <span className="flex items-center gap-3 text-sm sm:text-base font-medium">
                    <span className="font-mono text-xs w-6 h-6 rounded border border-current/25 flex items-center justify-center shrink-0">
                      {letter}
                    </span>
                    <span>{option}</span>
                  </span>

                  {hasAnswered && isRightOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2a5b40] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Correct
                    </span>
                  )}
                  {hasAnswered && isSelected && !isRightOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9b372c] shrink-0">
                      <XCircle className="w-4 h-4" />
                      Incorrect
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback */}
          {hasAnswered && (
            <div
              className={`mt-6 rounded-lg p-4 border fact-fade-in ${
                isCorrect
                  ? 'bg-[#e5f0e7] border-[#b7d3bd] text-[#1d3f2c]'
                  : 'bg-[#f8eae7] border-[#e2bfb9] text-[#64251e]'
              }`}
              role="status"
              aria-live="polite"
            >
              <p className="text-sm font-semibold flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Correct answer!
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 shrink-0" />
                    Not quite right—here is a helpful note:
                  </>
                )}
              </p>
              <p className="text-sm leading-relaxed mt-1.5 text-[#1e2b22]">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-[#e2dac8] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 text-sm text-[#4b5a4f] hover:text-[#1e2b22] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Restart
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!hasAnswered}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md transition-colors ${
                hasAnswered
                  ? 'bg-[#1b6b93] hover:bg-[#13506f] text-[#fcfaf4] cursor-pointer'
                  : 'bg-[#ded8c9] text-[#6c756d] cursor-not-allowed'
              }`}
            >
              {currentIndex + 1 < total ? 'Next Question' : 'See Final Score'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        <section className="card-reveal bg-[#fcfaf4] border border-[#d5ccba] rounded-xl p-6 sm:p-9">
          <div className="text-center pb-7 border-b border-[#e2dac8]">
            <FeatherMotif className="w-12 h-12 text-[#1b6b93] mx-auto mb-3" />
            <p className="text-xs font-mono text-[#2a5b40] tracking-wider">Final Result</p>
            <p className="font-display text-5xl sm:text-6xl font-semibold text-[#1e2b22] mt-2 tabular-nums">
              {score} / {total}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1b6b93] mt-3">
              {getRankMessage(score).title}
            </h2>
            <p className="text-sm sm:text-base text-[#4b5a4f] mt-2 max-w-md mx-auto">
              {getRankMessage(score).note}
            </p>

            <button
              type="button"
              onClick={handleRestart}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#fcfaf4] bg-[#2a5b40] hover:bg-[#204832] rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Restart Quiz
            </button>
          </div>

          {/* Quick Review List */}
          <div className="mt-7">
            <h3 className="font-display text-lg font-semibold text-[#1e2b22] mb-4">
              Review Your Answers
            </h3>
            <ul className="divide-y divide-[#e2dac8]">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const record = answers[idx];
                const ok = record?.isCorrect;
                return (
                  <li key={q.id} className="py-3.5 flex items-start gap-3">
                    <span className="mt-0.5 shrink-0">
                      {ok ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2a5b40]" aria-label="Correct" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#9b372c]" aria-label="Incorrect" />
                      )}
                    </span>
                    <div className="text-sm">
                      <p className="font-medium text-[#1e2b22]">
                        {idx + 1}. {q.question}
                      </p>
                      <p className="text-xs text-[#4b5a4f] mt-1">
                        Answer: <span className="font-medium text-[#2a5b40]">{q.options[q.correctIndex]}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
