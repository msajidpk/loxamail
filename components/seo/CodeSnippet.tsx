import type { ScriptHTMLAttributes } from "react";

const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const attributePattern = /([a-zA-Z-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))|([a-zA-Z-]+)/g;
const booleanAttributes = new Set(["async", "defer", "nomodule"]);

type ScriptPart = {
  attributes: Record<string, string | boolean>;
  content: string;
};

function escapeClosingScript(value: string) {
  return value.replace(/<\/script/gi, "<\\/script");
}

function parseAttributes(raw: string) {
  const attributes: Record<string, string | boolean> = {};

  for (const match of raw.matchAll(attributePattern)) {
    if (match[6]) {
      const name = match[6].toLowerCase();
      if (booleanAttributes.has(name)) attributes[name] = true;
      continue;
    }

    const name = match[1]?.toLowerCase();
    const value = match[3] ?? match[4] ?? match[5] ?? "";
    if (name) attributes[name] = value;
  }

  return attributes;
}

export function scriptsFromHtml(html: string): ScriptPart[] {
  return Array.from(html.matchAll(scriptPattern), (match) => ({
    attributes: parseAttributes(match[1]),
    content: match[2],
  }));
}

export function htmlWithoutScripts(html: string) {
  return html.replace(scriptPattern, "");
}

export default function CodeSnippet({ html }: { html: string }) {
  if (!html.trim()) return null;

  const scripts = scriptsFromHtml(html);
  const remaining = htmlWithoutScripts(html).trim();

  return (
    <>
      {scripts.map((script, index) => (
        <script
          key={index}
          {...(script.attributes as ScriptHTMLAttributes<HTMLScriptElement>)}
          dangerouslySetInnerHTML={{
            __html: escapeClosingScript(script.content),
          }}
        />
      ))}
      {remaining ? <div dangerouslySetInnerHTML={{ __html: remaining }} /> : null}
    </>
  );
}
