// Podzbiór Markdowna używany w plikach README: nagłówki, akapity, bloki kodu, tabele, listy i cytaty.

export const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export const slug = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-');

/** `link(href)` zwraca adres do użycia albo null, gdy ma zostać sam tekst odnośnika. */
export function inline(text, link) {
  const code = [];
  const keep = (html) => `\u0000${code.push(html) - 1}\u0000`;
  let out = text.replace(/(`+)(.+?)\1/g, (_, __, body) => keep(`<code>${escape(body.trim())}</code>`));
  out = escape(out)
    .replace(/\[((?:[^\][]|\[[^\]]*\])*)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const target = link(href.replaceAll('&amp;', '&'));
      return target === null ? label : `<a href="${escape(target)}">${label}</a>`;
    })
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(?<![\w*])\*([^\s*][^*]*?)\*(?![\w*])/g, '<em>$1</em>');
  // Przywraca też kod wewnątrz tekstu odnośnika.
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => code[i]);
}

/** Komórki wiersza tabeli. Znak `|` w kodzie albo zapisany jako `\|` nie dzieli komórek. */
function cells(line) {
  const out = [''];
  let inCode = false;
  const row = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '');
  for (let i = 0; i < row.length; i += 1) {
    if (row[i] === '\\' && row[i + 1] === '|') { out[out.length - 1] += '|'; i += 1; continue; }
    if (row[i] === '`') inCode = !inCode;
    if (row[i] === '|' && !inCode) out.push('');
    else out[out.length - 1] += row[i];
  }
  return out.map((cell) => cell.trim());
}

const ITEM = /^(\s*)([-*+]|\d+\.)\s+(.*)$/;
const startsBlock = (line) => /^\s*(```|#{1,6}\s|>|\||<)/.test(line) || ITEM.test(line);

export function markdown(source, { link = (href) => href, code = escape } = {}) {
  const lines = source.replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const html = [];
  const ids = new Map();
  let i = 0;

  const list = (indent) => {
    const ordered = /\d/.test(lines[i].match(ITEM)[2]);
    const items = [];
    while (i < lines.length) {
      const item = lines[i].match(ITEM);
      if (item && item[1].length === indent) {
        items.push({ text: item[3], nested: '' });
        i += 1;
      } else if (item && item[1].length > indent && items.length) {
        items.at(-1).nested += list(item[1].length);
      } else if (!item && /^\s+\S/.test(lines[i]) && !/^\s*```/.test(lines[i]) && items.length) {
        items.at(-1).text += ` ${lines[i].trim()}`;
        i += 1;
      } else if (!lines[i].trim() && lines[i + 1]?.match(ITEM)?.[1].length === indent) {
        i += 1;
      } else break;
    }
    const tag = ordered ? 'ol' : 'ul';
    return `<${tag}>${items.map((item) => `<li>${inline(item.text, link)}${item.nested}</li>`).join('')}</${tag}>`;
  };

  while (i < lines.length) {
    const line = lines[i];
    const fence = line.match(/^(\s*)(```+)\s*([\w-]*)/);
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (!line.trim()) i += 1;
    else if (fence) {
      const body = [];
      for (i += 1; i < lines.length && !lines[i].trim().startsWith(fence[2]); i += 1) body.push(lines[i].slice(fence[1].length));
      i += 1;
      html.push(`<pre><code>${code(body.join('\n'), fence[3])}</code></pre>`);
    } else if (heading) {
      const level = heading[1].length;
      const base = slug(heading[2].replace(/`/g, ''));
      const seen = ids.get(base) ?? 0;
      ids.set(base, seen + 1);
      html.push(`<h${level} id="${seen ? `${base}-${seen}` : base}">${inline(heading[2], link)}</h${level}>`);
      i += 1;
    } else if (line.startsWith('>')) {
      const body = [];
      for (; lines[i]?.startsWith('>'); i += 1) body.push(lines[i].replace(/^>\s?/, ''));
      html.push(`<blockquote>${markdown(body.join('\n'), { link, code })}</blockquote>`);
    } else if (line.trim().startsWith('|') && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1] ?? '')) {
      const head = cells(line);
      const rows = [];
      for (i += 2; lines[i]?.trim().startsWith('|'); i += 1) rows.push(cells(lines[i]));
      const row = (values, tag) => `<tr>${head.map((_, n) => `<${tag}>${inline(values[n] ?? '', link)}</${tag}>`).join('')}</tr>`;
      html.push(`<div class="tabela"><table><thead>${row(head, 'th')}</thead><tbody>${rows.map((r) => row(r, 'td')).join('')}</tbody></table></div>`);
    } else if (ITEM.test(line)) {
      html.push(list(line.match(ITEM)[1].length));
    } else if (line.trim().startsWith('<')) {
      i += 1; // surowego HTML-a (logo, plakietki) nie przenosimy
    } else {
      const body = [line.trim()];
      for (i += 1; i < lines.length && lines[i].trim() && !startsBlock(lines[i]); i += 1) body.push(lines[i].trim());
      html.push(`<p>${inline(body.join(' '), link)}</p>`);
    }
  }
  return html.join('\n');
}
