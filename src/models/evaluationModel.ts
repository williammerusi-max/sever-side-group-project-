import { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "../config/mysql";
import { EvaluationInput, EvaluationRecord } from "../types/evaluation";

type EvaluationRowPacket = EvaluationRecord & RowDataPacket;

export async function insertEvaluation(
  input: EvaluationInput,
  result: number
): Promise<number> {
  const [res] = await db.execute<ResultSetHeader>(
    "INSERT INTO evaluations (value1, value2, operation, result) VALUES (?, ?, ?, ?)",
    [input.value1, input.value2, input.operation, result]
  );

  return res.insertId;
}

export async function getAllEvaluations(): Promise<EvaluationRecord[]> {
  const [rows] = await db.query<EvaluationRowPacket[]>(
    "SELECT id, value1, value2, operation, result, created_at FROM evaluations ORDER BY id DESC"
  );

  return rows;
}
