import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";

const membershipSchema = z.object({
  userId: z.string().min(1),
  customerAccountId: z.string().min(1),
  status: z.enum(["ACTIVE", "SUSPENDED", "INACTIVE"]).default("ACTIVE"),
});

export async function POST(request: Request) {
  if (!(await getInternalApiSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = membershipSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid membership data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { userId, customerAccountId, status } = parsed.data;

    const [user, account] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId }, select: { id: true } }),
      prisma.customerAccount.findUnique({
        where: { id: customerAccountId },
        select: { id: true },
      }),
    ]);

    if (!user || !account) {
      return NextResponse.json(
        { error: "Select a valid user and customer account." },
        { status: 400 },
      );
    }

    const existing = await prisma.customerMembership.findUnique({
      where: { userId_customerAccountId: { userId, customerAccountId } },
      select: { id: true },
    });

    if (existing) {
      return NextResponse.json(
        { error: "That user is already linked to this account." },
        { status: 409 },
      );
    }

    const membership = await prisma.customerMembership.create({
      data: { userId, customerAccountId, status },
      select: { id: true, status: true, userId: true, customerAccountId: true },
    });

    return NextResponse.json(membership, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/clients/memberships failed:", error);
    return NextResponse.json(
      { error: "Unable to link that user." },
      { status: 500 },
    );
  }
}
