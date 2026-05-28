import { NextRequest } from "next/server";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import { users, subscriptions } from "@/lib/schema";
import { eq } from "drizzle-orm";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan;
      if (!userId || !plan) break;

      await db
        .update(users)
        .set({ plan, subscriptionId: session.subscription as string, subscriptionStatus: "active" })
        .where(eq(users.id, userId));

      await db.insert(subscriptions).values({
        id: crypto.randomUUID(),
        userId,
        stripeSubscriptionId: session.subscription as string,
        stripePriceId: session.metadata?.priceId ?? "",
        status: "active",
        plan,
      }).onConflictDoNothing();
      break;
    }

    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      const isActive = sub.status === "active";
      const customerId = sub.customer as string;

      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.stripeCustomerId, customerId));

      if (user) {
        await db
          .update(users)
          .set({
            subscriptionStatus: sub.status,
            plan: isActive ? (user.plan ?? "free") : "free",
          })
          .where(eq(users.id, user.id));
      }
      break;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object as Stripe.Invoice;
      const customerId = invoice.customer as string;
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.stripeCustomerId, customerId));
      if (user) {
        await db
          .update(users)
          .set({ subscriptionStatus: "past_due" })
          .where(eq(users.id, user.id));
      }
      break;
    }
  }

  return Response.json({ received: true });
}
