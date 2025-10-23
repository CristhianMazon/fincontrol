import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Transaction = sequelize.define("Transaction", {
  type: { type: DataTypes.ENUM("receita", "despesa"), allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  description: { type: DataTypes.STRING },
  filePath: { type: DataTypes.STRING },
});

User.hasMany(Transaction, { onDelete: "CASCADE" });
Transaction.belongsTo(User);

export default Transaction;
