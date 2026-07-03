import express from "express";
import cors from "cors";
import router from "./routes/index.js"; 
import { isReqHasBody } from "./utils/reqValidation.js";
import { errorHandler } from "./middleware/error.middleware.js";

export const app = express();

app.use(express.json());

app.use(cors());

app.use(isReqHasBody);

app.use('/database',router);

app.use(errorHandler);