#!/usr/bin/env node
/**
 * Build human-facing PDF publications from Markdown sources in guides/ and versions/haiwai-v1.2/qa.md
 * using zero external npm dependencies + Headless Google Chrome.
 *
 * Outputs:
 *   dist/BYD-So-tay-Gan-nhan-V1.6.pdf
 *   dist/BYD-To-tra-nhanh-Phim-tat-va-Thuoc-tinh.pdf
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');

function findChromeBin() {
  const candidates = [
    process.env.CHROME_BIN,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Google Chrome executable. Set CHROME_BIN environment variable.');
}

const CHROME_BIN = findChromeBin();

const BUILD_DATE = '2026-12-26';

// ==================== PUBLICATION DEFINITIONS ====================

const PUBLICATIONS = [
  {
    id: 'handbook',
    outFile: 'BYD-So-tay-Gan-nhan-V1.6.pdf',
    title: 'Sổ tay Gán nhãn Đường BEV / 4D — BYD',
    shortTitle: 'Sổ tay Gán nhãn BYD (Nước ngoài V1.6)',
    subtitle: 'Quy chuẩn Thị trường Nước ngoài V1.6 · SOP Nền tảng Web · Thuật ngữ · Q&A Thực hành',
    versionBadge: 'Nước ngoài V1.6 (2026-12-23) · SOP Web (2026-12-23)',
    hasCover: true,
    hasToc: true,
    compact: false,
    chapters: [
      { id: 'ch-00', relPath: 'guides/00-phim-tat-va-thao-tac-web.md', label: '00. Phím tắt & Thao tác Nền tảng Web' },
      { id: 'ch-01', relPath: 'guides/01-lane.md', label: '01. Lane — Đường tâm làn (V1.6)' },
      { id: 'ch-02', relPath: 'guides/02-border.md', label: '02. Border — Vạch làn đường (V1.6)' },
      { id: 'ch-03', relPath: 'guides/03-roadedge.md', label: '03. Roadedge — Mép đường (V1.6)' },
      { id: 'ch-04', relPath: 'guides/04-stopline.md', label: '04. Stopline — Vạch dừng (V1.6)' },
      { id: 'ch-05', relPath: 'guides/05-roadmarker.md', label: '05. Roadmarker — Ký hiệu mặt đường (V1.6)' },
      { id: 'ch-06', relPath: 'guides/06-goodpolygon-va-kiem-duyet.md', label: '06. Phạm vi hợp lệ, Goodpolygon & Kiểm duyệt (QC)' },
      { id: 'ch-07', relPath: 'guides/07-bang-thuoc-tinh-nhanh.md', label: '07. Bảng tra cứu thuộc tính nhanh' },
      { id: 'ch-08', relPath: 'guides/thuat-ngu/lan-thuy-trieu.md', label: 'Thuật ngữ 1 · Làn thủy triều (潮汐车道)', titlePrefix: 'Thuật ngữ 1 · ' },
      { id: 'ch-09', relPath: 'guides/thuat-ngu/quan-he-topo.md', label: 'Thuật ngữ 2 · Quan hệ topo (拓扑关系)', titlePrefix: 'Thuật ngữ 2 · ' },
      { id: 'ch-10', relPath: 'guides/thuat-ngu/entrance-confusion.md', label: 'Thuật ngữ 3 · Nhầm lẫn cạnh lối vào (300-10)', titlePrefix: 'Thuật ngữ 3 · ' },
      { id: 'ch-11', relPath: 'versions/haiwai-v1.2/qa.md', label: 'Phụ lục Q&A · 21 Tình huống Thực hành (V1.6)', titlePrefix: 'Phụ lục Q&A · ', stripSections: ['Mục lục tra cứu nhanh'] },
    ],
  },
  {
    id: 'cheatsheet',
    outFile: 'BYD-To-tra-nhanh-Phim-tat-va-Thuoc-tinh.pdf',
    title: 'Tờ tra nhanh Phím tắt Web & Bảng Thuộc tính BYD',
    shortTitle: 'Tờ tra nhanh Phím tắt & Thuộc tính BYD (V1.6)',
    subtitle: 'Bản cô đọng in dán bàn — Thiết lập F3/R, Phím tắt Web, Mẹo thao tác & Bảng thuộc tính V1.6 / 300-10',
    versionBadge: 'Nước ngoài V1.6 · Đối chiếu 300-10 v3.2.1',
    hasCover: false,
    hasToc: false,
    compact: true,
    chapters: [
      {
        id: 'cs-00',
        relPath: 'guides/00-phim-tat-va-thao-tac-web.md',
        label: 'A. Phím tắt & Thiết lập Nền tảng Web',
        overrideTitle: 'A. Phím tắt, Thiết lập Bắt buộc & Mẹo Thao tác Web',
        onlySections: ['1. Hai phím thiết lập BẮT BUỘC trước khi vẽ', '2. Bảng phím tắt thường dùng (phân theo ngữ cảnh)', '5. Mẹo thao tác nhanh & Tránh 5 lỗi hay gặp nhất trên web'],
      },
      {
        id: 'cs-07',
        relPath: 'guides/07-bang-thuoc-tinh-nhanh.md',
        label: 'B. Bảng tra cứu thuộc tính nhanh (V1.6 & 300-10)',
        overrideTitle: 'B. Bảng tra cứu thuộc tính nhanh (V1.6 & mã 300-10 v3.2.1)',
      },
    ],
  },
];

// ==================== HELPERS ====================

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function resolveAssetHref(src, sourceDir, missingList) {
  if (/^https?:\/\//i.test(src)) return { href: src, isSvg: false };
  const abs = path.resolve(sourceDir, src);
  if (!fs.existsSync(abs)) {
    missingList.push({ sourceDir, src, abs });
    return { href: pathToFileURL(abs).href, isSvg: false };
  }
  // Prefer vector SVG source for diagrams-vi when printing PDF!
  if (abs.includes(`${path.sep}diagrams-vi${path.sep}`) && abs.endsWith('.png')) {
    const svgCand = abs.replace(/\.png$/, '.svg');
    if (fs.existsSync(svgCand)) {
      return { href: pathToFileURL(svgCand).href, isSvg: true };
    }
  }
  return { href: pathToFileURL(abs).href, isSvg: abs.endsWith('.svg') };
}

function renderInlineMath(expr) {
  const formatted = expr
    .replace(/\\lfloor/g, '⌊')
    .replace(/\\rfloor/g, '⌋')
    .replace(/\\ge/g, '≥')
    .replace(/\\le/g, '≤')
    .replace(/\\neq/g, '≠')
    .replace(/\\times/g, '×')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .trim();
  return `<span class="math">${escapeHtml(formatted)}</span>`;
}

function renderInline(text, ctx, sharedTokens = null) {
  if (!text) return '';
  const isRoot = sharedTokens === null;
  const tokens = sharedTokens || [];
  const stash = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000${idx}\uE001`;
  };

  // Preserve intentional <br> tags used inside Markdown tables
  let s = text.replace(/<br\s*\/?>/gi, () => stash('<br/>'));

  // Inline code spans (supports escaped backtick like `Alt + \``)
  s = s.replace(/`((?:\\`|[^`])+)`/g, (_, code) =>
    stash(`<code>${escapeHtml(code.replace(/\\`/g, '`'))}</code>`)
  );

  // Inline math $...$
  s = s.replace(/\$([^$\n]+)\$/g, (_, expr) => stash(renderInlineMath(expr)));

  // Images ![alt](src)
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    const { href, isSvg } = resolveAssetHref(src.trim(), ctx.sourceDir, ctx.missingAssets);
    const cls = isSvg ? 'inline-img diagram-svg' : 'inline-img';
    return stash(`<img class="${cls}" src="${href}" alt="${escapeHtml(alt)}"/>`);
  });

  // Links [label](href)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawHref) => {
    const renderedLabel = renderInline(label, ctx, tokens);
    const href = rawHref.trim();
    if (/^https?:\/\//i.test(href)) {
      return stash(`<a href="${escapeHtml(href)}">${renderedLabel}</a>`);
    }
    if (href.startsWith('#')) {
      return stash(`<a href="#${ctx.chapterId}-${slugify(href.slice(1))}">${renderedLabel}</a>`);
    }
    const [filePart] = href.split('#');
    const targetAbs = path.resolve(ctx.sourceDir, filePart);
    const targetRel = path.relative(ROOT, targetAbs).replace(/\\/g, '/');
    const targetChapterId = ctx.chapterMap.get(targetRel);
    if (targetChapterId) {
      return stash(`<a class="internal-ref" href="#${targetChapterId}">${renderedLabel}</a>`);
    }
    // External repo doc not included in this PDF: render as clean text reference (no dead PDF link)
    return stash(`<span class="doc-ref">${renderedLabel}</span>`);
  });

  // Escape remaining raw HTML characters
  s = escapeHtml(s);

  // Bold + italic, bold, italic
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(>\[—–·])\*([^*\n]+?)\*(?=$|[\s.,;:!?)\]—–·<])/g, '$1<em>$2</em>');

  // Restore stashed HTML tokens (iteratively for nested tokens, only at root call)
  if (isRoot) {
    while (/\uE000\d+\uE001/.test(s)) {
      s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
    }
  }
  return s;
}

// ==================== SECTION FILTERING ====================

function preprocessMarkdown(raw, chapter) {
  let lines = raw.replace(/\r\n/g, '\n').split('\n');

  // Drop web navigation & source header blockquotes at top of file
  const filtered = [];
  let seenH2 = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('## ')) seenH2 = true;
    if (!seenH2 && /^>\s*(\*\*(Nguồn|Quay lại|Tài liệu quy chuẩn chính|Thuật ngữ bổ trợ|Mục đích):\*\*|Thuộc bộ \[)/.test(line)) {
      continue;
    }
    if (!seenH2 && /^---\s*$/.test(line)) {
      continue;
    }
    filtered.push(line);
  }
  lines = filtered;

  // Optional section include/exclude filter (by ## heading text)
  if (chapter.onlySections || chapter.stripSections) {
    const out = [];
    let currentH2 = null;
    let keep = true;
    for (const line of lines) {
      if (line.startsWith('# ')) {
        out.push(line);
        continue;
      }
      if (line.startsWith('## ')) {
        currentH2 = line.slice(3).trim();
        if (chapter.onlySections) {
          keep = chapter.onlySections.some((s) => currentH2.includes(s));
        } else if (chapter.stripSections) {
          keep = !chapter.stripSections.some((s) => currentH2.includes(s));
        }
      }
      if (keep) out.push(line);
    }
    lines = out;
  }

  return lines;
}

// ==================== MARKDOWN BLOCK PARSER ====================

function isImageOnlyLine(line) {
  const t = line.trim();
  if (!t.startsWith('![')) return false;
  // Matches one or more ![alt](src) separated only by whitespace
  const stripped = t.replace(/!\[[^\]]*\]\([^)]+\)/g, '').trim();
  return stripped === '';
}

function renderFigureLine(line, nextLine, ctx) {
  const matches = [...line.trim().matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)];
  let caption = '';
  let consumedNext = false;
  if (nextLine && /^\*[^*].*\*$/.test(nextLine.trim())) {
    caption = renderInline(nextLine.trim().slice(1, -1), ctx);
    consumedNext = true;
  }

  if (matches.length >= 2) {
    const imgs = matches
      .map((m) => {
        const { href, isSvg } = resolveAssetHref(m[2].trim(), ctx.sourceDir, ctx.missingAssets);
        const cls = isSvg ? 'diagram-svg' : 'bev-img';
        return `<figure class="pair-item"><img class="${cls}" src="${href}" alt="${escapeHtml(m[1])}"/>${
          m[1] ? `<figcaption>${escapeHtml(m[1])}</figcaption>` : ''
        }</figure>`;
      })
      .join('');
    return {
      html: `<div class="img-pair">${imgs}</div>${caption ? `<p class="fig-note">${caption}</p>` : ''}`,
      consumedNext,
    };
  }

  const m = matches[0];
  const { href, isSvg } = resolveAssetHref(m[2].trim(), ctx.sourceDir, ctx.missingAssets);
  const cls = isSvg ? 'diagram-svg' : 'bev-img';
  const figClass = isSvg ? 'fig-diagram' : 'fig-photo';
  const capText = caption || (isSvg ? '' : escapeHtml(m[1]));
  return {
    html: `<figure class="${figClass}"><img class="${cls}" src="${href}" alt="${escapeHtml(m[1])}"/>${
      capText ? `<figcaption>${capText}</figcaption>` : ''
    }</figure>`,
    consumedNext,
  };
}

function parseTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let cur = '';
  let inCode = false;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '\\' && i + 1 < trimmed.length) {
      cur += ch + trimmed[i + 1];
      i++;
      continue;
    }
    if (ch === '`') inCode = !inCode;
    if (ch === '|' && !inCode) {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

function parseTableAlignments(sepLine) {
  return parseTableRow(sepLine).map((c) => {
    const t = c.trim();
    if (t.startsWith(':') && t.endsWith(':')) return 'center';
    if (t.endsWith(':')) return 'right';
    return 'left';
  });
}

function renderList(lines, startIdx, baseIndent, ctx) {
  const firstMatch = lines[startIdx].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
  const ordered = /^\d+\./.test(firstMatch[2]);
  const tag = ordered ? 'ol' : 'ul';
  let i = startIdx;
  const items = [];

  while (i < lines.length) {
    const line = lines[i];
    const m = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (!m) break;
    const indent = m[1].length;
    const isOrd = /^\d+\./.test(m[2]);
    if (indent < baseIndent || (indent === baseIndent && isOrd !== ordered)) break;
    if (indent > baseIndent) break;

    let itemHtml = renderInline(m[3], ctx);
    const extraBlocks = [];
    i++;

    while (i < lines.length) {
      const nxt = lines[i];
      if (nxt.trim() === '') {
        // Look ahead to see if continuation/nested block follows
        let peek = i + 1;
        while (peek < lines.length && lines[peek].trim() === '') peek++;
        if (peek < lines.length) {
          const pLine = lines[peek];
          const pIndent = pLine.match(/^(\s*)/)[1].length;
          if (pIndent > baseIndent && (isImageOnlyLine(pLine) || /^\s*([-*]|\d+\.)\s+/.test(pLine) || /^\s*\|/.test(pLine))) {
            i = peek;
            continue;
          }
        }
        i++;
        break;
      }

      const nestedList = nxt.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
      if (nestedList) {
        const nIndent = nestedList[1].length;
        if (nIndent > baseIndent) {
          const sub = renderList(lines, i, nIndent, ctx);
          extraBlocks.push(sub.html);
          i = sub.nextIdx;
          continue;
        }
        break;
      }

      const ind = nxt.match(/^(\s*)/)[1].length;
      if (ind > baseIndent) {
        if (isImageOnlyLine(nxt)) {
          const fig = renderFigureLine(nxt, lines[i + 1], ctx);
          extraBlocks.push(fig.html);
          i += fig.consumedNext ? 2 : 1;
          continue;
        }
        // Indented table inside list item (e.g. 02-border.md Rule 6)
        if (nxt.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
          const tbl = renderTable(lines, i, ctx);
          extraBlocks.push(tbl.html);
          i = tbl.nextIdx;
          continue;
        }
        // Continuation text line
        itemHtml += ' ' + renderInline(nxt.trim(), ctx);
        i++;
        continue;
      }
      break;
    }

    items.push(`<li>${itemHtml}${extraBlocks.join('')}</li>`);
  }

  return { html: `<${tag}>${items.join('')}</${tag}>`, nextIdx: i };
}

function renderTable(lines, startIdx, ctx) {
  const headers = parseTableRow(lines[startIdx]);
  const aligns = parseTableAlignments(lines[startIdx + 1]);
  let i = startIdx + 2;
  const rows = [];
  while (i < lines.length && lines[i].trim().startsWith('|')) {
    rows.push(parseTableRow(lines[i]));
    i++;
  }

  const hasImg = rows.some((r) => r.some((c) => c.includes('![')));
  const tblClass = hasImg ? 'data-table has-thumbs' : 'data-table';
  const ths = headers
    .map((h, idx) => `<th style="text-align:${aligns[idx] || 'left'}">${renderInline(h, ctx)}</th>`)
    .join('');
  const trs = rows
    .map(
      (r) =>
        `<tr>${r
          .map((c, idx) => `<td style="text-align:${aligns[idx] || 'left'}">${renderInline(c, ctx)}</td>`)
          .join('')}</tr>`
    )
    .join('');

  return {
    html: `<table class="${tblClass}"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`,
    nextIdx: i,
  };
}

function renderChapter(chapter, pub, chapterMap, missingAssets) {
  const absPath = path.join(ROOT, chapter.relPath);
  const raw = fs.readFileSync(absPath, 'utf8');
  const lines = preprocessMarkdown(raw, chapter);
  const ctx = {
    chapterId: chapter.id,
    sourceDir: path.dirname(absPath),
    chapterMap,
    missingAssets,
  };

  const sections = []; // For TOC sub-entries
  const htmlParts = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === '') {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      htmlParts.push('<hr/>');
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      htmlParts.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      let text = hMatch[2].trim();
      if (level === 1) {
        if (chapter.overrideTitle) text = chapter.overrideTitle;
        else if (chapter.titlePrefix) text = chapter.titlePrefix + text;
        htmlParts.push(`<h1 id="${chapter.id}" class="chapter-title">${renderInline(text, ctx)}</h1>`);
      } else {
        const secId = `${chapter.id}-${slugify(text)}`;
        if (level === 2) {
          sections.push({ id: secId, text: text.replace(/[`*]/g, '') });
        }
        htmlParts.push(`<h${level} id="${secId}">${renderInline(text, ctx)}</h${level}>`);
      }
      i++;
      continue;
    }

    // Blockquote / Callout
    if (trimmed.startsWith('>')) {
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const joined = bqLines.join('<br/>');
      const isWarn = /CẤM|KHÔNG|bắt buộc|KPI|Lưu ý/i.test(joined);
      htmlParts.push(`<blockquote class="${isWarn ? 'callout callout-warn' : 'callout'}">${renderInline(joined, ctx)}</blockquote>`);
      continue;
    }

    // Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const tbl = renderTable(lines, i, ctx);
      htmlParts.push(tbl.html);
      i = tbl.nextIdx;
      continue;
    }

    // Standalone image(s)
    if (isImageOnlyLine(line)) {
      const fig = renderFigureLine(line, lines[i + 1], ctx);
      htmlParts.push(fig.html);
      i += fig.consumedNext ? 2 : 1;
      continue;
    }

    // List
    const listMatch = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (listMatch) {
      const lst = renderList(lines, i, listMatch[1].length, ctx);
      htmlParts.push(lst.html);
      i = lst.nextIdx;
      continue;
    }

    // Paragraph (gather consecutive plain text lines)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^#{1,4}\s/.test(lines[i].trim()) &&
      !/^---+$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('|') &&
      !/^(\s*)([-*]|\d+\.)\s+/.test(lines[i]) &&
      !isImageOnlyLine(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    htmlParts.push(`<p>${renderInline(paraLines.join(' '), ctx)}</p>`);
  }

  return {
    id: chapter.id,
    label: chapter.label,
    sections,
    html: `<section class="chapter" id="sec-${chapter.id}">${htmlParts.join('\n')}</section>`,
  };
}

// ==================== HTML DOCUMENT SHELL & PRINT CSS ====================

function buildCoverHtml(pub) {
  return `
  <section class="cover-page">
    <div class="cover-top-bar"></div>
    <div class="cover-inner">
      <div class="cover-kicker">TÀI LIỆU ĐÀO TẠO &amp; TRA CỨU GÁN NHÃN · BYD STATIC PERCEPTION</div>
      <h1 class="cover-title">${escapeHtml(pub.title)}</h1>
      <p class="cover-subtitle">${escapeHtml(pub.subtitle)}</p>

      <div class="cover-meta-grid">
        <div class="meta-card">
          <div class="meta-label">Phiên bản quy chuẩn</div>
          <div class="meta-value">Nước ngoài V1.6 (2026-12-23)</div>
        </div>
        <div class="meta-card">
          <div class="meta-label">SOP nền tảng Web</div>
          <div class="meta-value">Overseas SOP (2026-12-23)</div>
        </div>
        <div class="meta-card">
          <div class="meta-label">Đối chiếu bổ trợ</div>
          <div class="meta-value">300-10 v3.2.1 (mã 0..99, 101–106, KPI 4.1)</div>
        </div>
        <div class="meta-card">
          <div class="meta-label">Ngày đóng gói bản in</div>
          <div class="meta-value">${BUILD_DATE}</div>
        </div>
      </div>

      <div class="cover-quickbox">
        <div class="quickbox-title">Ghi nhớ nhanh 5 đối tượng cốt lõi &amp; hướng vẽ hình học</div>
        <table class="cover-table">
          <thead>
            <tr>
              <th>Đối tượng</th>
              <th>Hình học</th>
              <th>Quy tắc hướng điểm bắt buộc</th>
              <th>Phím nhanh</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Lane</strong> (Đường tâm làn)</td><td>Polyline</td><td>Khớp hướng xe chạy · Snap topo góc &lt; 45°</td><td><code>K</code> / <code>L</code> / <code>H</code></td></tr>
            <tr><td><strong>Border</strong> (Vạch làn đường)</td><td>Polyline</td><td>Khớp hướng xe chạy · Đổi loại ngắt &amp; snap</td><td><code>L</code> / <code>J</code> / <code>Y</code> / <code>Shift+R</code></td></tr>
            <tr><td><strong>Roadedge</strong> (Mép đường)</td><td>Polyline</td><td>Khớp hướng làn · Ngã rẽ ngược chiều hở ≤ 40 cm</td><td><code>L</code> / <code>H</code> (lùi lòng đường)</td></tr>
            <tr><td><strong>Stopline</strong> (Vạch dừng)</td><td>Polyline (2 điểm)</td><td>Đoạn thẳng 2 điểm (trái → phải), snap Border</td><td><code>L</code></td></tr>
            <tr><td><strong>RoadMarker &amp; Goodpolygon</strong></td><td>Polygon / Rotated Rect</td><td>Đa giác <strong>ngược kim đồng hồ</strong> · Mũi tên theo hướng xe</td><td><code>T</code> / <code>Q</code> / <code>W</code></td></tr>
          </tbody>
        </table>
      </div>

      <div class="cover-footer-note">
        <strong>Thiết lập bắt buộc trước khi vẽ:</strong> TẮT <code>F3</code> (bắt dính điểm) · BẬT <code>R</code> (khóa kéo cả đối tượng) · Kiểm tra 100% <code>Warning Tool</code> trước khi nộp.
      </div>
    </div>
  </section>`;
}

function buildTocHtml(renderedChapters) {
  const items = renderedChapters
    .map((ch) => {
      const subs = ch.sections
        .map((s) => `<li><a href="#${s.id}">${escapeHtml(s.text)}</a></li>`)
        .join('');
      return `
      <div class="toc-group">
        <div class="toc-ch"><a href="#${ch.id}">${escapeHtml(ch.label)}</a></div>
        ${subs ? `<ul class="toc-subs">${subs}</ul>` : ''}
      </div>`;
    })
    .join('');

  return `
  <section class="toc-page">
    <h1 class="toc-title">Mục lục tài liệu</h1>
    <p class="toc-hint">Mọi tiêu đề bên dưới đều có thể bấm trực tiếp để nhảy tới chương tương ứng trên trình xem PDF (hoặc dùng thanh Bookmarks bên trái).</p>
    <div class="toc-columns">${items}</div>
  </section>`;
}

function buildCss(pub) {
  const isCompact = pub.compact;
  return `
  @page {
    size: A4 portrait;
    margin: ${isCompact ? '10mm 9mm 11mm 9mm' : '16mm 13mm 16mm 13mm'};
    @top-left {
      content: "${pub.shortTitle}";
      font-family: 'Noto Sans', 'Noto Sans CJK SC', sans-serif;
      font-size: 8pt;
      color: #64748B;
      border-bottom: 0.5pt solid #E2E8F0;
      padding-bottom: 4pt;
      margin-bottom: 6pt;
    }
    @top-right {
      content: "${pub.versionBadge}";
      font-family: 'Noto Sans', 'Noto Sans CJK SC', sans-serif;
      font-size: 8pt;
      color: #64748B;
      border-bottom: 0.5pt solid #E2E8F0;
      padding-bottom: 4pt;
      margin-bottom: 6pt;
    }
    @bottom-left {
      content: "Tài liệu nội bộ · byd-documents";
      font-family: 'Noto Sans', 'Noto Sans CJK SC', sans-serif;
      font-size: 8pt;
      color: #94A3B8;
      border-top: 0.5pt solid #E2E8F0;
      padding-top: 4pt;
    }
    @bottom-right {
      content: "Trang " counter(page) " / " counter(pages);
      font-family: 'Noto Sans', 'Noto Sans CJK SC', sans-serif;
      font-size: 8pt;
      font-weight: 600;
      color: #475569;
      border-top: 0.5pt solid #E2E8F0;
      padding-top: 4pt;
    }
  }

  @page cover {
    margin: 0;
    @top-left { content: none; }
    @top-right { content: none; }
    @bottom-left { content: none; }
    @bottom-right { content: none; }
  }

  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    font-family: 'Noto Sans', 'Noto Sans CJK SC', 'Liberation Sans', sans-serif;
    font-size: ${isCompact ? '8pt' : '9.5pt'};
    line-height: ${isCompact ? '1.32' : '1.52'};
    color: #1E293B;
    background: #FFFFFF;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Cover page */
  .cover-page {
    page: cover;
    width: 210mm;
    height: 297mm;
    background: #FFFFFF;
    position: relative;
    display: flex;
    flex-direction: column;
    break-after: page;
  }
  .cover-top-bar {
    height: 14mm;
    background: linear-gradient(90deg, #0F172A 0%, #1D4ED8 60%, #16A34A 100%);
  }
  .cover-inner {
    padding: 20mm 18mm 16mm 18mm;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .cover-kicker {
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #1D4ED8;
    margin-bottom: 6mm;
  }
  .cover-title {
    font-size: 26pt;
    line-height: 1.2;
    font-weight: 800;
    color: #0F172A;
    margin: 0 0 5mm 0;
    border: none;
    padding: 0;
  }
  .cover-subtitle {
    font-size: 11.5pt;
    color: #475569;
    margin: 0 0 12mm 0;
  }
  .cover-meta-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5mm;
    margin-bottom: 12mm;
  }
  .meta-card {
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-left: 3.5px solid #1D4ED8;
    border-radius: 6px;
    padding: 4mm 5mm;
  }
  .meta-label { font-size: 8pt; text-transform: uppercase; letter-spacing: 0.04em; color: #64748B; margin-bottom: 1.5mm; }
  .meta-value { font-size: 10pt; font-weight: 700; color: #0F172A; }

  .cover-quickbox {
    background: #F8FAFC;
    border: 1px solid #CBD5E1;
    border-radius: 8px;
    padding: 5mm;
    margin-bottom: auto;
  }
  .quickbox-title {
    font-size: 10.5pt;
    font-weight: 700;
    color: #0F172A;
    margin-bottom: 3.5mm;
  }
  .cover-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.6pt;
  }
  .cover-table th {
    background: #E2E8F0;
    color: #0F172A;
    font-weight: 700;
    text-align: left;
    padding: 2.2mm 2.5mm;
    border: 1px solid #CBD5E1;
  }
  .cover-table td {
    background: #FFFFFF;
    padding: 2.2mm 2.5mm;
    border: 1px solid #E2E8F0;
    vertical-align: top;
  }
  .cover-footer-note {
    margin-top: 8mm;
    background: #FEF2F2;
    border: 1px solid #FCA5A5;
    border-left: 4px solid #DC2626;
    border-radius: 6px;
    padding: 3.5mm 4.5mm;
    font-size: 9pt;
    color: #991B1B;
  }

  /* Compact Cheat Sheet Banner */
  .compact-banner {
    background: linear-gradient(90deg, #0F172A 0%, #1E3A8A 100%);
    color: #FFFFFF;
    border-radius: 6px;
    padding: 3.5mm 5mm;
    margin-bottom: 4mm;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .compact-banner h1 {
    margin: 0;
    font-size: 13pt;
    color: #FFFFFF;
    border: none;
    padding: 0;
  }
  .compact-banner .sub {
    font-size: 8pt;
    color: #CBD5E1;
    margin-top: 1mm;
  }
  .compact-banner .badge {
    font-size: 7.5pt;
    font-weight: 700;
    background: rgba(255,255,255,0.16);
    padding: 1.5mm 3mm;
    border-radius: 4px;
    white-space: nowrap;
  }

  /* TOC Page */
  .toc-page {
    break-after: page;
  }
  .toc-title {
    font-size: 14.5pt;
    font-weight: 800;
    color: #0F172A;
    margin: 0 0 1.5mm 0;
    padding-bottom: 2mm;
    border-bottom: 2px solid #1D4ED8;
  }
  .toc-hint {
    font-size: 8pt;
    color: #64748B;
    margin: 0 0 3.5mm 0;
  }
  .toc-columns {
    column-count: 2;
    column-gap: 5.5mm;
  }
  .toc-group {
    break-inside: avoid;
    margin-bottom: 2.2mm;
    padding: 1.6mm 2.4mm;
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 5px;
  }
  .toc-ch a {
    font-size: 8.3pt;
    font-weight: 700;
    color: #0F172A;
    text-decoration: none;
  }
  .toc-subs {
    margin: 1mm 0 0 0;
    padding-left: 3.6mm;
    list-style: disc;
  }
  .toc-subs li {
    margin: 0.45mm 0;
    font-size: 7.4pt;
    line-height: 1.3;
    color: #475569;
  }
  .toc-subs a {
    color: #334155;
    text-decoration: none;
  }

  /* Chapters & Typography */
  .chapter {
    ${isCompact ? 'margin-bottom: 4mm;' : 'break-before: page;'}
  }
  ${isCompact ? '#sec-cs-07 { break-before: page; }' : ''}

  h1.chapter-title {
    font-size: ${isCompact ? '11.5pt' : '15pt'};
    font-weight: 800;
    color: #0F172A;
    margin: 0 0 ${isCompact ? '2.5mm' : '4mm'} 0;
    padding: ${isCompact ? '1.8mm 3mm' : '2.8mm 4mm'};
    background: #F1F5F9;
    border-left: 4px solid #1D4ED8;
    border-radius: 0 6px 6px 0;
    break-after: avoid;
  }
  h2 {
    font-size: ${isCompact ? '9.8pt' : '11.8pt'};
    font-weight: 700;
    color: #0F172A;
    margin: ${isCompact ? '3mm 0 1.8mm 0' : '5.5mm 0 2.5mm 0'};
    padding-bottom: 1.2mm;
    border-bottom: 1px solid #CBD5E1;
    break-after: avoid;
  }
  h3 {
    font-size: ${isCompact ? '9pt' : '10.3pt'};
    font-weight: 700;
    color: #1E3A8A;
    margin: ${isCompact ? '2.2mm 0 1.2mm 0' : '4mm 0 1.8mm 0'};
    break-after: avoid;
  }
  h4 {
    font-size: 9.5pt;
    font-weight: 700;
    color: #334155;
    margin: 3mm 0 1.2mm 0;
    break-after: avoid;
  }

  p { margin: 0 0 ${isCompact ? '1.6mm' : '2.4mm'} 0; }
  ul, ol { margin: 0 0 ${isCompact ? '1.8mm' : '2.6mm'} 0; padding-left: 5.5mm; }
  li { margin-bottom: ${isCompact ? '0.8mm' : '1.3mm'}; }
  li > ul, li > ol { margin-top: 1mm; margin-bottom: 1mm; }

  hr {
    border: none;
    border-top: 0.6pt solid #E2E8F0;
    margin: ${isCompact ? '2mm 0' : '3.5mm 0'};
  }

  a { color: #1D4ED8; text-decoration: none; }
  .doc-ref { color: #334155; font-weight: 600; }

  code {
    font-family: 'Noto Sans Mono', 'Noto Sans Mono CJK SC', 'Liberation Mono', monospace;
    font-size: ${isCompact ? '7.8pt' : '8.5pt'};
    background: #F1F5F9;
    color: #0F172A;
    padding: 0.4pt 2.5pt;
    border-radius: 3px;
    border: 0.4pt solid #E2E8F0;
  }
  .math {
    font-style: normal;
    font-weight: 600;
    color: #0F172A;
    background: #F8FAFC;
    padding: 0.3pt 2.5pt;
    border-radius: 3px;
  }

  blockquote.callout {
    margin: 2.5mm 0;
    padding: 2.5mm 3.5mm;
    background: #EFF6FF;
    border: 0.8pt solid #BFDBFE;
    border-left: 3.5px solid #2563EB;
    border-radius: 0 5px 5px 0;
    font-size: ${isCompact ? '8pt' : '9pt'};
    color: #1E3A8A;
    break-inside: avoid;
  }
  blockquote.callout-warn {
    background: #FFF7ED;
    border-color: #FED7AA;
    border-left-color: #EA580C;
    color: #9A3412;
  }

  /* Tables */
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: ${isCompact ? '1.3mm 0 2mm 0' : '2.5mm 0 4mm 0'};
    font-size: ${isCompact ? '7.3pt' : '8.6pt'};
    line-height: ${isCompact ? '1.28' : '1.38'};
  }
  table.data-table thead { display: table-header-group; }
  table.data-table tr { break-inside: avoid; }
  table.data-table th {
    background: #F1F5F9;
    color: #0F172A;
    font-weight: 700;
    padding: ${isCompact ? '1.1mm 1.6mm' : '2mm 2.4mm'};
    border: 0.7pt solid #CBD5E1;
  }
  table.data-table td {
    padding: ${isCompact ? '1.05mm 1.6mm' : '1.9mm 2.4mm'};
    border: 0.6pt solid #E2E8F0;
    vertical-align: top;
  }
  table.data-table tbody tr:nth-child(even) td {
    background: #FAFBFD;
  }
  table.data-table.has-thumbs td img.inline-img {
    max-width: 54mm;
    max-height: 28mm;
    width: auto;
    height: auto;
    display: inline-block;
    margin: 1mm 1mm 1mm 0;
    border: 0.5pt solid #CBD5E1;
    border-radius: 3px;
    vertical-align: middle;
  }
  table.data-table.has-thumbs td img.diagram-svg {
    max-width: 56mm;
    max-height: 34mm;
    border: none;
  }

  /* Standalone Figures & Diagrams */
  figure {
    margin: 3mm 0 3.5mm 0;
    padding: 0;
    text-align: center;
    break-inside: avoid;
  }
  figure.fig-diagram img.diagram-svg {
    max-width: 100%;
    max-height: 112mm;
    width: auto;
    height: auto;
    display: block;
    margin: 0 auto;
  }
  figure.fig-photo img.bev-img {
    max-width: 92%;
    max-height: 82mm;
    width: auto;
    height: auto;
    display: block;
    margin: 0 auto;
    border: 0.8pt solid #CBD5E1;
    border-radius: 5px;
    padding: 1mm;
    background: #FFFFFF;
  }
  figcaption, .fig-note {
    font-size: 8.2pt;
    font-style: italic;
    color: #475569;
    margin-top: 1.5mm;
    text-align: center;
  }

  /* Side-by-side image pairs */
  .img-pair {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5mm;
    margin: 3mm 0 3.5mm 0;
    break-inside: avoid;
  }
  .img-pair figure.pair-item {
    margin: 0;
    background: #FAFBFD;
    border: 0.6pt solid #E2E8F0;
    border-radius: 5px;
    padding: 2mm;
  }
  .img-pair figure.pair-item img {
    max-width: 100%;
    max-height: 60mm;
    width: auto;
    height: auto;
    display: block;
    margin: 0 auto;
  }
  `;
}

function buildPublication(pub) {
  const chapterMap = new Map();
  for (const ch of pub.chapters) {
    chapterMap.set(ch.relPath.replace(/\\/g, '/'), ch.id);
  }
  const missingAssets = [];
  const renderedChapters = pub.chapters.map((ch) => renderChapter(ch, pub, chapterMap, missingAssets));

  if (missingAssets.length > 0) {
    console.error(`ERROR: Missing assets in ${pub.id}:`);
    for (const m of missingAssets) console.error(`  - ${m.src} (resolved: ${m.abs})`);
    process.exit(1);
  }

  const bodyParts = [];
  if (pub.hasCover) bodyParts.push(buildCoverHtml(pub));
  if (pub.compact) {
    bodyParts.push(`
      <div class="compact-banner">
        <div>
          <h1>${escapeHtml(pub.title)}</h1>
          <div class="sub">${escapeHtml(pub.subtitle)}</div>
        </div>
        <div class="badge">${escapeHtml(pub.versionBadge)}</div>
      </div>`);
  }
  if (pub.hasToc) bodyParts.push(buildTocHtml(renderedChapters));
  for (const ch of renderedChapters) bodyParts.push(ch.html);

  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8"/>
  <title>${escapeHtml(pub.title)}</title>
  <style>${buildCss(pub)}</style>
</head>
<body>
${bodyParts.join('\n')}
</body>
</html>`;

  fs.mkdirSync(DIST_DIR, { recursive: true });
  const htmlPath = path.join(DIST_DIR, `.${pub.id}.tmp.html`);
  const pdfPath = path.join(DIST_DIR, pub.outFile);
  fs.writeFileSync(htmlPath, html, 'utf8');

  execFileSync(
    CHROME_BIN,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--generate-pdf-document-outline',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );

  fs.unlinkSync(htmlPath);

  // Optimize oversized raster images with Ghostscript (keeps vectors, text & PDF bookmarks intact)
  const rawSizeMB = fs.statSync(pdfPath).size / (1024 * 1024);
  if (rawSizeMB > 5 && fs.existsSync('/usr/bin/gs')) {
    const optPath = `${pdfPath}.opt.pdf`;
    try {
      execFileSync(
        '/usr/bin/gs',
        [
          '-sDEVICE=pdfwrite',
          '-dCompatibilityLevel=1.5',
          '-dPDFSETTINGS=/printer',
          '-dDownsampleColorImages=true',
          '-dColorImageResolution=180',
          '-dColorImageDownsampleType=/Bicubic',
          '-dAutoRotatePages=/None',
          '-dNOPAUSE',
          '-dQUIET',
          '-dBATCH',
          `-sOutputFile=${optPath}`,
          pdfPath,
        ],
        { stdio: ['ignore', 'ignore', 'pipe'] }
      );
      if (fs.existsSync(optPath) && fs.statSync(optPath).size < fs.statSync(pdfPath).size) {
        fs.renameSync(optPath, pdfPath);
      } else if (fs.existsSync(optPath)) {
        fs.unlinkSync(optPath);
      }
    } catch {
      if (fs.existsSync(optPath)) fs.unlinkSync(optPath);
    }
  }

  const sizeMB = (fs.statSync(pdfPath).size / (1024 * 1024)).toFixed(2);
  console.log(`Built ${path.relative(ROOT, pdfPath)} (${sizeMB} MB, 0 missing assets)`);
}

function main() {
  if (!fs.existsSync(CHROME_BIN)) {
    console.error(`Chrome binary not found at ${CHROME_BIN}`);
    process.exit(1);
  }
  const target = process.argv[2] || '';
  const selected = PUBLICATIONS.filter((p) => !target || p.id === target);
  if (selected.length === 0) {
    console.error(`Unknown publication id: ${target}`);
    process.exit(1);
  }
  for (const pub of selected) buildPublication(pub);
}

main();
