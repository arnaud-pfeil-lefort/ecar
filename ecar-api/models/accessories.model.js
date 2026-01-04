import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Accessory extends Model {}

Accessory.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(55),
        validate: { len: { args: [1,55], msg: 'name must be between 1 and 55 characters' } }
    },
    slug: {
        type: DataTypes.STRING(55),
        validate: { len: { args: [1,55], msg: 'slug must be between 1 and 55 characters' } }
    },
    description: {
        type: DataTypes.STRING(255),
        validate: { len: { args: [0,255], msg: 'description must be at most 255 characters' } }
    }
}, {
    sequelize,
    tableName: "accessories",
    modelName: "Accessory",
    timestamps: false
});
export default Accessory;
