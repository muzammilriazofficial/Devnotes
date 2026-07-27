import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILanguage extends Document {
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  parentLanguage?: string;
  type?: "language" | "frontend-framework" | "backend-framework" | "frontend-library" | "backend-library";
  createdAt: Date;
}

const LanguageSchema = new Schema<ILanguage>({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  icon: { type: String, default: "💻" },
  color: { type: String, default: "#3b82f6" },
  category: { type: String, required: true, default: "languages" },
  parentLanguage: { type: String, default: null },
  type: { type: String, default: "language", enum: ["language", "frontend-framework", "backend-framework", "frontend-library", "backend-library"] },
  createdAt: { type: Date, default: Date.now },
});

export const Language: Model<ILanguage> =
  mongoose.models.Language || mongoose.model<ILanguage>("Language", LanguageSchema);
