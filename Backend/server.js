import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";

// ✅ ROUTES
import UserRouter from "./routes/User.js";
import employee from "./routes/Employee.js";
import dashboard from "./routes/Dashboard.js";
import emp from "./routes/EmployeeDashboard.js";
import meetingRoutes from "./routes/Meeting.js";
import notifications from "./routes/notifications.js";
import settingsRoutes from "./routes/Setting.js";
import feedbackRoutes from "./routes/feedbackroute.js";
import { Server } from "socket.io";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ CREATE HTTP SERVER (IMPORTANT FOR SOCKET)
const server = http.createServer(app);

// ✅ SOCKET.IO SETUP
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// ✅ STORE ONLINE USERS
global.onlineUsers = new Map();





// 🔥 SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId);
    console.log("User joined room:", userId);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
app.set("io", io);
// ✅ MIDDLEWARE
app.use(cookieParser());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ DB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ ROUTES
app.use("/api1", settingsRoutes);
app.use("/user", UserRouter);
app.use("/employee", employee);
app.use("/dashboard", dashboard);
app.use("/emp", emp);
app.use("/api/meetings", meetingRoutes);
app.use("/api/notifications", notifications);
app.use("/api/feedback", feedbackRoutes);

// ✅ START SERVER (IMPORTANT: server.listen NOT app.listen)
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});