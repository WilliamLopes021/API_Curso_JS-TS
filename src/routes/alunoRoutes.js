import { Router } from "express";
import alunoController from "../controllers/AlunoController.js";
import loginRequired from "../middlewares/loginRequired.js";

const router = Router();

router.get("/", alunoController.index);
router.post("/", alunoController.store);
router.put("/", loginRequired, alunoController.update);
router.delete("/", loginRequired, alunoController.delete);
router.get("/", alunoController.show);

export default router;
