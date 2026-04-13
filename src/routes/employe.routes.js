// src/routes/employe.routes.js
import { Router } from "express";
import { EmployeController } from "../controllers/EmployeController.js";
import { ValidateMiddleware } from "../middlewares/ValidateMiddleware.js";
import { EmployeValidator } from "../validators/EmployeValidator.js";

const router = Router();
const controller = new EmployeController();

router.get("/",    controller.getAll);
router.get("/:id", controller.getById);
router.post("/",   ValidateMiddleware.body(EmployeValidator.create), controller.create);
router.put("/:id", ValidateMiddleware.body(EmployeValidator.update), controller.update);
router.delete("/:id", controller.delete);

export default router;
