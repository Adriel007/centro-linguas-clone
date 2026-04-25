const db = require("../models");
const Professor = db.professores;
const path = require('path');
const multer = require('multer');
const fs = require('fs');

// CRUD Básico
exports.createProfessor = async (req, res) => {
  try {
    const profData = {
      nm_professor: req.body.nm_professor,
      cd_cpf: req.body.cd_cpf,
      ds_inst: req.body.ds_inst,
      id_usuario: req.body.id_usuario
    };
    const createdProf = await Professor.create(profData);
    res.status(201).send(createdProf);
  } catch (err) {
    res.status(500).send({ erro: err.message || "Erro ao cadastrar professor." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const professores = await Professor.findAll();
    res.send(professores);
  } catch (err) {
    res.status(500).send({ message: err.message || "Erro ao buscar professores." });
  }
};

exports.findById = async (req, res) => {
  try {
    const professor = await Professor.findByPk(req.params.id);
    if (professor) {
      res.send(professor);
    } else {
      res.status(404).send({ message: "Professor não encontrado." });
    }
  } catch (err) {
    res.status(500).send({ message: "Erro ao buscar professor." });
  }
};

exports.updateProfessor = async (req, res) => {
  try {
    const professor = await Professor.findByPk(req.params.id);
    if (!professor) return res.status(404).send({ erro: "Professor não encontrado." });

    await Professor.update(req.body, { where: { id_professor: req.params.id } });
    res.status(200).send(await Professor.findByPk(req.params.id));
  } catch (err) {
    res.status(500).send({ erro: err.message || "Erro ao atualizar professor." });
  }
};

exports.deleteProfessor = async (req, res) => {
  try {
    const professor = await Professor.findByPk(req.params.id);
    if (!professor) return res.status(404).send({ erro: "Professor não encontrado." });

    await Professor.destroy({ where: { id_professor: req.params.id } });
    res.status(200).send({ message: "Professor deletado com sucesso!" });
  } catch (err) {
    res.status(500).send({ erro: err.message || "Erro ao deletar professor." });
  }
};

// Upload de Arquivos
const armazenamento = multer.diskStorage({
	destination: (req, file, cb) => {
		const userType = req.params.userType;
		const fileType = req.params.fileType;
		const dir = `uploads/${userType}/${fileType}`;
		fs.mkdirSync(dir, { recursive: true });
		cb(null, dir);
	},
	filename: (req, file, cb) => {
		cb(null, Date.now() + path.extname(file.originalname));
	}
});

const upload = multer({
	storage: armazenamento,
	limits: { fileSize: 100 * 1024 * 1024 },
	fileFilter: (req, file, cb) => {
		const allowedTypes = /jpeg|jpg|pdf|docx|ppt|zip/;
		const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
		const mimetype = allowedTypes.test(file.mimetype);

		if (ext && mimetype) {
			cb(null, true);
		} else {
			cb(new Error('Esse tipo de arquivo não é permitido.'));
		}
	}
});

const relatorios = {}; 
const arquivosPorProfessor = {}; 

exports.getRelatorio = (req, res) => {
	const { id } = req.params;
	const relatorio = relatorios[id];
	if (!relatorio) {
		return res.status(404).json({ message: 'RELATÓRIO NÃO ENCONTRADO.' });
	}
	res.json(relatorio);
};

exports.getArquivos = (req, res) => {
	const { id } = req.params;
	const arquivo = arquivosPorProfessor[id] || [];
	res.json(arquivo);
};

exports.uploadArquivo = async (req, res) => {
	const { id, userType, fileType } = req.params;
	const arquivo = req.file;

	if (!arquivo) {
		return res.status(400).json({message: 'Nenhum arquivo foi enviado.'}); 
	}
	try {
		const novoArquivo = await db.arquivo.create({
			nome: arquivo.filename,
			tamanho: arquivo.fileSize,
			tipo: arquivo.mimetype,
			data_upload: new Date(),
			usuario_id: id,
			caminho: `uploads/${userType}/${fileType}/${arquivo.filename}`
		});

		res.status(201).json({ message: 'Arquivo enviado com sucesso.', arquivo: novoArquivo });
	} catch (error) { 
		console.error(error);
		res.status(500).json({ message: 'Erro ao salvar o arquivo' });
	}
};

exports.uploadMiddleware = upload.single('file');
