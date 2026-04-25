const db = require("../models");
const Horarios = db.horarios;

exports.createHorario = async (req, res) => {
  try {
    const horarioData = {
      dia_semana: req.body.dia_semana,
      hr_inicio: req.body.hr_inicio,
      hr_fim: req.body.hr_fim,
    };
    const createdHorario = await Horarios.create(horarioData);
    res.status(201).send(createdHorario);
  } catch (err) {
    res.status(500).send({ erro: err.message || "Erro ao cadastrar horario." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const horarios = await Horarios.findAll();
    res.send(horarios);
  } catch (err) {
    res.status(500).send({ message: err.message || "Erro ao buscar horarios." });
  }
};

exports.findById = async (req, res) => {
  try {
    const horario = await Horarios.findByPk(req.params.id);
    if (horario) {
      res.send(horario);
    } else {
      res.status(404).send({ message: "Horário não encontrado." });
    }
  } catch (err) {
    res.status(500).send({ message: "Erro ao buscar horário." });
  }
};

exports.updateHorario = async (req, res) => {
  try {
    const horario = await Horarios.findByPk(req.params.id);
    if (!horario) return res.status(404).send({ erro: "Horário não encontrado." });

    await Horarios.update(req.body, { where: { id_horario: req.params.id } });
    res.status(200).send(await Horarios.findByPk(req.params.id));
  } catch (err) {
    res.status(500).send({ erro: err.message || "Erro ao atualizar horário." });
  }
};

exports.deleteHorario = async (req, res) => {
  try {
    const horario = await Horarios.findByPk(req.params.id);
    if (!horario) return res.status(404).send({ erro: "Horário não encontrado." });

    await Horarios.destroy({ where: { id_horario: req.params.id } });
    res.status(200).send({ message: "Horário deletado com sucesso!" });
  } catch (err) {
    res.status(500).send({ erro: err.message || "Erro ao deletar horário." });
  }
};