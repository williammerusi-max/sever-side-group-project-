import express from "express";
import { evaluationRouter } from "./routes/evaluationRoutes";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

app.use(express.json());

app.use("/api", evaluationRouter);

app.use(errorHandler);
