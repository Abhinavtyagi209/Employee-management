import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";

import UserRouter from "./routes/User.js";
import employee from "./routes/Employee.js";
import dashboard from "./routes/Dashboard.js";
import emp from "./routes/EmployeeDashboard.js";
import meetingRoutes from "./routes/Meeting.js";
import notifications from "./routes/notifications.js"; 
import settingsRoutes from "./routes/Setting.js";
import feedbackRoutes from "./routes/feedbackroute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());

app.use("/api1", settingsRoutes);
app.use("/user", UserRouter);
app.use("/employee", employee);
app.use("/dashboard", dashboard);
app.use("/emp", emp);
app.use("/api/meetings", meetingRoutes);
app.use("/api/notifications", notifications);
app.use("/api/feedback", feedbackRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});