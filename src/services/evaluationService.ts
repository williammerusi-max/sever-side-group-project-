import { EvaluationInput } from "../types/evaluation";

export function calculateResult(input: EvaluationInput): number {
  const { value1, value2, operation } = input;

  switch (operation) {
    case "add":
      return value1 + value2;
    case "sub":
      return value1 - value2;
    case "mul":
      return value1 * value2;
    case "div":
      if (value2 === 0) {
        throw new Error("Division by zero");
      }
      return value1 / value2;
  }
}
