import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class OrderDetail extends Model {}

OrderDetail.init({
    id_article: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    },
    id_order: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    },
    quantity: {
        type: DataTypes.INTEGER,
        validate: { isInt: { msg: 'quantity must be an integer' }, min: { args: [1], msg: 'quantity must be at least 1' } }
    }
}, {
    sequelize,
    tableName: "order_details",
    modelName: "OrderDetail",
    timestamps: false
});
export default OrderDetail;
