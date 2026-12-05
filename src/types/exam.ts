export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface ExamQuestion {
  number: number;
  prompt: string;
  options: Record<OptionKey, string>;
}

export interface QuestionGroup {
  id: string;
  title: string;
  shortTitle?: string;
  instruction: string;
  passageTitle?: string;
  passage?: string;
  sourceNote?: string;
  questions: ExamQuestion[];
}

export interface ExamSection {
  id: 'listening' | 'reading';
  key: 'listening' | 'reading';
  title: string;
  shortLabel: string;
  questionCount: number;
  startQuestion: number;
  endQuestion: number;
  groups: QuestionGroup[];
}

export interface QuestionExplanation {
  correctAnswer: OptionKey;
  explanationVi: string;
  wrongOptionsVi: Partial<Record<OptionKey, string>>;
  evidenceQuote: string;
  isAudioEvidence?: boolean;
}

export interface VocabItem {
  id: string;
  term: string;
  ipa: string;
  partOfSpeech: string;
  meaningVi: string;
  collocations: string[];
  exampleEn: string;
  exampleVi: string;
  questionRef: string;
}

export interface VocabMatchItem {
  id: string;
  term: string;
  meaningVi: string;
}

export interface VocabFillItem {
  id: string;
  sentenceWithBlank: string;
  hintVi: string;
  answer: string;
  acceptedAnswers?: string[];
}

export interface VocabMcqItem {
  id: string;
  prompt: string;
  options: Record<OptionKey, string>;
  correctAnswer: OptionKey;
  explanationVi: string;
}

export interface VocabExercises {
  matching: VocabMatchItem[];
  fillInBlank: VocabFillItem[];
  multipleChoice: VocabMcqItem[];
}

export interface GrammarPoint {
  id: string;
  title: string;
  formula: string;
  usageVi: string;
  examSentence: string;
  questionRef: string;
  commonMistakesVi: string;
}

export interface ReadingFlowParagraph {
  id: string;
  label: string;
  englishFlow: string;
  vietnameseExplain: string;
  /** Sử dụng cú pháp [[từ khóa]] để tự động tạo ô trống khi bật chế độ ẩn từ khóa */
  clozeEnglish: string;
}

export interface ReadingFlowMap {
  id: string;
  title: string;
  questionRange: string;
  paragraphs: ReadingFlowParagraph[];
}

export interface ListeningTranscriptLine {
  speaker: string;
  text: string;
}

export interface ListeningTranscriptPart {
  id: string;
  title: string;
  questionRange: string;
  lines: ListeningTranscriptLine[];
}

export interface ExamData {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  durationMinutes: number;
  totalQuestions: number;
  listeningCount: number;
  readingCount: number;
  audioUrl: string;
  hasOfficialTranscript: boolean;
  answerKeyNote: string;
  listeningTranscripts?: ListeningTranscriptPart[];
  sections: ExamSection[];
  explanations: Record<number, QuestionExplanation>;
  vocabulary: VocabItem[];
  vocabExercises: VocabExercises;
  grammar: GrammarPoint[];
  readingFlows: ReadingFlowMap[];
}

export interface ExamDraft {
  examId: string;
  studentName: string;
  studentClass: string;
  startedAt: number;
  endAt: number;
  answers: Record<string, OptionKey>;
  flagged: number[];
  activeSectionId: 'listening' | 'reading';
  activeGroupId: string;
  audioTime: number;
  updatedAt: number;
}

export interface SectionScore {
  sectionId: 'listening' | 'reading';
  title: string;
  correct: number;
  total: number;
  answered: number;
  unanswered: number;
}

export interface QuestionGradeResult {
  number: number;
  sectionId: 'listening' | 'reading';
  studentAnswer: OptionKey | '';
  correctAnswer: OptionKey;
  isCorrect: boolean;
}

export type AppsScriptStatus = 'sending' | 'sent' | 'failed';

export interface PracticeProgressScore {
  correct: number;
  total: number;
}

export interface SubmissionResult {
  submissionId: string;
  submissionCode: string;
  examId: string;
  examTitle: string;
  examShortTitle: string;
  studentName: string;
  studentClass: string;
  submittedAt: string;
  elapsedMinutes: number;
  totalScore: number;
  totalQuestions: number;
  sectionScores: SectionScore[];
  questionResults: QuestionGradeResult[];
  resultString: string;
  appsScriptStatus: AppsScriptStatus;
  appsScriptErrorCode?: string;
  appsScriptErrorMessage?: string;
  vocabScore?: PracticeProgressScore;
  readingFlowScore?: PracticeProgressScore;
}
