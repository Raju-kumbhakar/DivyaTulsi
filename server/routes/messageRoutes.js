import express from 'express';
import { protectRoutes } from '../middleware/auth.js';
import { getMessages, getUsersForSidebar, markMesageAsSeen, sendMessage } from '../controllers/messageController.js';

const messageRouter = express.Router();

messageRouter.get("/users",protectRoutes,getUsersForSidebar);
messageRouter.get("/:id",protectRoutes,getMessages);
messageRouter.get("/users",protectRoutes,markMesageAsSeen);
messageRouter.post("/send/:id",protectRoutes , sendMessage)

export default messageRouter;