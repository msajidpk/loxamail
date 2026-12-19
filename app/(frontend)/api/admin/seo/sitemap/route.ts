import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";
import { publicSeoDefaults } from "@/lib/seo";
import { revalidateSeo } from "@/lib/seo-revalidate";
import { recordSeoAudit } from "@/lib/seo-store";

const entrySchema = z.object({
  path: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .refine((value) => value.startsWith("/") && !/\s/.test(value), {
      message: "Path must start with / and contain no spaces.",
    }),
  included: z.boolean(),
  changeFrequency: z.enum([
    "ALWAYS",
    "HOURLY",
    "DAILY",
    "WEEKLY",
    "MONTHLY",
    "YEARLY",
    "NEVER",
  ]),
  priority: z.number().min(0).max(1),
  lastModified: z.string().trim().optional(),
});

export async function PUT(request: Request) {
  const session = await getInternalApiSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = entrySchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid sitemap entry", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const lastModified = input.lastModified
      ? new Date(input.lastModified)
      : null;

    if (lastModified && Number.isNaN(lastModified.getTime())) {
      return NextResponse.json(
        { error: "Last modified must be a valid date." },
        { status: 400 },
      );
    }

    const isCustom = !publicSeoDefaults.some((page) => page.path === input.path);
    const data = {
      included: input.included,
      changeFrequency: input.changeFrequency,
      priority: input.priority,
      lastModified,
      isCustom,
    };

    const entry = await prisma.sitemapEntry.upsert({
      where: { path: input.path },
      update: data,
      create: { path: input.path, ...data },
    });

    await recordSeoAudit(
      session.user.id,
      "SITEMAP_ENTRY_UPDATED",
      "SITEMAP_ENTRY",
      entry.id,
    );
    revalidateSeo();

    return NextResponse.json({ ok: true, path: entry.path });
  } catch (error) {
    console.error("Failed to save sitemap entry", error);
    return NextResponse.json(
      { error: "Could not save sitemap entry." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getInternalApiSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const path = new URL(request.url).searchParams.get("path")?.trim();

    if (!path || !path.startsWith("/") || /\s/.test(path)) {
      return NextResponse.json({ error: "Invalid sitemap path." }, { status: 400 });
    }

    await prisma.sitemapEntry.deleteMany({ where: { path } });
    await recordSeoAudit(
      session.user.id,
      "SITEMAP_ENTRY_RESET",
      "SITEMAP_ENTRY",
      path,
    );
    revalidateSeo();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to reset sitemap entry", error);
    return NextResponse.json(
      { error: "Could not reset sitemap entry." },
      { status: 500 },
    );
  }
}

export async function POST() {
  const session = await getInternalApiSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await recordSeoAudit(
      session.user.id,
      "SITEMAP_REBUILT",
      "SITEMAP",
      "default",
    );
    revalidateSeo();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to rebuild sitemap", error);
    return NextResponse.json(
      { error: "Could not rebuild sitemap." },
      { status: 500 },
    );
  }
}
