'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Emergency extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Emergency.init({
    date: DataTypes.DATE,
    disease: DataTypes.STRING,
    description: DataTypes.STRING,
    symptoms: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Emergency',
  });
  return Emergency;
};