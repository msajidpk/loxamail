import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";
import { publicSeoDefaults } from "@/lib/seo";
import { revalidateSeo } from "@/lib/seo-revalidate";
import { recordSeoAudit } from "@/lib/seo-store";

const pageSchema = z.object({
  path: z.string().trim(),
  title: z.string().trim().max(255).optional(),
  description: z.string().trim().max(500).optional(),
  canonicalUrl: z.string().trim().max(255).optional(),
  indexable: z.boolean().optional(),
  follow: z.boolean().optional(),
  ogTitle: z.string().trim().max(255).optional(),
  ogDescription: z.string().trim().max(500).optional(),
  ogImage: z.string().trim().max(500).optional(),
  jsonLd: z.string().max(20000).optional(),
  headCode: z.string().max(20000).optional(),
  bodyCode: z.string().max(20000).optional(),
});

function nullable(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function isOptionalUrl(value: string | undefined) {
  if (!value?.trim()) return true;

  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export async function PUT(request: Request) {
  const session = await getInternalApiSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = pageSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid page SEO data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const input = parsed.data;

    if (!publicSeoDefaults.some((page) => page.path === input.path)) {
      return NextResponse.json({ error: "Unknown page path." }, { status: 400 });
    }

    if (!isOptionalUrl(input.canonicalUrl) || !isOptionalUrl(input.ogImage)) {
      return NextResponse.json(
        { error: "Canonical URL and OG image must be valid URLs." },
        { status: 400 },
      );
    }

    if (input.jsonLd?.trim()) {
      try {
        JSON.parse(input.jsonLd);
      } catch {
        return NextResponse.json(
          { error: "Extra JSON-LD must be valid JSON." },
          { status: 400 },
        );
      }
    }

    const data = {
      title: nullable(input.title),
      description: nullable(input.description),
      canonicalUrl: nullable(input.canonicalUrl),
      indexable: input.indexable ?? true,
      follow: input.follow ?? true,
      ogTitle: nullable(input.ogTitle),
      ogDescription: nullable(input.ogDescription),
      ogImage: nullable(input.ogImage),
      jsonLd: nullable(input.jsonLd),
      headCode: nullable(input.headCode),
      bodyCode: nullable(input.bodyCode),
      updatedByUserId: session.user.id,
    };

    const page = await prisma.seoPage.upsert({
      where: { path: input.path },
      update: data,
      create: { path: input.path, ...data },
    });

    await recordSeoAudit(
      session.user.id,
      "SEO_PAGE_UPDATED",
      "SEO_PAGE",
      page.id,
    );
    revalidateSeo();

    return NextResponse.json({ ok: true, path: page.path });
  } catch (error) {
    console.error("Failed to save page SEO", error);
    return NextResponse.json(
      { error: "Could not save page SEO." },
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

    if (!path || !publicSeoDefaults.some((page) => page.path === path)) {
      return NextResponse.json({ error: "Unknown page path." }, { status: 400 });
    }

    await prisma.seoPage.deleteMany({ where: { path } });
    await recordSeoAudit(
      session.user.id,
      "SEO_PAGE_RESET",
      "SEO_PAGE",
      path,
    );
    revalidateSeo();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to reset page SEO", error);
    return NextResponse.json(
      { error: "Could not reset page SEO." },
      { status: 500 },
    );
  }
}
