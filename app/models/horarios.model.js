module.exports = (sequelize, Sequelize) => {
  const Horarios = sequelize.define("tb_horarios", {
    id_horario: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    dia_semana: {
      type: Sequelize.STRING
    },
    hr_inicio: {
      type: Sequelize.TIME
    },
    hr_fim: {
      type: Sequelize.TIME
    }
  }, {
    tableName: 'tb_horarios',
    freezeTableName: true, 
    timestamps: false,
  });

  return Horarios;
};
