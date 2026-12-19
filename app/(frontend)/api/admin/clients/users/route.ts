import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";

const userSchema = z.object({
  email: z.string().trim().email().transform((value) => value.toLowerCase()),
  password: z.string().min(8).max(200),
  status: z.enum(["ACTIVE", "SUSPENDED", "INACTIVE"]).default("ACTIVE"),
  customerAccountId: z.string().min(1).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  if (!(await getInternalApiSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = userSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid user data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { email, password, status, customerAccountId } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "A user with that email already exists." },
        { status: 409 },
      );
    }

    if (customerAccountId) {
      const account = await prisma.customerAccount.findUnique({
        where: { id: customerAccountId },
        select: { id: true },
      });
      if (!account) {
        return NextResponse.json(
          { error: "The selected customer account does not exist." },
          { status: 400 },
        );
      }
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        status,
        ...(customerAccountId
          ? {
              memberships: {
                create: {
                  customerAccountId,
                  status: "ACTIVE",
                },
              },
            }
          : {}),
      },
      select: {
        id: true,
        email: true,
        status: true,
        memberships: { select: { id: true, customerAccountId: true } },
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/clients/users failed:", error);
    return NextResponse.json(
      { error: "Unable to create the user." },
      { status: 500 },
    );
  }
}
