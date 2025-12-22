import { NextResponse } from "next/server";
import { projects } from "@/lib/projects";

export async function GET() {
  try {
    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}



