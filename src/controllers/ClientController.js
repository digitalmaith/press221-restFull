// src/controllers/ClientController.js
import { BaseController } from "./BaseController.js";
import { ClientService } from "../services/ClientService.js";
import { LinkFactory } from "../utils/LinkFactory.js";

export class ClientController extends BaseController {
  constructor() {
    super(new ClientService(), {
      item:       (req, id)  => LinkFactory.clientLinks(req, id),
      collection: (req)      => LinkFactory.clientsCollectionLinks(req),
    });
  }
}
