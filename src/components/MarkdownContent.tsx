"use client";

function parseMarkdown(content: string): string {
  let html = content;

  // Code blocks (```)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return `<pre><code class="language-${lang}">${escaped}</code></pre>`;
  });

  // Inline code (`)
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Headers
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

  // Bold and italic
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Links
  html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  // Blockquotes
  html = html.replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>");

  // Tables
  const lines = html.split("\n");
  let inTable = false;
  let tableHtml = "";
  let tableLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isTableRow = /^\|(.+)\|$/.test(line.trim());
    const isSeparator = /^\|[\s\-:|]+\|$/.test(line.trim());

    if (isTableRow && !inTable) {
      inTable = true;
      tableLines = [];
    }

    if (inTable) {
      if (isTableRow || isSeparator) {
        if (!isSeparator) {
          tableLines.push(line);
        }
        continue;
      } else {
        // End of table
        if (tableLines.length > 0) {
          tableHtml = buildTable(tableLines);
          lines.splice(i - tableLines.length - 1, tableLines.length + 1, tableHtml);
          i = i - tableLines.length - 1 + 1;
        }
        inTable = false;
        tableLines = [];
      }
    }
  }

  // Handle table at end of content
  if (inTable && tableLines.length > 0) {
    tableHtml = buildTable(tableLines);
    const lastIdx = lines.length - tableLines.length;
    lines.splice(lastIdx, tableLines.length, tableHtml);
  }

  html = lines.join("\n");

  // Unordered lists
  html = html.replace(/^- (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`);

  // Ordered lists
  html = html.replace(/^\d+\. (.+)$/gm, "<li>$1</li>");

  // Paragraphs
  html = html
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("<") || trimmed === "") {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, "<br/>")}</p>`;
    })
    .join("\n");

  return html;
}

function buildTable(rows: string[]): string {
  if (rows.length === 0) return "";

  const headerCells = rows[0]
    .split("|")
    .filter((c) => c.trim() !== "")
    .map((c) => c.trim());

  let table = '<div class="table-wrapper"><table><thead><tr>';
  headerCells.forEach((cell) => {
    table += `<th>${cell}</th>`;
  });
  table += "</tr></thead><tbody>";

  for (let i = 1; i < rows.length; i++) {
    const cells = rows[i]
      .split("|")
      .filter((c) => c.trim() !== "")
      .map((c) => c.trim());
    table += "<tr>";
    cells.forEach((cell) => {
      table += `<td>${cell}</td>`;
    });
    table += "</tr>";
  }

  table += "</tbody></table></div>";
  return table;
}

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div
      className="markdown-content"
      dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
    />
  );
}
