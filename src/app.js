import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});

import express, { urlencoded } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

const corsOptions = {
  origin: process.env.CORS_ORIGIN,
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "20kb" }));
app.use(urlencoded({ extended: true, limit: "20kb" }));
app.use(cookieParser());
app.use(express.static("public"));

//importing Routes
import userRoute from "./routes/user.routes.js";
import companyRoute from "./routes/company.routes.js";
import visitRoute from './routes/visit.routes.js'
import dashboardRoute from './routes/dashboard.routes.js'
// import historyRoute from './routes/history.routes.js'

app.use("/api/v1/user", userRoute);
app.use("/api/v1/user/company", companyRoute);
app.use('/api/v1/user/company/visit', visitRoute);
app.use('/api/v1/user/dashboard', dashboardRoute);
// app.use('/api/v1/user/dashboard', historyRoute);
export { app };
