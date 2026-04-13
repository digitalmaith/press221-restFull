// src/routes/client.routes.js
import { Router } from "express";
import { ClientController } from "../controllers/ClientController.js";
import { ValidateMiddleware } from "../middlewares/ValidateMiddleware.js";
import { ClientValidator } from "../validators/ClientValidator.js";

const router = Router();
const controller = new ClientController();

router.get("/",    controller.getAll);
router.get("/:id", controller.getById);
router.post("/",   ValidateMiddleware.body(ClientValidator.create), controller.create);
router.put("/:id", ValidateMiddleware.body(ClientValidator.update), controller.update);
router.delete("/:id", controller.delete);

export default router;
