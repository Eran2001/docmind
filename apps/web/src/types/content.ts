export interface Step {
  number: string;
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Detail {
  title: string;
  text: string;
}

export interface StackNode {
  name: string;
  role: string;
  tech: string;
}

export interface EvalScore {
  label: string;
  value: string;
  change: string;
  isUp: boolean;
}
