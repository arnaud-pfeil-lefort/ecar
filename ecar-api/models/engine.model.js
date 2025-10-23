import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Engine extends Model {}

Engine.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    capacity: {
        type: DataTypes.DECIMAL(3,1),
        allowNull: false,
        validate: { isDecimal: { msg: "capacity must be a decimal number" }, min: { args: [0], msg: "capacity must be positive" } }
    },
    power: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        validate: { isInt: { msg: "power must be an integer" }, min: { args: [0], msg: "power must be positive" } }
    },
    torque: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        validate: { isInt: { msg: "torque must be an integer" }, min: { args: [0], msg: "torque must be positive" } }
    },
    energy: {
        type: DataTypes.ENUM('essence','diesel','hybrid','electric','other'),
        allowNull: false,
        validate: { isIn: { args: [['essence','diesel','hybrid','electric','other']], msg: "energy must be one of: essence, diesel, hybrid, electric, other" } }
    }
}, {
    sequelize,
    tableName: "engines",
    modelName: "Engine",
    timestamps: false
});
export default Engine;