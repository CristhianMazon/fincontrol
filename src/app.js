import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import csrf from "csurf";
import session from "express-session";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import sequelize from "./config/db.js";

dotenv.config();
const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);
app.use(csrf({ cookie: true }));

app.use("/auth", authRoutes);
app.use("/transactions", transactionRoutes);

await sequelize.sync({ alter: true });

export default app;
