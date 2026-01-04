import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Post extends Model {}

Post.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING(55),
        validate: { len: { args: [1, 55], msg: 'title must be between 1 and 55 characters' } }
    },
    description: {
        type: DataTypes.STRING(255),
        validate: { len: { args: [0, 255], msg: 'description must be at most 255 characters' } }
    },
    is_feature: {
        type: DataTypes.BOOLEAN
    },
    is_visible: {
        type: DataTypes.BOOLEAN
    },
    id_article: {
        type: DataTypes.BIGINT.UNSIGNED,
        validate: { isInt: { msg: 'id_article must be an integer' }, min: { args: [1], msg: 'id_article must be positive' } }
    },
    images: {
        type: DataTypes.JSON,
        validate: { isJsonArray(value) {
            if (!Array.isArray(value)) {
                throw new Error('images must be a JSON array');
            }
        } }
    }
}, {
    sequelize,
    tableName: "posts",
    modelName: "Post",
    timestamps: true,
    underscored: true
});
export default Post;
