import { DataTypes, Model } from "sequelize";
import { sequelize } from "./index.js";

export class Engine extends Model {}

Engine.init({
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    capacity: {
        type: DataTypes.FLOAT.UNSIGNED,
        allowNull: false,
        validate: { isFloat: { msg: "Capacity must be a number" }, min: { args: [0], msg: "Capacity must be a positive number" } }
    },
    power: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        validate: { isInt: { msg: "Power must be an integer" }, min: { args: [0], msg: "Power must be a positive number" } }
    },
    torque: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        validate: { isInt: { msg: "Torque must be an integer" }, min: { args: [0], msg: "Torque must be a positive number" } }
    },
    energy: {
        enum: ["petrol", "diesel", "electric", "hybrid", "other"],
        type: DataTypes.ENUM,
        allowNull: false,
        validate: { isIn: { args: [["petrol", "diesel", "electric", "hybrid", "other"]], msg: "Energy must be one of: petrol, diesel, electric, hybrid or other" } }
    }
}, {
    sequelize,
    tableName: "engines",
    modelName: "Engine",
    timestamps: true
});
export default Engine;