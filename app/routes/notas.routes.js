const notasController = require("../controllers/notas.controller");

module.exports = (app) => {
  let router = require("express").Router();

    router.post("/", notasController.createNota);
    router.get("/", notasController.findAll);
    router.get("/:id", notasController.findNota);
    router.put("/:id", notasController.updateNota);
    router.delete("/:id", notasController.deleteNota);

    app.use("/api/notas", router);
};
