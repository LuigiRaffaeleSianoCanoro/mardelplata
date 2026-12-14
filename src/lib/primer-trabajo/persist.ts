"use client";

import { useCallback, useEffect, useState } from "react";
import { runDiagnostic } from "./engine";
import { pickInterviewReadinessScore } from "./hr-quiz";
import type { DiagnosticResult, HrQuizResult } from "./types";
import { read, write } from "./storage";

export function usePrimerTrabajoPersist() {
  const [hydrated, setHydrated] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | undefined>(undefined);
  const [checklistCheckedIds, setChecklistCheckedIds] = useState<string[]>([]);
  const [hrQuizResult, setHrQuizResult] = useState<HrQuizResult | undefined>(undefined);
  const [hrQuizEnResult, setHrQuizEnResult] = useState<HrQuizResult | undefined>(undefined);

  useEffect(() => {
    const p = read();
    setDiagnosticResult(p.diagnosticResult);
    setChecklistCheckedIds(p.checklistCheckedIds);
    setHrQuizResult(p.hrQuizResult);
    setHrQuizEnResult(p.hrQuizEnResult);
    setHydrated(true);
  }, []);

  const saveDiagnostic = useCallback((result: DiagnosticResult) => {
    setDiagnosticResult(result);
    const p = read();
    write({
      schemaVersion: 1,
      diagnosticResult: result,
      checklistCheckedIds: p.checklistCheckedIds,
      hrQuizResult: p.hrQuizResult,
      hrQuizEnResult: p.hrQuizEnResult,
    });
  }, []);

  const saveHrQuiz = useCallback((quiz: HrQuizResult) => {
    setHrQuizResult(quiz);
    const p = read();
    let nextDiagnostic = p.diagnosticResult;
    if (p.diagnosticResult?.answers) {
      nextDiagnostic = runDiagnostic(p.diagnosticResult.answers, { interviewReadinessScore: quiz.score });
      setDiagnosticResult(nextDiagnostic);
    }
    write({
      schemaVersion: 1,
      diagnosticResult: nextDiagnostic,
      checklistCheckedIds: p.checklistCheckedIds,
      hrQuizResult: quiz,
      hrQuizEnResult: p.hrQuizEnResult,
    });
  }, []);

  const saveHrQuizEn = useCallback((quiz: HrQuizResult) => {
    setHrQuizEnResult(quiz);
    const p = read();
    let nextDiagnostic = p.diagnosticResult;
    if (p.diagnosticResult?.answers) {
      nextDiagnostic = runDiagnostic(p.diagnosticResult.answers, { interviewReadinessScore: quiz.score });
      setDiagnosticResult(nextDiagnostic);
    }
    write({
      schemaVersion: 1,
      diagnosticResult: nextDiagnostic,
      checklistCheckedIds: p.checklistCheckedIds,
      hrQuizResult: p.hrQuizResult,
      hrQuizEnResult: quiz,
    });
  }, []);

  const clearHrQuiz = useCallback(() => {
    setHrQuizResult(undefined);
    const p = read();
    let nextDiagnostic = p.diagnosticResult;
    if (p.diagnosticResult?.answers) {
      nextDiagnostic = runDiagnostic(p.diagnosticResult.answers, {
        interviewReadinessScore: p.hrQuizEnResult?.score,
      });
      setDiagnosticResult(nextDiagnostic);
    }
    write({
      schemaVersion: 1,
      diagnosticResult: nextDiagnostic,
      checklistCheckedIds: p.checklistCheckedIds,
      hrQuizEnResult: p.hrQuizEnResult,
    });
  }, []);

  const clearHrQuizEn = useCallback(() => {
    setHrQuizEnResult(undefined);
    const p = read();
    let nextDiagnostic = p.diagnosticResult;
    if (p.diagnosticResult?.answers) {
      nextDiagnostic = runDiagnostic(p.diagnosticResult.answers, {
        interviewReadinessScore: p.hrQuizResult?.score,
      });
      setDiagnosticResult(nextDiagnostic);
    }
    write({
      schemaVersion: 1,
      diagnosticResult: nextDiagnostic,
      checklistCheckedIds: p.checklistCheckedIds,
      hrQuizResult: p.hrQuizResult,
    });
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    setChecklistCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      const p = read();
      write({
        schemaVersion: 1,
        diagnosticResult: p.diagnosticResult,
        checklistCheckedIds: next,
        hrQuizResult: p.hrQuizResult,
        hrQuizEnResult: p.hrQuizEnResult,
      });
      return next;
    });
  }, []);

  const setCheckedIds = useCallback((ids: string[]) => {
    setChecklistCheckedIds(ids);
    const p = read();
    write({
      schemaVersion: 1,
      diagnosticResult: p.diagnosticResult,
      checklistCheckedIds: ids,
      hrQuizResult: p.hrQuizResult,
      hrQuizEnResult: p.hrQuizEnResult,
    });
  }, []);

  return {
    hydrated,
    diagnosticResult,
    checklistCheckedIds,
    hrQuizResult,
    hrQuizEnResult,
    interviewReadinessScore: pickInterviewReadinessScore(hrQuizResult, hrQuizEnResult),
    saveDiagnostic,
    saveHrQuiz,
    saveHrQuizEn,
    clearHrQuiz,
    clearHrQuizEn,
    toggleChecklistItem,
    setCheckedIds,
  };
}
