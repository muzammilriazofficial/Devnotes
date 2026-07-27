import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Language } from "@/models/Language";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectToDatabase();
    const { slug } = await params;
    const language = await Language.findOne({ slug });
    if (!language) {
      return NextResponse.json({ error: "Language not found" }, { status: 404 });
    }
    return NextResponse.json(language);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch language" }, { status: 500 });
  }
}
