module.exports = app => {
    const horariosController = require("../controllers/horarios.controller");
    let router = require("express").Router();

    router.post("/", horariosController.createHorario);
    router.get("/", horariosController.findAll);
    router.get("/:id", horariosController.findById);
    router.put("/:id", horariosController.updateHorario);
    router.delete("/:id", horariosController.deleteHorario);

    app.use("/api/horarios", router);
};