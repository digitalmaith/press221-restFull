// src/routes/depot.routes.js
import { Router } from "express";
import { DepotController } from "../controllers/DepotController.js";
import { ValidateMiddleware } from "../middlewares/ValidateMiddleware.js";
import { DepotValidator } from "../validators/DepotValidator.js";

const router = Router();
const controller = new DepotController();

router.get("/",    controller.getAll);
router.get("/:id", controller.getById);
router.post("/",   ValidateMiddleware.body(DepotValidator.create), controller.create);
router.patch("/:id/statut", ValidateMiddleware.body(DepotValidator.updateStatut), controller.updateStatut);

export default router;
