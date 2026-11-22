import { codeToHtml } from "shiki";

import { CopyButton } from "@/components/site/copy-button";

/** Cached so it can prerender (shiki reads the clock internally). */
const highlight = async (code: string, lang: string) => {
  "use cache";
  return codeToHtml(code, {
    defaultColor: false,
    lang,
    themes: { dark: "github-dark", light: "github-light" },
  });
};

export const CodeBlock = async ({
  code,
  lang = "tsx",
}: {
  code: string;
  lang?: string;
}) => {
  const html = await highlight(code, lang);

  return (
    <div className="bg-card relative overflow-hidden rounded-2xl border">
      <div className="absolute top-2 right-2 z-10">
        <CopyButton value={code} />
      </div>
      <div
        className="shiki-wrap max-h-[32rem] overflow-auto p-5 text-[13px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};
