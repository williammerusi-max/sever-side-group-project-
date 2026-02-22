import { Request, Response, NextFunction } from "express";
import { calculateResult } from "../services/evaluationService";
import { insertEvaluation, getAllEvaluations } from "../models/evaluationModel";
import { EvaluationInput, Operation } from "../types/evaluation";

function validateInput(body: unknown): EvaluationInput {
  if (typeof body !== "object" || body === null) {
    throw new Error("Invalid request body");
  }

  const record = body as Record<string, unknown>;

  const value1 = record["value1"];
  const value2 = record["value2"];
  const operation = record["operation"];

  if (typeof value1 !== "number" || Number.isNaN(value1)) {
    throw new Error("value1 must be a number");
  }

  if (typeof value2 !== "number" || Number.isNaN(value2)) {
    throw new Error("value2 must be a number");
  }

  const allowed: readonly Operation[] = ["add", "sub", "mul", "div"] as const;

  if (typeof operation !== "string" || !allowed.includes(operation as Operation)) {
    throw new Error("operation must be one of add|sub|mul|div");
  }

  return {
    value1,
    value2,
    operation: operation as Operation
  };
}

export async function createEvaluation(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = validateInput(req.body as unknown);
    const result = calculateResult(input);
    const id = await insertEvaluation(input, result);

    res.status(201).json({ id, ...input, result });
  } catch (error: unknown) {
    next(error);
  }
}

export async function listEvaluations(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const data = await getAllEvaluations();
    res.json(data);
  } catch (error: unknown) {
    next(error);
  }
}
