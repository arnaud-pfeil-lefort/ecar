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
        type: DataTypes.ENUM('car','accessory'),
        validate: { isIn: { args: [['car','accessory']], msg: 'article_type must be either car or accessory' } }
    },
    stock: {
      type: DataTypes.BIGINT,
      allowNull: true,
      validate: { isInt: { msg: "stock must be an integer" }, min: { args: [0], msg: "stock must be positive" } },
    },
    ht_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      validate: { isDecimal: { msg: "ht_price must be a decimal" }, min: { args: [0], msg: "ht_price must be positive" } },
    },
    ttc_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      validate: { isDecimal: { msg: "ttc_price must be a decimal" }, min: { args: [0], msg: "ttc_price must be positive" } },
    },
    tva: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      validate: { isDecimal: { msg: "tva must be a decimal" }, min: { args: [0], msg: "tva must be positive" } },
    },
  },
  {
    sequelize,
    tableName: "articles",
    modelName: "Article",
    // Use Sequelize-managed timestamps (created_at, updated_at) with snake_case
    timestamps: true,
    underscored: true
});
export default Article;
