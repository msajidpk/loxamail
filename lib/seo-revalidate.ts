import { revalidatePath } from "next/cache";

export function revalidateSeo() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");
}
