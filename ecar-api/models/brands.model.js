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
    description: {
        type: DataTypes.STRING(200),
        validate: { len: { args: [0, 200], msg: 'description must be at most 200 characters' } }
    },
    logo: {
        type: DataTypes.STRING(255),
        validate: { len: { args: [0, 255], msg: 'logo must be at most 255 characters' } }
    }
}, {
    sequelize,
    tableName: "brands",
    modelName: "Brand",
    timestamps: false
});
export default Brand;
