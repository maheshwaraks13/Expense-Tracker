import mongoose from "mongoose";
const BudgetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  category: { type: String, required: true, trim: true, maxlength: 50 },
  limit: { type: Number, required: true, min: [0.01, "Budget limit must be greater than zero"] },
  month: { type: String, required: true },
}, { timestamps: true });
BudgetSchema.index({ userId: 1, category: 1, month: 1 }, { unique: true });
export default mongoose.models.Budget || mongoose.model("Budget", BudgetSchema);
