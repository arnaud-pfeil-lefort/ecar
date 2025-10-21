import { DataTypes, Model } from "sequelize";
import { sequelize } from "./index.js";

export class Animal extends Model {}

Animal.init({
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(120),
        allowNull: false,
        validate: { notEmpty: { msg: "Name cannot be empty" }, len: { args: [1, 120], msg: "Name must be between 1 and 120 characters" } }
    },
    age: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        validate: { isInt: { msg: "Age must be an integer" }, min: { args: [0], msg: "Age must be a positive number" } }
    }
}, {
    sequelize,
    tableName: "animals",
    modelName: "Animal",
    timestamps: true
});
export default Animal;