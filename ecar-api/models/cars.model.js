// models/car.model.ts
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Car extends Model {}

Car.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: false,
        allowNull: false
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
    gearbox: {
        type: DataTypes.CHAR,
        validate: { isIn: { args: [['A','M']], msg: 'gearbox must be one of: A, M' } }
    },
    kilometers: {
        type: DataTypes.BIGINT.UNSIGNED,
        validate: { isInt: { msg: "Kilometers must be a number" }, min: { args: [0], msg: "Kilometers must be a positive number" } }
    },
    critair: {
        type: DataTypes.SMALLINT.UNSIGNED,
        validate: { isInt: { msg: 'Critair must be an integer' }, min: { args: [0], msg: 'Critair must be positive' } }
    },
    weight: {
        type: DataTypes.DECIMAL(10,2),
        validate: { isDecimal: { msg: 'Weight must be a decimal number' }, min: { args: [0], msg: 'Weight must be positive' } }
    },
    state: {
      type: DataTypes.ENUM('new','undamaged','good_condition','normal','minors_reparations','damaged'),
      allowNull: true,
      validate: { isIn: [['new','undamaged','good_condition','normal','minors_reparations','damaged']] }
    },
    doors_amount: {
        type: DataTypes.SMALLINT.UNSIGNED,
        validate: { isInt: { msg: 'doors_amount must be an integer' }, min: { args: [0], msg: 'doors_amount must be positive' } }
    },
    places_amount: {
        type: DataTypes.SMALLINT.UNSIGNED,
        validate: { isInt: { msg: 'places_amount must be an integer' }, min: { args: [0], msg: 'places_amount must be positive' } }
    },
    id_model: {
        type: DataTypes.BIGINT.UNSIGNED,
        validate: { isInt: { msg: 'id_model must be an integer' }, min: { args: [1], msg: 'id_model must be positive' } }
    },
    id_engine: {
        type: DataTypes.BIGINT.UNSIGNED,
        validate: { isInt: { msg: 'id_engine must be an integer' }, min: { args: [1], msg: 'id_engine must be positive' } }
    }
}, {
    sequelize,
    tableName: "cars",
    modelName: "Car",
    timestamps: false
});
export default Car;
