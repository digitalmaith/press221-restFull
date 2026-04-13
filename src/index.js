// src/index.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";

import swaggerConfig from "./config/swagger.js";
import { ErrorHandlerMiddleware } from "./middlewares/ErrorHandlerMiddleware.js";

import employeRoutes    from "./routes/employe.routes.js";
import clientRoutes     from "./routes/client.routes.js";
import typeServiceRoutes from "./routes/typeService.routes.js";
import depotRoutes      from "./routes/depot.routes.js";

class App {
  constructor() {
    this.app  = express();
    this.port = process.env.PORT || 3000;

    this.#initMiddlewares();
    this.#initSwagger();
    this.#initRoutes();
    this.#initErrorHandler();
  }

  #initMiddlewares() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
  }

  #initSwagger() {
    const spec = swaggerConfig.getSpec();

    this.app.use(
      "/api-docs",
      swaggerUi.serve,
      swaggerUi.setup(spec, {
        customSiteTitle: "PRESS 221 — API Docs",
        customCss: `
          .topbar { background-color: #1e40af !important; }
          .topbar-wrapper::after {
            content: "🧺 PRESS 221 — Documentation API";
            color: white;
            font-size: 1.2rem;
            font-weight: 700;
            padding-left: 14px;
          }
        `,
        swaggerOptions: {
          docExpansion: "list",
          filter: true,
          showRequestDuration: true,
        },
      })
    );

    // JSON brut (import Postman / Insomnia)
    this.app.get("/api-docs.json", (req, res) => {
      res.setHeader("Content-Type", "application/json");
      res.send(spec);
    });
  }

  #initRoutes() {
    this.app.use("/api/employes",  employeRoutes);
    this.app.use("/api/clients",   clientRoutes);
    this.app.use("/api/services",  typeServiceRoutes);
    this.app.use("/api/depots",    depotRoutes);

    // Route racine simple
    this.app.get("/", (req, res) => {
      res.json({ success: true, message: "🧺 PRESS 221 API", docs: `http://localhost:${this.port}/api-docs` });
    });

    // Point d'entrée RESTful niveau 3 — HATEOAS discovery
    // Le client n'a besoin de connaître QUE cette URL pour naviguer dans toute l'API
    this.app.get("/api", (req, res) => {
      const base = `${req.protocol}://${req.get("host")}/api`;
      res.json({
        success: true,
        message: "🧺 PRESS 221 — Point d'entrée RESTful (HATEOAS niveau 3)",
        version: "1.0.0",
        _links: [
          { rel: "employes",      href: `${base}/employes`,  method: "GET", title: "Gestion des employés" },
          { rel: "clients",       href: `${base}/clients`,   method: "GET", title: "Gestion des clients" },
          { rel: "services",      href: `${base}/services`,  method: "GET", title: "Types de service" },
          { rel: "depots",        href: `${base}/depots`,    method: "GET", title: "Dépôts de vêtements" },
          { rel: "documentation", href: `http://localhost:${this.port}/api-docs`, method: "GET", title: "Swagger UI" },
        ],
      });
    });

    // 404
    this.app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: `Route '${req.method} ${req.originalUrl}' introuvable`,
      });
    });
  }

  #initErrorHandler() {
    this.app.use(ErrorHandlerMiddleware.handle);
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`\n🧺  PRESS 221 API démarrée`);
      console.log(`📡  Serveur    : http://localhost:${this.port}`);
      console.log(`📖  Swagger UI : http://localhost:${this.port}/api-docs`);
      console.log(`🌍  Env        : ${process.env.NODE_ENV || "development"}\n`);
    });
  }
}

const application = new App();
application.listen();

export default application.app;
