import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class User extends Model {}

User.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING(55),
        validate: { len: { args: [1, 55], msg: "Username must be between 1 and 55 characters" } }
    },
    email: {
        type: DataTypes.STRING(55),
        validate: { isEmail: { msg: "Must be a valid email" } }
    },
    password: {
        type: DataTypes.STRING(255),
        validate: { len: { args: [6, 255], msg: "Password must be at least 6 characters" } }
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    profile_image: {
        type: DataTypes.STRING(255),
        validate: { isUrl: { msg: "Profile image must be a valid URL" } }
    },
    roles: {
        type: DataTypes.JSON,
        validate: {
            isArray(value) { if (value != null && !Array.isArray(value)) throw new Error('Roles must be a JSON array'); }
        }
    },
    address: {
        type: DataTypes.STRING(100),
        validate: { len: { args: [0, 100], msg: "Address must be at most 100 characters" } }
    }
}, {
    sequelize,
    tableName: "users",
    modelName: "User",
    timestamps: false
});
export default User;
