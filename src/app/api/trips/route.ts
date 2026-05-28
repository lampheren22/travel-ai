import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { trips } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userTrips = await db
    .select()
    .from(trips)
    .where(eq(trips.userId, session.user.id))
    .orderBy(desc(trips.createdAt));

  return Response.json({ trips: userTrips });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  const [trip] = await db
    .insert(trips)
    .values({
      userId: session.user.id,
      title: body.title,
      destination: body.destination,
      duration: body.duration,
      budget: body.budget,
      travelers: body.travelers ?? 1,
      style: body.style ?? "budget",
      status: "planning",
      itinerary: body.itinerary ?? null,
      budgetBreakdown: body.budgetBreakdown ?? null,
      startDate: body.startDate ?? null,
      endDate: body.endDate ?? null,
    })
    .returning();

  return Response.json({ trip }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await req.json();
  await db
    .delete(trips)
    .where(eq(trips.id, id));

  return Response.json({ success: true });
}
