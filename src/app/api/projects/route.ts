import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { revalidatePortfolio } from "@/lib/revalidate";

export async function GET() {
  if (!db) {
    return NextResponse.json({ message: "Database not configured" }, { status: 500 });
  }

  const rows = await db.select().from(projects);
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
      .insert(projects)
      .values({
        title: body.title,
        description: body.description,
        image: body.image,
        technologies: body.technologies ?? [],
        github: body.github,
        live: body.live,
        sortOrder: body.sortOrder ?? 0,
        featured: body.featured ?? true,
      })
      .returning();

    revalidatePortfolio();
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to create project" }, { status: 500 });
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
      return NextResponse.json({ message: "Project id is required" }, { status: 400 });
    }

    const [updated] = await db
      .update(projects)
      .set({
        title: body.title,
        description: body.description,
        image: body.image,
        technologies: body.technologies ?? [],
        github: body.github,
        live: body.live,
        sortOrder: body.sortOrder ?? 0,
        featured: body.featured ?? true,
      })
      .where(eq(projects.id, body.id))
      .returning();

    revalidatePortfolio();
    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to update project" }, { status: 500 });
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
      return NextResponse.json({ message: "Project id is required" }, { status: 400 });
    }

    await db.delete(projects).where(eq(projects.id, id));
    revalidatePortfolio();
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to delete project" }, { status: 500 });
  }
}
