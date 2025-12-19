// models/car.model.ts
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Car extends Model {}

Car.init(
  {
    id: {                       // cars.id = articles.id
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      allowNull: false          // pas d'AUTO_INCREMENT => obligatoire
    },
    creation_year: {
      type: DataTypes.DATE,     // DB = datetime
      allowNull: true,
      validate: { isDate: { msg: "creation_year must be a valid date" } }
    },
    phase: { type: DataTypes.STRING(55), allowNull: true, validate: { len: [0, 55] } },
    color: { type: DataTypes.STRING(55), allowNull: true, validate: { len: [0, 55] } },
    type: {
      type: DataTypes.ENUM('suv','sedan','break','convertible','city_car','coupe','other'),
      allowNull: true,
      validate: { isIn: [['suv','sedan','break','convertible','city_car','coupe','other']] }
    },
    gearbox: { type: DataTypes.CHAR(1), allowNull: true, validate: { isIn: [['a','m']] } },
    kilometers: { type: DataTypes.BIGINT, allowNull: true, validate: { isInt: true, min: 0 } }, // signé en DB
    critair: { type: DataTypes.SMALLINT, allowNull: true, validate: { isInt: true, min: 0 } },  // signé en DB
    state: {
      type: DataTypes.ENUM('new','undamaged','good_condition','normal','minors_reparations','damaged'),
      allowNull: true,
      validate: { isIn: [['new','undamaged','good_condition','normal','minors_reparations','damaged']] }
    },
    doors_amount: { type: DataTypes.SMALLINT, allowNull: true, validate: { isInt: true, min: 0 } },
    places_amount:{ type: DataTypes.SMALLINT, allowNull: true, validate: { isInt: true, min: 0 } },
    id_model: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true, validate: { isInt: true, min: 1 } },
    engine:   { type: DataTypes.BIGINT.UNSIGNED, allowNull: true, validate: { isInt: true, min: 1 } }
  },
  { sequelize, tableName: "cars", modelName: "Car", timestamps: false }
);

export default Car;
