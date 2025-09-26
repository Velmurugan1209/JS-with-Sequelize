'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class user3 extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  user3.init({
    address: DataTypes.STRING,
    collegename: DataTypes.STRING,
    passportno: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'user3',
    freezeTableName : true ,
  });
  return user3;
};