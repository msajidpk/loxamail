import { NextResponse } from "next/server";
import { z } from "zod";
import { getInternalApiSession } from "@/lib/auth-guards";
import { prisma } from "@/lib/db";
import { revalidateSeo } from "@/lib/seo-revalidate";
import { recordSeoAudit } from "@/lib/seo-store";

const settingsSchema = z.object({
  siteName: z.string().trim().min(2).max(191),
  defaultDescription: z.string().trim().min(10).max(500),
  canonicalUrl: z.string().trim().url().max(255),
  googleVerification: z.string().trim().max(255).optional(),
  bingVerification: z.string().trim().max(255).optional(),
  yandexVerification: z.string().trim().max(255).optional(),
  ga4MeasurementId: z.string().trim().max(100).optional(),
  headCode: z.string().max(20000).optional(),
  bodyCode: z.string().max(20000).optional(),
  robotsExtra: z.string().max(5000).optional(),
});

function nullable(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export async function PUT(request: Request) {
  const session = await getInternalApiSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = settingsSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid SEO settings", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const data = {
      siteName: input.siteName,
      defaultDescription: input.defaultDescription,
      canonicalUrl: input.canonicalUrl.replace(/\/+$/, ""),
      googleVerification: nullable(input.googleVerification),
      bingVerification: nullable(input.bingVerification),
      yandexVerification: nullable(input.yandexVerification),
      ga4MeasurementId: nullable(input.ga4MeasurementId),
      headCode: nullable(input.headCode),
      bodyCode: nullable(input.bodyCode),
      robotsExtra: nullable(input.robotsExtra),
      updatedByUserId: session.user.id,
    };

    await prisma.seoSettings.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data },
    });

    await recordSeoAudit(session.user.id, "SEO_SETTINGS_UPDATED", "SEO_SETTINGS", "default");
    revalidateSeo();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to save SEO settings", error);
    return NextResponse.json(
      { error: "Could not save SEO settings." },
      { status: 500 },
    );
  }
}
