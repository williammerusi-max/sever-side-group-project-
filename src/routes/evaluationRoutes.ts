import { Router } from "express";
import { createEvaluation, listEvaluations } from "../controllers/evaluationController";

export const evaluationRouter = Router();

evaluationRouter.post("/evaluations", createEvaluation);
evaluationRouter.get("/evaluations", listEvaluations);
