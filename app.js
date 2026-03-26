import "./src/database/index.js";
import e from "express";
import { config } from "dotenv";
import homeRoutes from "./src/routes/homeRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import tokenRoutes from "./src/routes/tokenRoutes.js";
import alunoRoutes from "./src/routes/alunoRoutes.js";
import fotoRoutes from "./src/routes/fotoRoutes.js";

config();
class App {
  constructor() {
    this.app = e();
    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(e.urlencoded({ extended: true }));
    this.app.use(e.json());
  }

  routes() {
    this.app.use(homeRoutes);
    this.app.use("/alunos/", alunoRoutes);
    this.app.use("/users/", userRoutes);
    this.app.use("/tokens/", tokenRoutes);
    this.app.use("/fotos/", fotoRoutes);
  }
}

export default new App().app;
