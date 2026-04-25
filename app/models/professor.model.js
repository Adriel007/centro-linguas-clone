module.exports = (sequelize, Sequelize) => {
  const Professor = sequelize.define("tb_professor", {
    id_professor: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nm_professor: {
      type: Sequelize.STRING
    },
    cd_cpf: {
      type: Sequelize.STRING(11)
    },
    ds_inst: {
      type: Sequelize.STRING
    },
    id_usuario: {
      type: Sequelize.INTEGER
    }
  }, {
    tableName: 'tb_professor',
    freezeTableName: true, 
    timestamps: false,
  });

  return Professor;
};
