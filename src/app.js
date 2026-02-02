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

//importing salesRoutes
import userRoute from "./routes/salesRoutes/user.routes.js";
import companyRoute from "./routes/salesRoutes/company.routes.js";
import visitRoute from "./routes/salesRoutes/visit.routes.js";
import dashboardRoute from "./routes/salesRoutes/dashboard.routes.js";

// importing adminRoutes
import salesTeamRoute from "./routes/adminRoutes/salesTeam.routes.js";
import  companyPageRoute  from "./routes/adminRoutes/companyPage.routes.js";
import companyVisiPageRoute from "./routes/adminRoutes/companyVisitPage.routes.js"
import commonRoute from "./routes/commonRoutes/common.routes.js";
import vendorRoute from "./routes/vendorRoutes/vendor.routes.js"

// salesRoutes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/user/company", companyRoute);
app.use("/api/v1/user/company/visit", visitRoute);
app.use("/api/v1/user/dashboard", dashboardRoute);

// adminRoutes
app.use("/api/v1/user", salesTeamRoute);
app.use("/api/v1/user", companyPageRoute);
app.use("/api/v1/user", companyVisiPageRoute);

//commonRoutes
app.use("/api/v1/common", commonRoute);

//vendorRoutes
app.use("/api/v1/vendor", vendorRoute);
export { app };
