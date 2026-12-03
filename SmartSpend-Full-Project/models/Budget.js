
import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    limit: {
      type: Number,
      required: true,
      min: [0.01, "Budget limit must be greater than zero"],
    },
    month: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Budget ||
  mongoose.model("Budget", BudgetSchema);
