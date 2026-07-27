import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILibrary extends Document {
  name: string;
  slug: string;
  description: string;
  category: string;
  language: mongoose.Types.ObjectId;
  content: string;
  website?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const LibrarySchema = new Schema<ILibrary>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true, default: "utilities" },
    language: { type: Schema.Types.ObjectId, ref: "Language", required: true },
    content: { type: String, required: true },
    website: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

LibrarySchema.index({ language: 1, category: 1 });
LibrarySchema.index({ slug: 1 }, { unique: true });

export const Library: Model<ILibrary> =
  mongoose.models.Library || mongoose.model<ILibrary>("Library", LibrarySchema);
