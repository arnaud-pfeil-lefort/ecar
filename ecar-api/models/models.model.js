import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class CarModel extends Model {}

CarModel.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(30),
        validate: { len: { args: [1, 30], msg: 'name must be between 1 and 30 characters' } }
    },
    phase: {
        type: DataTypes.INTEGER,
        validate: { isInt: { msg: 'phase must be an integer' } }
    },
    id_brand: {
        type: DataTypes.BIGINT.UNSIGNED,
        validate: { isInt: { msg: 'id_brand must be an integer' }, min: { args: [1], msg: 'id_brand must be positive' } }
    }
}, {
    sequelize,
    tableName: "models",
    modelName: "CarModel",
    timestamps: false
});
export default CarModel;
