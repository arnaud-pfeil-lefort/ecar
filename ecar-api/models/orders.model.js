import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class Order extends Model {}

Order.init({
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    id_user: {
        type: DataTypes.BIGINT.UNSIGNED,
        validate: { isInt: { msg: 'id_user must be an integer' }, min: { args: [1], msg: 'id_user must be positive' } }
    },
    date_transaction: {
        type: DataTypes.DATE,
        validate: { isDate: { msg: 'date_transaction must be a valid date' } }
    },
    ttc_price: {
        type: DataTypes.DECIMAL(10,2),
        validate: { isDecimal: { msg: 'ttc_price must be a decimal' }, min: { args: [0], msg: 'ttc_price must be positive' } }
    },
    ht_price: {
        type: DataTypes.DECIMAL(10,2),
        validate: { isDecimal: { msg: 'ht_price must be a decimal' }, min: { args: [0], msg: 'ht_price must be positive' } }
    },
    tva: {
        type: DataTypes.DECIMAL(10,2),
        validate: { isDecimal: { msg: 'tva must be a decimal' }, min: { args: [0], msg: 'tva must be positive' } }
    }
}, {
    sequelize,
    tableName: "orders",
    modelName: "Order",
    timestamps: false
});
export default Order;
