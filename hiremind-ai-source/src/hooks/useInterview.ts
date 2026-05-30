"use client";

import { useState, useCallback } from "react";
import type {
  InterviewSession,
  InterviewQuestion,
  AnswerFeedback,
  InterviewType,
} from "@/services/interviewService";
import {
  generateInterview,
  evaluateAnswer,
  getNextQuestion,
} from "@/services/interviewService";

interface UseInterviewReturn {
  session: InterviewSession | null;
  currentQuestion: InterviewQuestion | null;
  feedback: AnswerFeedback | null;
  isGenerating: boolean;
  isEvaluating: boolean;
  startInterview: (role: string, type: InterviewType) => void;
  submitAnswer: (answer: string) => Promise<void>;
  nextQuestion: () => void;
  reset: () => void;
}

export function useInterview(): UseInterviewReturn {
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [currentQuestion, setCurrentQuestion] =
    useState<InterviewQuestion | null>(null);
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const startInterview = useCallback((role: string, type: InterviewType) => {
    setIsGenerating(true);
    try {
      const newSession = generateInterview(role, type);
      setSession(newSession);
      const firstQuestion = getNextQuestion(newSession);
      setCurrentQuestion(firstQuestion);
      setFeedback(null);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const submitAnswer = useCallback(
    async (answer: string) => {
      if (!currentQuestion) return;
      setIsEvaluating(true);
      try {
        const result = evaluateAnswer(currentQuestion, answer);
        setFeedback(result);
      } finally {
        setIsEvaluating(false);
      }
    },
    [currentQuestion]
  );

  const nextQuestion = useCallback(() => {
    if (!session) return;
    const next = getNextQuestion(session);
    setCurrentQuestion(next);
    setFeedback(null);
  }, [session]);

  const reset = useCallback(() => {
    setSession(null);
    setCurrentQuestion(null);
    setFeedback(null);
  }, []);

  return {
    session,
    currentQuestion,
    feedback,
    isGenerating,
    isEvaluating,
    startInterview,
    submitAnswer,
    nextQuestion,
    reset,
  };
}