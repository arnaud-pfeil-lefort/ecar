import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Car extends Model {}

Car.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: false
    },
    creation_year: {
        type: DataTypes.DATEONLY,
        validate: { isDate: { msg: "creation_year must be a valid date" } }
    },
    phase: {
        type: DataTypes.STRING(55),
        validate: { len: { args: [0, 55], msg: "phase must be at most 55 characters" } }
    },
    color: {
        type: DataTypes.STRING(55),
        validate: { len: { args: [0, 55], msg: "color must be at most 55 characters" } }
    },
    type: {
        type: DataTypes.ENUM('suv','sedan','break','convertible','city_car','coupe','other'),
        validate: { isIn: { args: [['suv','sedan','break','convertible','city_car','coupe','other']], msg: 'type must be one of the allowed values' } }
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
        validate: { isIn: { args: [['new','undamaged','good_condition','normal','minors_reparations','damaged']], msg: 'state must be one of allowed values' } }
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
