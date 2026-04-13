// src/controllers/EmployeController.js
import { BaseController } from "./BaseController.js";
import { EmployeService } from "../services/EmployeService.js";
import { LinkFactory } from "../utils/LinkFactory.js";

export class EmployeController extends BaseController {
  constructor() {
    super(new EmployeService(), {
      item:       (req, id)       => LinkFactory.employeLinks(req, id),
      collection: (req)           => LinkFactory.employesCollectionLinks(req),
    });
  }
}
