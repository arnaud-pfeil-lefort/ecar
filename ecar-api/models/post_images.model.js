import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class PostImage extends Model {}

PostImage.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    id_post: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        validate: { isInt: { msg: "id_post must be an integer" }, min: { args: [1], msg: "id_post must be positive" } }
    },
    url: {
        type: DataTypes.STRING(255),
        validate: { isUrl: { msg: "url must be a valid URL" } }
    }
}, {
    sequelize,
    tableName: "post_images",
    modelName: "PostImage",
    timestamps: false
});
export default PostImage;
