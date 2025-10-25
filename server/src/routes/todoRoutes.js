import {createTodo, getTodo} from "../controllers/todoController.js"
import express from "express"
import { authenticate } from "../middleware/auth.js";

const router = express.Router()

router.use(authenticate);

router.get('/list', getTodo)
router.post('/create', createTodo)

export default router