"use client";

import { useState } from "react";
import { HomePage } from "@/components/lsti/home-page";
import { QuizPage } from "@/components/lsti/quiz-page";
import { ResultPage } from "@/components/lsti/result-page";
import { calculateResult } from "@/lib/lsti-data";

type Page = "home" | "quiz" | "result";

export default function LSTITest() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [resultCode, setResultCode] = useState<string>("");

  const handleStart = () => {
    setCurrentPage("quiz");
  };

  const handleSubmit = (answers: Record<number, number>) => {
    const code = calculateResult(answers);
    setResultCode(code);
    setCurrentPage("result");
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRestart = () => {
    setResultCode("");
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background">
      {currentPage === "home" && <HomePage onStart={handleStart} />}
      {currentPage === "quiz" && <QuizPage onSubmit={handleSubmit} />}
      {currentPage === "result" && (
        <ResultPage resultCode={resultCode} onRestart={handleRestart} />
      )}
    </main>
  );
}
