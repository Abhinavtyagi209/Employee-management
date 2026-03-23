import express from "express";
import { getNotifications, markAsRead } from "../controller/notification.js";
import auth from "../middleware/userid.js";   


const router = express.Router();


router.get("/", auth , getNotifications);
router.put("/:id/read", markAsRead);

export default router;