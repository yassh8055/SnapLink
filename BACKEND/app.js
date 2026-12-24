import express from "express";
import dotenv from "dotenv";

import connectDB from "./src/config/mongo.config.js";
import shortUrlRoutes from "./src/routes/shortUrl.routes.js";
import auth_routes from "./src/routes/auth.routes.js";
import user_routes from "./src/routes/user.route.js";
import { redirectFromShortUrl } from "./src/controller/shortUrl.controller.js";
import { errorHandler } from "./src/utils/errorHandler.js";
import { attachUser } from "./src/utils/attachUser.js";
import cors from "cors"
import cookieParser from "cookie-parser";

dotenv.config({ path: "./.env" });

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use(attachUser);

app.use("/api/user", user_routes);
app.use("/api/auth", auth_routes);
app.use("/api/create", shortUrlRoutes);
app.get("/:id", redirectFromShortUrl);
app.use(errorHandler);




const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
  });
};

startServer();