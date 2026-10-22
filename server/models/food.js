'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Food extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Food.init({
    date: DataTypes.DATE,
    name: DataTypes.STRING,
    weight: DataTypes.STRING,
    price: DataTypes.DECIMAL,
    source: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Food',
  });
  return Food;
};