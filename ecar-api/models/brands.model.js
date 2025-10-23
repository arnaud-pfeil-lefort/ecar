import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Brand extends Model {}

Brand.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(30),
        validate: { len: { args: [1, 30], msg: 'name must be between 1 and 30 characters' } }
    },
    decription: {
        type: DataTypes.STRING(200),
        validate: { len: { args: [0, 200], msg: 'decription must be at most 200 characters' } }
    }
}, {
    sequelize,
    tableName: "brands",
    modelName: "Brand",
    timestamps: false
});
export default Brand;
