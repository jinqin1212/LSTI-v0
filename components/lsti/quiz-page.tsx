"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { questions } from "@/lib/lsti-data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizPageProps {
  onSubmit: (answers: Record<number, number>) => void;
}

export function QuizPage({ onSubmit }: QuizPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  const handleSelect = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: optionIndex,
    }));

    // 自动跳转到下一题
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion((prev) => prev + 1);
      }, 300);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handleSubmit = () => {
    if (allAnswered) {
      onSubmit(answers);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-2xl border-0 shadow-xl bg-card">
        <CardContent className="p-6 sm:p-8">
          {/* 进度条 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                第 {currentQuestion + 1} / {questions.length} 题
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* 题目 */}
          <div className="mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-foreground leading-relaxed">
              {question.id}. {question.text}
            </h2>
          </div>

          {/* 选项 */}
          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => {
              const isSelected = answers[question.id] === index;
              return (
                <button
                  key={index}
                  onClick={() => handleSelect(index)}
                  className={cn(
                    "w-full text-left p-4 rounded-lg border-2 transition-all duration-200",
                    "hover:border-primary/50 hover:bg-primary/5",
                    isSelected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-background text-foreground"
                  )}
                >
                  <span className="text-sm sm:text-base leading-relaxed">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 导航按钮 */}
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentQuestion === 0}
              className="flex-1 sm:flex-none"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              上一题
            </Button>

            {currentQuestion === questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="flex-1 sm:flex-none"
              >
                提交答案
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={handleNext}
                className="flex-1 sm:flex-none"
              >
                下一题
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>

          {/* 答题进度提示 */}
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              已完成 {Object.keys(answers).length} / {questions.length} 题
              {!allAnswered && currentQuestion === questions.length - 1 && (
                <span className="text-destructive ml-2">
                  （请完成所有题目后提交）
                </span>
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
