import express from "express";
import type { Response, Request } from "express";
import dotenv from "dotenv";
dotenv.config();
import { testConnection } from "./database/testconnection";
import authRouter from "./routers/auth";
import productRouter from "./routers/product";
import { ErrorHandler } from "./middlewares/error_handler";
import { authentication } from "./middlewares/authentication";
import { Profile } from "./controllers/auth";
import corsMiddleware from "./Utils/cors";

const app = express();
const PORT = process.env.PORT || 3000;

testConnection();

app.use(express.json());
app.use(express.urlencoded());
app.use(corsMiddleware);

app.use("/auth", authRouter);
app.use("/product", productRouter);
app.use("/profile", authentication, Profile);
app.get("/", (req: Request, res: Response) => {
  res.send("hello world");
});

app.use(ErrorHandler);
app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
