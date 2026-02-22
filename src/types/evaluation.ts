export type Operation = "add" | "sub" | "mul" | "div";

export interface EvaluationInput {
  value1: number;
  value2: number;
  operation: Operation;
}

export interface EvaluationRecord extends EvaluationInput {
  id: number;
  result: number;
  created_at: string;
}
