import dotenv from "dotenv";
import express from "express";
import cors from 'cors';
import mongoose from "mongoose";
import goodsRouter from "../src/routes/goodRouter"
import path from 'path';
import postRouter from "./routes/postRoutes";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";
import { errors as celebrateErrors } from "celebrate";
import { requestLogger } from "./middlewares/logger";

dotenv.config();
const { PORT = 3000, DB_ADDRESS = "mongodb://127.0.0.1:27017/weblarek"} = process.env;

const app = express();
mongoose.connect(DB_ADDRESS).catch((error) => {console.log(error)});

app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);
app.use("/api", goodsRouter);
app.use("/api", postRouter);
app.use(celebrateErrors());
app.use(errorHandler);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {console.log(`Бэк успешно запущен на порте: ${PORT}`)});