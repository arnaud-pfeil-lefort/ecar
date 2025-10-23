import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class UserFavorite extends Model {}

UserFavorite.init({
    id_user: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        validate: { isInt: { msg: 'id_user must be an integer' }, min: { args: [1], msg: 'id_user must be positive' } }
    },
    id_article: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        validate: { isInt: { msg: 'id_article must be an integer' }, min: { args: [1], msg: 'id_article must be positive' } }
    }
}, {
    sequelize,
    tableName: "user_favorites",
    modelName: "UserFavorite",
    timestamps: false
});
export default UserFavorite;
