import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";

const passwordSchema = z.object({
  password: z.string().min(8).max(200),
});

export async function POST(
  request: Request,
  context: RouteContext<"/api/admin/clients/users/[id]/password">,
) {
  if (!(await getInternalApiSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const parsed = passwordSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 },
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);

    const user = await prisma.user.update({
      where: { id },
      data: { passwordHash },
      select: { id: true, email: true },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error("POST /api/admin/clients/users/[id]/password failed:", error);
    return NextResponse.json(
      { error: "Unable to reset that password." },
      { status: 500 },
    );
  }
}
