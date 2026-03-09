
export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  hero: string;
  details: string;
  imageUrl: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}
