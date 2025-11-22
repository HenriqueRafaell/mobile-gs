export interface Assessment {
  id: string;
  questions: Question[];
  category: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface AssessmentResult {
  score: number;
  totalQuestions: number;
  recommendations: string[];
}