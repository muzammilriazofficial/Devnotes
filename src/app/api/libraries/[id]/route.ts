import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Library } from "@/models/Library";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const library = await Library.findById(id).populate("language");
    if (!library) {
      return NextResponse.json({ error: "Library not found" }, { status: 404 });
    }
    return NextResponse.json(library);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch library" }, { status: 500 });
  }
}
