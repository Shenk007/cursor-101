import { useMemo } from "react";

/**
 * 一个非常轻量的 Markdown 渲染器，专门服务于本教程，覆盖：
 * - # / ## / ### 标题
 * - 无序列表 (- / *)、有序列表 (1.)
 * - ```code``` 多行代码块
 * - `code` 行内代码
 * - **bold**
 * - [text](url) 链接
 * - 表格（管道符）
 * - 引用 >
 */
export default function Markdown({ source }: { source: string }) {
  const html = useMemo(() => renderMarkdown(source), [source]);
  return (
    <div
      className="prose-cn animate-fade-in"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(s: string): string {
  let out = escapeHtml(s);
  // 行内代码 `code`
  out = out.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`);
  // 粗体 **text**
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // 斜体 *text*  （避免与列表 * 冲突）
  out = out.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");
  // 链接 [text](url)
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, t, u) =>
      `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`,
  );
  return out;
}

function renderTable(lines: string[]): string {
  const rows = lines.map((l) =>
    l
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim()),
  );
  const [header, , ...body] = rows;
  const headerHtml = header
    .map((c) => `<th class="border border-bg-border px-3 py-2 text-left bg-bg-elevated/60 text-slate-200">${renderInline(c)}</th>`)
    .join("");
  const bodyHtml = body
    .map(
      (r) =>
        `<tr>${r
          .map(
            (c) =>
              `<td class="border border-bg-border px-3 py-2 align-top">${renderInline(
                c,
              )}</td>`,
          )
          .join("")}</tr>`,
    )
    .join("");
  return `<div class="overflow-x-auto my-4"><table class="w-full border-collapse text-sm">${`<thead><tr>${headerHtml}</tr></thead>`}<tbody>${bodyHtml}</tbody></table></div>`;
}

function renderMarkdown(src: string): string {
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // 代码块
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      out.push(
        `<pre class="my-4 rounded-xl border border-bg-border bg-bg-base/80 overflow-x-auto"><code class="block px-4 py-3 text-[13px] leading-6 font-mono text-slate-200" data-lang="${escapeHtml(
          lang,
        )}">${escapeHtml(buf.join("\n"))}</code></pre>`,
      );
      continue;
    }

    // 标题
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      out.push(`<h${level}>${renderInline(h[2])}</h${level}>`);
      i++;
      continue;
    }

    // 引用 >
    if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      out.push(
        `<blockquote class="my-4 border-l-4 border-brand-500/60 bg-bg-elevated/40 pl-4 py-2 text-slate-300 italic">${renderInline(
          buf.join(" "),
        )}</blockquote>`,
      );
      continue;
    }

    // 表格
    if (/^\|.+\|$/.test(line.trim()) && i + 1 < lines.length && /^\|[\s\-|:]+\|$/.test(lines[i + 1].trim())) {
      const tableLines: string[] = [];
      while (i < lines.length && /^\|.+\|$/.test(lines[i].trim())) {
        tableLines.push(lines[i]);
        i++;
      }
      out.push(renderTable(tableLines));
      continue;
    }

    // 无序列表
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      out.push(
        `<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ul>`,
      );
      continue;
    }

    // 有序列表
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      out.push(
        `<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ol>`,
      );
      continue;
    }

    // 空行
    if (line.trim() === "") {
      out.push("");
      i++;
      continue;
    }

    // 普通段落（合并连续非空行）
    const buf: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,6})\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith("```") &&
      !/^>\s?/.test(lines[i]) &&
      !/^\|.+\|$/.test(lines[i].trim())
    ) {
      buf.push(lines[i]);
      i++;
    }
    out.push(`<p>${renderInline(buf.join(" "))}</p>`);
  }

  return out.join("\n");
}
