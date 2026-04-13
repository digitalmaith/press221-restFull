// src/routes/typeService.routes.js
import { Router } from "express";
import { TypeServiceController } from "../controllers/TypeServiceController.js";
import { ValidateMiddleware } from "../middlewares/ValidateMiddleware.js";
import { TypeServiceValidator } from "../validators/TypeServiceValidator.js";

const router = Router();
const controller = new TypeServiceController();

router.get("/",    controller.getAll);
router.get("/:id", controller.getById);
router.post("/",   ValidateMiddleware.body(TypeServiceValidator.create), controller.create);
router.put("/:id", ValidateMiddleware.body(TypeServiceValidator.update), controller.update);
router.delete("/:id", controller.delete);

export default router;
