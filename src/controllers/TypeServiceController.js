// src/controllers/TypeServiceController.js
import { BaseController } from "./BaseController.js";
import { TypeServiceService } from "../services/TypeServiceService.js";
import { LinkFactory } from "../utils/LinkFactory.js";

export class TypeServiceController extends BaseController {
  constructor() {
    super(new TypeServiceService(), {
      item:       (req, id)  => LinkFactory.serviceLinks(req, id),
      collection: (req)      => LinkFactory.servicesCollectionLinks(req),
    });
  }
}
