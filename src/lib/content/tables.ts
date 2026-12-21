/**
 * Wrap each HTML table so phones can scroll it sideways and keyboard users can focus
 * the region. Stored article HTML is left unchanged; this runs at render time only.
 */
export function wrapScrollableTables(html: string): string {
  if (!html.includes("<table")) return html;
  return html.replace(/<table[\s\S]*?<\/table>/gi, (table) => {
    if (table.includes('class="table-scroll"')) return table;
    return `<div class="table-scroll" tabindex="0" role="region" aria-label="Scrollable table">${table}</div>`;
  });
}
