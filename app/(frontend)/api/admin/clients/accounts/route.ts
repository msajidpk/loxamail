import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";

const accountSchema = z.object({
  type: z.enum(["COMPANY", "INDIVIDUAL"]),
  displayName: z.string().trim().min(2).max(191),
  status: z.enum(["ACTIVE", "SUSPENDED", "INACTIVE"]).default("ACTIVE"),
});

export async function POST(request: Request) {
  if (!(await getInternalApiSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = accountSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid account data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const account = await prisma.customerAccount.create({
      data: parsed.data,
      select: { id: true, displayName: true, type: true, status: true },
    });

    return NextResponse.json(account, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/clients/accounts failed:", error);
    return NextResponse.json(
      { error: "Unable to create the account." },
      { status: 500 },
    );
  }
}
