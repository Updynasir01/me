import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { skills } from "@/lib/db/schema";
import { revalidatePortfolio } from "@/lib/revalidate";

export async function GET() {
  if (!db) {
    return NextResponse.json({ message: "Database not configured" }, { status: 500 });
  }

  const rows = await db.select().from(skills);
  return NextResponse.json(rows, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    if (!db) {
      return NextResponse.json({ message: "Database not configured" }, { status: 500 });
    }

    const body = await request.json();
    const [created] = await db
      .insert(skills)
      .values({
        name: body.name,
        iconKey: body.iconKey,
        level: body.level,
        description: body.description,
        color: body.color ?? "bg-accent-blue",
        sortOrder: body.sortOrder ?? 0,
      })
      .returning();

    revalidatePortfolio();
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to create skill" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    if (!db) {
      return NextResponse.json({ message: "Database not configured" }, { status: 500 });
    }

    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ message: "Skill id is required" }, { status: 400 });
    }

    const [updated] = await db
      .update(skills)
      .set({
        name: body.name,
        iconKey: body.iconKey,
        level: body.level,
        description: body.description,
        color: body.color ?? "bg-accent-blue",
        sortOrder: body.sortOrder ?? 0,
      })
      .where(eq(skills.id, body.id))
      .returning();

    revalidatePortfolio();
    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to update skill" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await requireAdmin();
    if (!db) {
      return NextResponse.json({ message: "Database not configured" }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json({ message: "Skill id is required" }, { status: 400 });
    }

    await db.delete(skills).where(eq(skills.id, id));
    revalidatePortfolio();
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to delete skill" }, { status: 500 });
  }
}
