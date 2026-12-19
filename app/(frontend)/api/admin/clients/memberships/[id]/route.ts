import { NextResponse } from "next/server";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";

export async function DELETE(
  _request: Request,
  context: RouteContext<"/api/admin/clients/memberships/[id]">,
) {
  if (!(await getInternalApiSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    await prisma.customerMembership.delete({ where: { id } });
    return NextResponse.json({ id });
  } catch {
    return NextResponse.json(
      { error: "That membership no longer exists." },
      { status: 404 },
    );
  }
}
