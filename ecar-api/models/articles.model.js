// models/article.model.ts (ou .js si JS)
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Article extends Model {}

Article.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
    },
    article_type: {
      type: DataTypes.ENUM("car", "accessory"),
      allowNull: false,
      validate: { isIn: { args: [["car", "accessory"]], msg: "article_type must be either car or accessory" } },
    },
    stock: {
      type: DataTypes.BIGINT,
      allowNull: true,
      validate: { isInt: { msg: "stock must be an integer" }, min: { args: [0], msg: "stock must be positive" } },
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      validate: { isDecimal: { msg: "price must be a decimal" }, min: { args: [0], msg: "price must be positive" } },
    },
  },
  {
    sequelize,
    tableName: "articles",
    modelName: "Article",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true,
  }
);

export default Article;
