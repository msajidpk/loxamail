"use client";

import Link from "next/link";
import { trackEmailResourceContactClick } from "@/lib/email-tool-analytics";

export default function EmailResourceContactLink({ source }: { source: string }) {
  return (
    <Link
      href="/contact"
      className="rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
      onClick={() => trackEmailResourceContactClick(source)}
    >
      Contact LoxaMail
    </Link>
  );
}
