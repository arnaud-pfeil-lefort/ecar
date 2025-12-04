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
    },
    available_colors: { // Example of a JSON { "Metal Red": "FSD42F", ... }
        type: DataTypes.JSON,
        validate: { isJsonObject(value) {
            if (typeof value !== 'object' || Array.isArray(value) || value === null) {
                throw new Error('available_colors must be a JSON object');
            }
        } }
    },
    images: { // Example of a JSON array [ "url1", "url2", ... ]
        type: DataTypes.JSON,
        validate: { isJsonArray(value) {
            if (!Array.isArray(value)) {
                throw new Error('images must be a JSON array');
            }
        } }
    }
}, {
    sequelize,
    tableName: "models",
    modelName: "CarModel",
    timestamps: false
});
export default CarModel;
