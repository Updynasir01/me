import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { settings } from "@/lib/db/schema";
import { getSettings } from "@/lib/queries";
import { revalidatePortfolio } from "@/lib/revalidate";

export async function GET() {
  const siteSettings = await getSettings();
  return NextResponse.json(siteSettings, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    if (!db) {
      return NextResponse.json({ message: "Database not configured" }, { status: 500 });
    }

    const body = await request.json();
    const existing = await db.select().from(settings).limit(1);

    if (existing.length === 0) {
      const [created] = await db.insert(settings).values(body).returning();
      revalidatePortfolio();
      return NextResponse.json(created);
    }

    const [updated] = await db
      .update(settings)
      .set(body)
      .where(eq(settings.id, existing[0].id))
      .returning();

    revalidatePortfolio();
    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to update settings" }, { status: 500 });
  }
}
