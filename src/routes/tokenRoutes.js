import { Router } from "express";
import tokenController from "../controllers/TokenController.js";
import loginRequired from "../middlewares/loginRequired.js";

const router = Router();

router.post("/", tokenController.store);

export default router;
