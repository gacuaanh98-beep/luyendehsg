import { useCallback, useEffect, useRef, useState } from 'react';
import { EXAMS, getExamById } from './data/exams/index.ts';
import type { ExamData, ExamDraft, PracticeProgressScore, SubmissionResult } from './types/exam.ts';
import {
  clearExamDraft,
  loadExamDraft,
  loadLastSubmission,
  loadStudentProfile,
  saveExamDraft,
  saveLastSubmission,
  saveStudentProfile,
} from './lib/storage.ts';
import { gradeExamLocally, sendResultViaServer } from './lib/submitResult.ts';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ExamRoom } from './components/ExamRoom.tsx';
import { StudentHome } from './components/StudentHome.tsx';
import { SubmissionResultView } from './components/SubmissionResultView.tsx';

type AppView = 'home' | 'exam' | 'result';

function AppContent() {
  const initialProfile = loadStudentProfile();
  const initialDraft = loadExamDraft();
  const initialLastSubmission = loadLastSubmission();

  // Nếu học sinh vừa tải lại trang giữa lúc đang làm bài -> tự khôi phục vào thẳng phòng thi
  const validInitialDraft =
    initialDraft && getExamById(initialDraft.examId) ? initialDraft : null;

  const [view, setView] = useState<AppView>(validInitialDraft ? 'exam' : 'home');
  const [activeDraft, setActiveDraft] = useState<ExamDraft | null>(validInitialDraft);
  const [savedDraft, setSavedDraft] = useState<ExamDraft | null>(validInitialDraft);
  const [lastSubmission, setLastSubmission] = useState<SubmissionResult | null>(
    initialLastSubmission,
  );
  const [activeSubmission, setActiveSubmission] = useState<SubmissionResult | null>(null);

  const sendingSubmissionIdRef = useRef<string | null>(null);
  const submittedDraftKeyRef = useRef<string | null>(null);

  const dispatchSubmissionToServer = useCallback(async (submission: SubmissionResult) => {
    // Tuyệt đối không gửi trùng nếu đã gửi thành công hoặc đang gửi chính submissionId này
    if (submission.appsScriptStatus === 'sent') return;
    if (sendingSubmissionIdRef.current === submission.submissionId) return;

    sendingSubmissionIdRef.current = submission.submissionId;

    const sendingState: SubmissionResult = {
      ...submission,
      appsScriptStatus: 'sending',
      appsScriptErrorCode: undefined,
      appsScriptErrorMessage: undefined,
    };
    setActiveSubmission((prev) =>
      prev?.submissionId === submission.submissionId ? sendingState : prev,
    );
    setLastSubmission((prev) =>
      prev?.submissionId === submission.submissionId ? sendingState : prev,
    );
    saveLastSubmission(sendingState);

    const outcome = await sendResultViaServer(sendingState);
    sendingSubmissionIdRef.current = null;

    const updateStatus = (prev: SubmissionResult | null): SubmissionResult | null => {
      if (!prev || prev.submissionId !== submission.submissionId) return prev;
      const updated: SubmissionResult = outcome.ok
        ? {
            ...prev,
            appsScriptStatus: 'sent',
            appsScriptErrorCode: undefined,
            appsScriptErrorMessage: undefined,
          }
        : {
            ...prev,
            appsScriptStatus: 'failed',
            appsScriptErrorCode: outcome.errorCode || `HTTP_${outcome.statusCode}`,
            appsScriptErrorMessage: outcome.message,
          };
      saveLastSubmission(updated);
      return updated;
    };

    setActiveSubmission(updateStatus);
    setLastSubmission(updateStatus);
  }, []);

  const handleStartExam = useCallback(
    (exam: ExamData, studentName: string, studentClass: string) => {
      saveStudentProfile(studentName, studentClass);

      const now = Date.now();
      const firstSection = exam.sections[0];
      const firstGroup = firstSection?.groups[0];

      const freshDraft: ExamDraft = {
        examId: exam.id,
        studentName,
        studentClass,
        startedAt: now,
        endAt: now + exam.durationMinutes * 60 * 1000,
        answers: {},
        flagged: [],
        activeSectionId: firstSection?.id ?? 'listening',
        activeGroupId: firstGroup?.id ?? 'l-part-1',
        audioTime: 0,
        updatedAt: now,
      };

      submittedDraftKeyRef.current = null;
      saveExamDraft(freshDraft);
      setActiveDraft(freshDraft);
      setSavedDraft(freshDraft);
      setView('exam');
    },
    [],
  );

  const handleResumeDraft = useCallback((draft: ExamDraft) => {
    if (!getExamById(draft.examId)) return;
    submittedDraftKeyRef.current = null;
    setActiveDraft(draft);
    setView('exam');
  }, []);

  const handleDiscardDraft = useCallback(() => {
    clearExamDraft();
    setSavedDraft(null);
    setActiveDraft(null);
  }, []);

  const handleUpdateDraft = useCallback((updater: (prev: ExamDraft) => ExamDraft) => {
    setActiveDraft((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveExamDraft(next);
      setSavedDraft(next);
      return next;
    });
  }, []);

  const handleSubmitExam = useCallback(
    (_reason: 'manual' | 'timeout') => {
      if (!activeDraft) return;
      const exam = getExamById(activeDraft.examId);
      if (!exam) return;

      // Chống nộp bài 2 lần cho cùng 1 lượt làm bài (ví dụ bấm nút đúng lúc hết giờ)
      const draftKey = `${activeDraft.examId}_${activeDraft.startedAt}`;
      if (submittedDraftKeyRef.current === draftKey) return;
      submittedDraftKeyRef.current = draftKey;

      const graded = gradeExamLocally(exam, activeDraft);

      clearExamDraft();
      setActiveDraft(null);
      setSavedDraft(null);

      saveLastSubmission(graded);
      setActiveSubmission(graded);
      setLastSubmission(graded);
      setView('result');

      void dispatchSubmissionToServer(graded);
    },
    [activeDraft, dispatchSubmissionToServer],
  );

  // Nếu học sinh mở lại trang khi đồng hồ bản nháp đã hết giờ -> tự nộp ngay
  useEffect(() => {
    if (view === 'exam' && activeDraft && activeDraft.endAt <= Date.now()) {
      handleSubmitExam('timeout');
    }
  }, [view, activeDraft, handleSubmitExam]);

  const handleRetrySend = useCallback(() => {
    if (!activeSubmission) return;
    if (activeSubmission.appsScriptStatus === 'sent') return;
    void dispatchSubmissionToServer(activeSubmission);
  }, [activeSubmission, dispatchSubmissionToServer]);

  const handleUpdatePracticeScore = useCallback(
    (field: 'vocabScore' | 'readingFlowScore', score: PracticeProgressScore) => {
      const applyUpdate = (prev: SubmissionResult | null): SubmissionResult | null => {
        if (!prev) return prev;
        const next: SubmissionResult = { ...prev, [field]: score };
        saveLastSubmission(next);
        return next;
      };
      setActiveSubmission(applyUpdate);
      setLastSubmission(applyUpdate);
    },
    [],
  );

  const handleOpenLastSubmission = useCallback(() => {
    if (!lastSubmission) return;
    setActiveSubmission(lastSubmission);
    setView('result');
  }, [lastSubmission]);

  const handleBackHome = useCallback(() => {
    setView('home');
  }, []);

  if (view === 'exam' && activeDraft) {
    const exam = getExamById(activeDraft.examId);
    if (exam) {
      return (
        <ExamRoom
          exam={exam}
          draft={activeDraft}
          onUpdateDraft={handleUpdateDraft}
          onSubmitExam={handleSubmitExam}
        />
      );
    }
  }

  if (view === 'result' && activeSubmission) {
    const exam = getExamById(activeSubmission.examId);
    if (exam) {
      return (
        <SubmissionResultView
          exam={exam}
          submission={activeSubmission}
          onRetrySend={handleRetrySend}
          onUpdatePracticeScore={handleUpdatePracticeScore}
          onBackHome={handleBackHome}
        />
      );
    }
  }

  return (
    <StudentHome
      exams={EXAMS}
      initialName={initialProfile.name}
      initialClass={initialProfile.studentClass}
      savedDraft={savedDraft}
      lastSubmission={lastSubmission}
      onStartExam={handleStartExam}
      onResumeDraft={handleResumeDraft}
      onDiscardDraft={handleDiscardDraft}
      onOpenLastSubmission={handleOpenLastSubmission}
    />
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
