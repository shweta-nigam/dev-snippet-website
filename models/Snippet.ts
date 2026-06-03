import mongoose from "mongoose";

const snippetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    language: {
      type: String,
      required: true,
    },
    description: String,
    code: {
      type: String,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);


// export default mongoose.model.Snippet || mongoose.model("Snippet", snippetSchema)

export default mongoose.model("Snippet", snippetSchema)