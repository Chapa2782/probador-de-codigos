
export interface Question {
  id: number;
  title: string;
  description: string;
  template: string;
}

export interface EvaluationResult {
  isCorrect: boolean;
  score: number;
  feedback: string;
  correctedCode: string;
}

export interface UserAnswer {
  code: string;
  evaluation: EvaluationResult | null;
}
