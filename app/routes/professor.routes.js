module.exports = app => {
    const professorController = require("../controllers/professor.controller.js");
    const upload = require("../middleware/multer"); // ou professorController.uploadMiddleware dependendo da lógica
    let router = require("express").Router();

    // Rotas CRUD
    router.post("/", professorController.createProfessor);
    router.get("/", professorController.findAll);
    router.get("/:id", professorController.findById);
    router.put("/:id", professorController.updateProfessor);
    router.delete("/:id", professorController.deleteProfessor);

    // Rotas Arquivos
    router.get('/:id/relatorio', professorController.getRelatorio); 
    router.get('/:id/arquivos', professorController.getArquivos); 
    router.post('/:id/:userType/:fileType/arquivos', professorController.uploadMiddleware, professorController.uploadArquivo); 

    app.use("/api/professores", router);
};