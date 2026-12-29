#!/usr/bin/env node
/**
 * Export AI-ready Knowledge Base packages (Combo 2 files + All-in-one Multimodal PDF)
 * from normalized RAG contexts (contexts/general/2026-12-08/*.md),
 * 28 curated Vietnamese vector SVG Atlas diagrams (assets/diagrams-vi/*.svg), and
 * 12 real-world Q&A BEV/2D photos (assets/haiwai-v1.2/qa_*).
 *
 * Zero external npm dependencies + Headless Google Chrome.
 *
 * Outputs in dist/:
 *   1. dist/BYD-Knowledge-Base-V1.6.md          (ChatGPT / Gemini / NotebookLM clean text + rules)
 *   2. dist/BYD-Knowledge-Base-V1.6.jsonl       (Chunked VectorDB JSONL with metadata)
 *   3. dist/BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf (Visual Atlas: 28 SVGs + 12 Q&A BEV/2D photos)
 *   4. dist/BYD-Full-AI-Pack-V1.6.pdf           (All-in-one Multimodal PDF for Gemini / NotebookLM)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CTX_DIR = path.join(ROOT, 'contexts', 'general', '2026-12-08');
const DIAGRAM_DIR = path.join(ROOT, 'assets', 'diagrams-vi');
const HAIWAI_IMG_DIR = path.join(ROOT, 'assets', 'haiwai-v1.2');
const DIST_DIR = path.join(ROOT, 'dist');

const BUILD_DATE = '2026-12-29';
const SPEC_VERSION = 'V1.6 (2026-12-29 · SOP 12-28)';

// ==================== CURATED VISUAL ATLAS CATALOG ====================

const SVG_SECTIONS = [
  {
    id: 'sec-a',
    title: 'Phần A · Quy trình Web SOP & Phạm vi Goodpolygon (2 sơ đồ)',
    items: [
      { file: 'sop-workflow-11-steps.svg', title: 'Quy trình 11 bước tác nghiệp trên nền tảng Web', ref: 'SOP Web Mục 3.1–3.11' },
      { file: 'goodpolygon-margins.svg', title: 'Khoảng cách cạnh Goodpolygon (1/4, 1/2, sát RoadMarker) & chiều ngược kim đồng hồ', ref: 'SOP Mục 3.10 · V1.4 Mục 3.1.1–3.1.3' },
    ],
  },
  {
    id: 'sec-b',
    title: 'Phần B · Lane — Đường tâm làn & Quan hệ Topo (9 sơ đồ)',
    items: [
      { file: 'lane-topo-1-to-n-emergency.svg', title: 'Kết nối Topo 1→N / N→1 & Quy tắc cấm nối Làn khẩn cấp / Phi cơ giới', ref: 'V1.4 Mục 3.1.4 (7)' },
      { file: 'lane-width-expand-6m.svg', title: 'Mở rộng / thu hẹp dần bề rộng làn: ngưỡng ≥ 6 m chia 3 m/làn vs < 6 m', ref: 'V1.4 Mục 3.1.4 (8)' },
      { file: 'lane-lineless-n-to-n.svg', title: 'Khu vực không vạch N → N: cùng thuộc tính giữ liền vs đổi thuộc tính ngắt ưu tiên', ref: 'V1.4 Mục 3.1.4 (9)' },
      { file: 'lane-lineless-n-to-m.svg', title: 'Khu vực không vạch N → M (N, M ≥ 2): nối đủ cặp & gán Làn khu vực không vạch', ref: 'V1.4 Mục 3.1.4 (10)' },
      { file: 'lane-uturn-rules.svg', title: 'Làn quay đầu chuyên biệt & Quy tắc cấm xung đột vạch liền/đứt', ref: 'V1.4 Mục 3.2' },
      { file: 'lane-bus-bay-nonmotor.svg', title: 'Vịnh dừng xe buýt nằm ngoài làn xe phi cơ giới (vạch đứt vs vạch liền)', ref: 'V1.4 Mục 3.3' },
      { file: 'lane-parking-split-ge6m.svg', title: 'Đường có chỗ đỗ xe tổng rộng ≥ 6 m: bỏ phần đỗ xe & tách 1→N khi hết dãy đỗ', ref: 'V1.4 Mục 3.7 · Q&A #2–4, #13' },
      { file: 'lane-roundabout-right-turn.svg', title: 'Nhánh rẽ phải vòng xuyến: khoảng cách < 4 m (nối chung) vs > 4 m (tách riêng)', ref: 'V1.4 Mục 3.5 (4.2)' },
      { file: 'lane-lowgrade-and-construction.svg', title: 'Đường cấp thấp (ngưỡng 60 m, nhánh >10 m) & Thi công chắn một phần làn', ref: 'V1.4 Mục 3.10.1, 3.11.2' },
    ],
  },
  {
    id: 'sec-c',
    title: 'Phần C · Border — Vạch làn đường & Quy tắc Cắt / Không Cắt (6 sơ đồ)',
    items: [
      { file: 'border-double-sync-and-single-merge.svg', title: 'Ngắt đồng bộ vạch kép (< 50 cm) & Nối vạch đơn sang kép (chọn góc lệch nhỏ hơn)', ref: 'V1.4 Mục 3.1.5 (6, 8)' },
      { file: 'border-split-gap-and-4line-uturn.svg', title: 'Giao cắt 1↔nhiều (nối liền vs khe hở) & Cụm 4 vạch cung chữ U', ref: 'V1.4 Mục 3.1.5 (9, 10)' },
      { file: 'border-split-9-must-cut.svg', title: '9 Trường hợp BẮT BUỘC CẮT Border (phím Y) & Tính độc lập 2 vạch hai bên làn', ref: 'V1.4 Mục 3.1.5, 3.5, 3.15 · SOP 3.4.2' },
      { file: 'border-split-5-no-cut.svg', title: '5 Trường hợp KHÔNG CẮT Border & Phân biệt hai bên làn vs vạch kép', ref: 'V1.4 Mục 3.1.5, 3.5, 3.13 · Q&A #15' },
      { file: 'border-zigzag-markings.svg', title: 'Vạch giảm tốc zíc-zắc nước ngoài (zig-zag markings): gán đường thẳng 2 biên', ref: 'V1.4 Mục 2.2.2' },
      { file: 'border-brazil-moto-lane.svg', title: 'Làn xe máy Brazil giữa lòng đường: tách dây xanh dương/trắng & ngắt đơn↔kép', ref: 'V1.4 Mục 3.15' },
    ],
  },
  {
    id: 'sec-d',
    title: 'Phần D · Roadedge, Stopline & Quy chuẩn mới V1.4–V1.6 (9 sơ đồ)',
    items: [
      { file: 'roadedge-snap-vs-40cm-gap.svg', title: 'Roadedge: Snap nối liền khi cùng chiều vs Ngắt đôi khe hở ≤ 40 cm khi ngược chiều', ref: 'V1.4 Mục 3.1.6 (10, 11) · Q&A #6, #14' },
      { file: 'stopline-horizontal-slant-step.svg', title: 'Vạch dừng (Stopline) dạng ngang, nghiêng chéo & bậc thang nhiều làn', ref: 'V1.4 Mục 3.1.7 (1–3)' },
      { file: 'stopline-double-and-junction.svg', title: 'Vạch dừng kép, Khu chờ xe phi cơ giới, Mặt nút giao & Điểm dừng Lane', ref: 'V1.4 Mục 3.1.7 (5) · Q&A #5, #11, #12' },
      { file: 'v14-intersection-lane-scope.svg', title: 'Quy chuẩn V1.4: Tiếp giáp Lane–Mặt nút giao, Phạm vi 3 cạnh, Chữ T vs Thường & Đỉnh 0', ref: 'V1.4 Mục 3.1.4 (11), 3.1.8 (1, 4, 5, 7.2), 3.13' },
      { file: 'v15-lane-wireless-and-ultrawide.svg', title: 'Quy chuẩn V1.5: 1→N / N→1 không vạch & Làn siêu rộng đổi ngưỡng < 6m sang Làn thường', ref: 'V1.5 Mục 3.1.4 (10), 3.7 (2026-12-16)' },
      { file: 'v15-special-cases-markers-junctions.svg', title: 'Case bổ sung V1.5: Khu cấm dừng tròn, Đảo viền kép, Ngã ba 1 chiều & Vòng xuyến siêu lớn', ref: 'Case bổ sung V1.5 (2026-12-17)' },
      { file: 'v16-t-junction-vs-merge-diverge.svg', title: 'Quy chuẩn V1.6: 10 kịch bản nhập/tách thường (KHÔNG vẽ) vs 4 kịch bản Mặt nút giao chữ T', ref: 'V1.6 Mục 3.13 (2026-12-22)' },
      { file: 'v16-safety-islands-and-france-cases.svg', title: 'Quy chuẩn V1.6: Hai tiểu đảo an toàn (3.1.6), Làn hỗn hợp (3.1.4) & Case đặc thù Pháp', ref: 'V1.6 Mục 3.1.4 (17), 3.1.6 (3) & Pháp (2026-12-22)' },
      { file: 'v16-europe-s-curve-and-brazil-cases.svg', title: 'Case V1.6 bổ sung: Border 2 chiều (2.2.1), Pháp/Brazil & 3 kịch bản Châu Âu S-Curve', ref: 'V1.6 Mục 2.2.1 & Case Pháp/Brazil/欧洲S弯 (2026-12-29)' },
    ],
  },
  {
    id: 'sec-e',
    title: 'Phần E · Sơ đồ Tình huống Giao lộ Hỗn hợp Thực tế Q&A (2 sơ đồ)',
    items: [
      { file: 'qa-bike-track-zebra-checkerboard.svg', title: 'Nút giao có Khu chờ xe đạp, Làn xe đạp tách riêng 2 chiều & Dải caro (damier)', ref: 'Q&A #16, #17 (cập nhật 2026-12-14)' },
      { file: 'qa-zebra-waitzone-stopline-bike.svg', title: 'Zebra & Stopline kéo sang làn xe đạp bên phải với Khu chờ nằm giữa Zebra và Stopline', ref: 'Q&A #21' },
    ],
  },
];

const QA_PHOTOS = [
  { file: 'qa_08_border_same_dir_arc.jpg', title: 'Q&A #8 · Hai Border trắng cùng chiều có cung cong ở đầu', note: 'Không bật F3 nối và không vẽ cung nối ngang qua làn (dừng ở tiếp điểm).' },
  { file: 'qa_09_yellow_x_noparking.jpg', title: 'Q&A #9 · Ô vạch vàng có dấu X vàng bên trong', note: 'Gán RoadMarker Khu vực cấm dừng đỗ (禁停区); đỉnh 0 theo hướng đường (V1.4).' },
  { file: 'qa_13_parking_border_paris.png', title: 'Q&A #13 · Đường phố châu Âu có dãy xe đỗ ven lề', note: 'Border chỉ vẽ khi có vạch thật; Lane đặt giữa phần chạy (bỏ phần xe đỗ); chọn đúng type Lane.' },
  { file: 'qa_14_roadedge_island_unose.jpg', title: 'Q&A #14 · Roadedge mũi chữ U đảo phân cách giữa 2 làn cùng lên', note: 'Điểm cuối gặp điểm cuối (đuôi gặp đuôi) → ngắt đôi ở đỉnh mũi chữ U, hở ≤ 40 cm, không snap.' },
  { file: 'qa_15_bus_lane_merge_topo.jpg', title: 'Q&A #15 · Lane xe buýt cắt qua Border nét đứt nhập topo 2→1', note: 'Kéo chéo Lane buýt qua Border nét đứt (không cắt Border); dùng Y tách Lane chính rồi F3 snap.' },
  { file: 'qa_16_bike_track_camera.jpg', title: 'Q&A #16 (2D) · Khu chờ xe đạp + làn xe đạp tách riêng', note: 'Gán Khu chờ xe phi cơ giới (không vẽ khung xe đạp bên trong); bỏ 2 vạch dừng riêng trong làn xe đạp tách cứng.' },
  { file: 'qa_16_bike_track_bev_checkerboard.jpg', title: 'Q&A #16 (BEV) · Dải caro (damier) băng qua miệng ngã rẽ', note: 'Không gán Lane và không gán RoadMarker trên dải caro bàn cờ; Zebra trùm ngang nút giao.' },
  { file: 'qa_18_sharrow_chevron_bike.jpg', title: 'Q&A #18 · Ký hiệu chevron >> trỏ tới hình xe đạp', note: 'Chỉ gán khung Biển/ký hiệu xe đạp cho hình xe đạp; không gán >> thành mũi tên hướng (V1.4 3.1.8 (1)).' },
  { file: 'qa_19_separated_bike_occluded_roadedge.jpg', title: 'Q&A #19 · Làn xe đạp tách cứng có mặt sau dải bê tông bị khuất', note: 'Nếu nằm trong Goodpolygon: suy đoán bù Roadedge chữ U mặt sau theo Mục 3.1.6 (8) nếu thẳng đều.' },
  { file: 'qa_20_t2_squares_closeup.jpg', title: 'Q&A #20 (Cận) · Hàng ô vuông trắng T\'2 nằm sau Zebra', note: 'Khi không phải hành lang xe đạp nối 2 vỉa hè → gán Stopline (Vạch dừng nước ngoài / Giảm tốc nhường đường).' },
  { file: 'qa_20_overpass_branch_tjunction.jpg', title: 'Q&A #20 (Toàn cảnh) · Nhánh 1 chiều gầm cầu ra đường chính 2 làn cùng chiều', note: 'Cập nhật V1.6 (3.13): nhánh phụ 1 chiều thuộc nhập/tách thường → KHÔNG vẽ Mặt nút giao (Mặt chữ T cần nhánh phụ 2 chiều); chỉ vẽ nếu QA chốt riêng theo đèn/vạch dừng.' },
  { file: 'qa_21_zebra_waitzone_stopline_bev.jpg', title: 'Q&A #21 · Zebra & vạch dừng kéo sang làn xe đạp phải', note: 'Zebra & vạch dừng đơn liền mạch kéo hết sơn thực tế (3.1.7 (1,3)); Khu chờ chỉ ngang 3 làn ô tô; Mặt nút giao sát sau Stopline.' },
];

// ==================== HELPERS ====================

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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanRagContent(raw) {
  let lines = raw.replace(/\r\n/g, '\n').split('\n');
  // Remove line 1 H1 title (we add our structured section header) and visual pointer banner line
  const cleanedLines = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === 0 && line.startsWith('# ')) continue;
    if (/^(Tài liệu tham chiếu gốc|Tài liệu trực quan có ảnh BEV|Nguồn gốc)/.test(line.trim())) continue;
    let s = line
      // Clean inline image hints like "(ảnh: `assets/sop/...png`)" or "; ảnh: `assets/...`" that don't exist in exported MD
      .replace(/\(\s*(?:ảnh[^)]*|xem\s+`assets\/[^)]+)\)/gi, '')
      .replace(/;\s*ảnh[^)]*\)/gi, ')')
      .replace(/—\s*ảnh[^)]*\)/gi, ')')
      .replace(/\s+\(\s*\)/g, '')
      .replace(/\s{2,}(?=[:.,;)])/g, '');
    // Replace diagram SVG/PNG references cleanly with diagram file names
    s = s.replace(/`assets\/diagrams-vi\/([^`]+)\.(svg|png)`/gi, '`[Sơ đồ Atlas: $1.svg]`');
    s = s.replace(/`assets\/haiwai-v1\.2\/(qa_[^`]+)`/gi, '`[Ảnh Q&A Atlas: $1]`');
    // Remove leftover raw local PNG paths from ignored folders
    s = s.replace(/`?assets\/(?:sop|300-10|haiwai-v1\.2)\/[^`\s)]+`?/gi, '[ảnh trong bản PDF gốc]');
    cleanedLines.push(s);
  }
  return cleanedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function demoteHeadings(mdBody) {
  return mdBody
    .split('\n')
    .map((line) => {
      if (line.startsWith('### ')) return '#### ' + line.slice(4);
      if (line.startsWith('## ')) return '### ' + line.slice(3);
      if (line.startsWith('# ')) return '## ' + line.slice(2);
      return line;
    })
    .join('\n');
}

function renderInlineHtml(text) {
  if (!text) return '';
  const tokens = [];
  const stash = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000${idx}\uE001`;
  };

  let s = text.replace(/`((?:\\`|[^`])+)`/g, (_, code) =>
    stash(`<code>${escapeHtml(code.replace(/\\`/g, '`'))}</code>`)
  );
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label) => stash(`<span class="doc-ref">${escapeHtml(label)}</span>`));
  s = escapeHtml(s);
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(>\[—–·])\*([^*\n]+?)\*(?=$|[\s.,;:!?)\]—–·<])/g, '$1<em>$2</em>');

  while (/\uE000\d+\uE001/.test(s)) {
    s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
  }
  return s;
}

function markdownToHtml(md) {
  const lines = md.split('\n');
  const out = [];
  let inUl = false;
  let ulNested = false;
  let inTable = false;
  let tableRows = [];

  const closeLists = () => {
    if (ulNested) { out.push('</ul></li>'); ulNested = false; }
    if (inUl) { out.push('</ul>'); inUl = false; }
  };
  const flushTable = () => {
    if (!inTable) return;
    const [head, ...body] = tableRows;
    out.push('<table><thead><tr>');
    for (const c of head) out.push(`<th>${renderInlineHtml(c)}</th>`);
    out.push('</tr></thead><tbody>');
    for (const r of body) {
      out.push('<tr>');
      for (const c of r) out.push(`<td>${renderInlineHtml(c)}</td>`);
      out.push('</tr>');
    }
    out.push('</tbody></table>');
    inTable = false;
    tableRows = [];
  };

  for (const rawLine of lines) {
    const line = rawLine;
    const trimmed = line.trim();
    if (!trimmed) {
      flushTable();
      closeLists();
      continue;
    }
    if (trimmed === '---') {
      flushTable();
      closeLists();
      out.push('<hr/>');
      continue;
    }
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      closeLists();
      const cells = trimmed.slice(1, -1).split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
      inTable = true;
      tableRows.push(cells);
      continue;
    }
    flushTable();

    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      closeLists();
      const level = hMatch[1].length;
      const cls = level === 1 ? ' class="part-title"' : '';
      out.push(`<h${level}${cls}>${renderInlineHtml(hMatch[2])}</h${level}>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      closeLists();
      out.push(`<blockquote>${renderInlineHtml(trimmed.slice(2))}</blockquote>`);
      continue;
    }

    const nestedLi = line.match(/^\s{2,}[-*]\s+(.+)$/);
    if (nestedLi && inUl) {
      if (!ulNested) {
        // Re-open inside last <li> if possible
        const prev = out.pop();
        if (prev && prev.endsWith('</li>')) {
          out.push(prev.slice(0, -5) + '<ul>');
        } else {
          if (prev) out.push(prev);
          out.push('<li><ul>');
        }
        ulNested = true;
      }
      out.push(`<li>${renderInlineHtml(nestedLi[1])}</li>`);
      continue;
    }

    const topLi = trimmed.match(/^[-*]\s+(.+)$/);
    if (topLi) {
      if (ulNested) { out.push('</ul></li>'); ulNested = false; }
      if (!inUl) { out.push('<ul>'); inUl = true; }
      out.push(`<li>${renderInlineHtml(topLi[1])}</li>`);
      continue;
    }

    closeLists();
    out.push(`<p>${renderInlineHtml(trimmed)}</p>`);
  }
  flushTable();
  closeLists();
  return out.join('\n');
}

// ==================== BUILDERS ====================

function loadAllRagDocs() {
  const files = fs.readdirSync(CTX_DIR).filter((f) => f.endsWith('.md')).sort();
  return files.map((file, idx) => {
    const raw = fs.readFileSync(path.join(CTX_DIR, file), 'utf8').replace(/\r\n/g, '\n');
    const titleMatch = raw.match(/^# (.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : file;
    const body = cleanRagContent(raw);
    return {
      partNum: idx + 1,
      file,
      docId: file.replace(/\.md$/, ''),
      title,
      body,
    };
  });
}

function buildMarkdownKb(docs) {
  const aiHeader = `# Bộ Tri Thức Chuẩn Hóa Gán Nhãn Đường BEV / 4D BYD (Phiên bản ${SPEC_VERSION})

> **Hướng dẫn sử dụng cho Trợ lý AI (ChatGPT / Gemini / NotebookLM):**
> 1. **Quy chuẩn ưu tiên hiện hành:** Luôn lấy **Quy chuẩn Thị trường Nước ngoài \`V1.6\` (\`2026-12-29\` + Case đặc thù Pháp / Brazil / Châu Âu S-Curve \`12-29\`, Delta luỹ tiến trên \`V1.5\` và bản nền \`V1.4\`) + SOP Nền tảng Web (\`2026-12-28\`) + 21 tình huống Q&A thực hành** làm chuẩn trả lời chính.
> 2. **Phạm vi dùng \`300-10 v3.2.1\`:** Chỉ dùng để đối chiếu **mã số thuộc tính (\`0..99\`, remap \`101–106\`)**, **KPI nghiệm thu (Phụ lục \`4.1\`)**, và **Chỗ đỗ xe / Thanh chặn bánh (\`Slot / StopBlock\`)** mà bản \`V1.6\` không có. Mọi quy tắc đường (như ngưỡng chiều dài \`≥ 150 m\`, đường cấp thấp \`> 6 m\`, 2 vạch ngựa vằn không topo...) đều ưu tiên \`V1.6\`.
> 3. **Khi trả lời người gán nhãn:** Trích dẫn rõ số **Mục** (ví dụ \`Mục 2.2.1\`, \`3.1.4 (10, 11, 17)\`, \`3.1.6 (3)\`, \`3.7\`, \`3.1.5 (6)\`, \`3.1.8 (7)\`, \`3.13\`), **Q&A #...**, nêu rõ phím tắt thao tác (\`F3\`, \`R\`, \`Y\`, \`U\`, \`K\`, \`J\`, \`H\`, \`Shift+R\`), và đối chiếu sang file hình đi kèm **\`BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf\`** (28 sơ đồ vector SVG + 12 ảnh BEV/2D Q&A thực tế).

## Mục lục 10 chuyên đề trong tài liệu

${docs.map((d) => `${d.partNum}. **Phần ${d.partNum} · ${d.title}** (\`${d.docId}\`)`).join('\n')}

## Danh mục hình minh họa đối chiếu trong \`BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf\`

${SVG_SECTIONS.map((sec) => `- **${sec.title}:** ` + sec.items.map((it) => `\`${it.file}\` (${it.ref})`).join('; ')).join('\n')}
- **12 Ảnh BEV/2D Q&A thực tế:** ${QA_PHOTOS.map((q) => `\`${q.file}\` (${q.title.split('·')[0].trim()})`).join('; ')}.

---
`;

  const bodyParts = docs.map((d) => {
    return `# Phần ${d.partNum} · ${d.title}\n\n${demoteHeadings(d.body)}`;
  });

  return aiHeader + '\n' + bodyParts.join('\n\n---\n\n') + '\n';
}

function buildJsonlChunks(docs) {
  const chunks = [];
  for (const doc of docs) {
    const sections = doc.body.split(/(?=^## )/m);
    for (let sIdx = 0; sIdx < sections.length; sIdx++) {
      const secText = sections[sIdx].trim();
      if (!secText) continue;
      const h2Match = secText.match(/^## (.+)$/m);
      const sectionTitle = h2Match ? h2Match[1].trim() : 'Giới thiệu chung';
      chunks.push(
        JSON.stringify({
          id: `${doc.docId}#${sIdx + 1}`,
          part: doc.partNum,
          doc_id: doc.docId,
          doc_title: doc.title,
          section: sectionTitle,
          version: 'V1.6',
          updated: '2026-12-29',
          text: `[${doc.title} > ${sectionTitle}]\n${secText}`,
        })
      );
    }
  }
  return chunks.join('\n') + '\n';
}

function buildAtlasHtmlFragments() {
  // Verify all full-size Atlas SVGs in assets/diagrams-vi/ are covered
  // (exclude compact inline guide/spec replacement cards: rm-*, spec-*, sop-* except sop-workflow-11-steps.svg)
  const INLINE_DOC_SVG_RE = /^(rm-|spec-|sop-(?!workflow-11-steps\.svg$))/;
  const diskSvgs = fs
    .readdirSync(DIAGRAM_DIR)
    .filter((f) => f.endsWith('.svg') && !INLINE_DOC_SVG_RE.test(f))
    .sort();
  const listedSvgs = new Set(SVG_SECTIONS.flatMap((s) => s.items.map((i) => i.file)));
  const unlisted = diskSvgs.filter((f) => !listedSvgs.has(f));
  if (unlisted.length > 0) {
    throw new Error(`Unlisted SVG files in assets/diagrams-vi/: ${unlisted.join(', ')}`);
  }

  let totalSvg = 0;
  let totalPhoto = 0;

  const svgHtml = SVG_SECTIONS.map((sec) => {
    const cards = sec.items
      .map((item) => {
        const abs = path.join(DIAGRAM_DIR, item.file);
        if (!fs.existsSync(abs)) throw new Error(`Missing SVG: ${abs}`);
        totalSvg++;
        const href = pathToFileURL(abs).href;
        return `
        <div class="svg-card">
          <div class="card-meta">
            <span class="card-title">${escapeHtml(item.title)}</span>
            <span class="card-ref">${escapeHtml(item.ref)} · <code>${escapeHtml(item.file)}</code></span>
          </div>
          <img class="svg-img" src="${href}" alt="${escapeHtml(item.title)}"/>
        </div>`;
      })
      .join('\n');

    return `
    <section class="atlas-section">
      <h2>${escapeHtml(sec.title)}</h2>
      ${cards}
    </section>`;
  }).join('\n');

  const missingPhotos = [];
  const photoCards = QA_PHOTOS.map((q) => {
    const abs = path.join(HAIWAI_IMG_DIR, q.file);
    if (!fs.existsSync(abs)) {
      missingPhotos.push(q.file);
      return '';
    }
    totalPhoto++;
    const href = pathToFileURL(abs).href;
    return `
      <div class="photo-card">
        <div class="photo-title">${escapeHtml(q.title)}</div>
        <img class="photo-img" src="${href}" alt="${escapeHtml(q.title)}"/>
        <div class="photo-note">${escapeHtml(q.note)}</div>
      </div>`;
  })
    .filter(Boolean)
    .join('\n');

  if (missingPhotos.length > 0) {
    console.warn(`Warning: Skipped ${missingPhotos.length} local gitignored Q&A photo(s) not present in assets/haiwai-v1.2/`);
  }

  const photosHtml = totalPhoto > 0
    ? `
    <section class="atlas-section page-break">
      <h2>Phần F · ${totalPhoto} Ảnh BEV / 2D Tình huống Thực tế Q&amp;A (cập nhật V1.6)</h2>
      <div class="photo-grid">
        ${photoCards}
      </div>
    </section>`
    : '';

  return { html: svgHtml + (photosHtml ? '\n' + photosHtml : ''), totalSvg, totalPhoto };
}

function getSharedPdfCss() {
  return `
    @page { size: A4; margin: 13mm 12mm 14mm 12mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Noto Sans", "Segoe UI", "DejaVu Sans", sans-serif;
      font-size: 9.5pt;
      line-height: 1.48;
      color: #0F172A;
      margin: 0;
      padding: 0;
    }
    .cover-banner {
      background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      color: #F8FAFC;
      padding: 18px 22px;
      border-radius: 10px;
      margin-bottom: 14px;
    }
    .cover-badge {
      display: inline-block;
      font-size: 8.5pt;
      font-weight: 700;
      background: #0284C7;
      color: #FFFFFF;
      padding: 2px 9px;
      border-radius: 999px;
      margin-bottom: 8px;
    }
    .cover-banner h1 {
      font-size: 16pt;
      margin: 0 0 6px 0;
      color: #FFFFFF;
      border: none;
      padding: 0;
    }
    .cover-banner p {
      font-size: 9.5pt;
      color: #CBD5E1;
      margin: 0;
    }
    h1.part-title {
      font-size: 14pt;
      color: #0F172A;
      border-bottom: 2px solid #0284C7;
      padding-bottom: 4px;
      margin: 18px 0 10px 0;
      page-break-before: always;
    }
    h1.part-title:first-of-type { page-break-before: auto; }
    h2 {
      font-size: 11.5pt;
      color: #1E3A8A;
      margin: 14px 0 6px 0;
      padding-left: 8px;
      border-left: 3.5px solid #3B82F6;
      break-after: avoid;
    }
    h3 {
      font-size: 10pt;
      color: #0F172A;
      margin: 10px 0 4px 0;
      break-after: avoid;
    }
    p { margin: 4px 0 7px 0; }
    ul { margin: 4px 0 8px 0; padding-left: 18px; }
    li { margin: 2.5px 0; }
    blockquote {
      background: #F0F9FF;
      border-left: 3.5px solid #0284C7;
      margin: 8px 0;
      padding: 8px 12px;
      border-radius: 0 6px 6px 0;
      font-size: 9pt;
    }
    code {
      font-family: Consolas, "Cascadia Mono", monospace;
      font-size: 8.5pt;
      background: #F1F5F9;
      color: #0F172A;
      padding: 1px 4px;
      border-radius: 3px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 12px 0;
      font-size: 8.5pt;
    }
    th, td {
      border: 1px solid #CBD5E1;
      padding: 5px 7px;
      text-align: left;
      vertical-align: top;
    }
    th { background: #F1F5F9; font-weight: 700; }
    hr { border: none; border-top: 1px solid #E2E8F0; margin: 12px 0; }
    .page-break { page-break-before: always; }

    /* Atlas Cards */
    .atlas-section { margin-bottom: 12px; }
    .svg-card {
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      padding: 8px 10px;
      margin-bottom: 10px;
      background: #FFFFFF;
      break-inside: avoid;
    }
    .card-meta {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 6px;
      border-bottom: 1px solid #E2E8F0;
      padding-bottom: 4px;
    }
    .card-title { font-size: 9.5pt; font-weight: 700; color: #0F172A; }
    .card-ref { font-size: 8pt; color: #475569; white-space: nowrap; }
    .svg-img {
      display: block;
      width: 100%;
      max-height: 112mm;
      object-fit: contain;
      margin: 0 auto;
    }
    .photo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .photo-card {
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      padding: 8px;
      background: #F8FAFC;
      break-inside: avoid;
    }
    .photo-title {
      font-size: 8.5pt;
      font-weight: 700;
      color: #0F172A;
      margin-bottom: 5px;
    }
    .photo-img {
      display: block;
      width: 100%;
      height: 52mm;
      object-fit: contain;
      background: #0F172A;
      border-radius: 4px;
      margin-bottom: 5px;
    }
    .photo-note {
      font-size: 8pt;
      color: #334155;
      line-height: 1.35;
    }
  `;
}

function renderPdfViaChrome(chromeBin, htmlContent, outPdfName, tmpId) {
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const tmpHtmlPath = path.join(DIST_DIR, `.${tmpId}.tmp.html`);
  const outPdfPath = path.join(DIST_DIR, outPdfName);
  fs.writeFileSync(tmpHtmlPath, htmlContent, 'utf8');

  try {
    execFileSync(
      chromeBin,
      [
        '--headless',
        '--no-sandbox',
        '--disable-gpu',
        '--no-pdf-header-footer',
        '--generate-pdf-document-outline',
        `--print-to-pdf=${outPdfPath}`,
        pathToFileURL(tmpHtmlPath).href,
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] }
    );
  } finally {
    if (fs.existsSync(tmpHtmlPath)) fs.unlinkSync(tmpHtmlPath);
  }

  const sizeKB = (fs.statSync(outPdfPath).size / 1024).toFixed(1);
  return { outPdfPath, sizeKB };
}

function main() {
  const chromeBin = findChromeBin();
  const docs = loadAllRagDocs();
  fs.mkdirSync(DIST_DIR, { recursive: true });

  // 1. Export Markdown KB
  const mdText = buildMarkdownKb(docs);
  const mdPath = path.join(DIST_DIR, 'BYD-Knowledge-Base-V1.6.md');
  fs.writeFileSync(mdPath, mdText, 'utf8');
  console.log(`Exported ${path.relative(ROOT, mdPath)} (${(Buffer.byteLength(mdText, 'utf8') / 1024).toFixed(1)} KB, ${docs.length} parts)`);

  // 2. Export JSONL VectorDB Chunks
  const jsonlText = buildJsonlChunks(docs);
  const jsonlPath = path.join(DIST_DIR, 'BYD-Knowledge-Base-V1.6.jsonl');
  fs.writeFileSync(jsonlPath, jsonlText, 'utf8');
  const chunkCount = jsonlText.trim().split('\n').length;
  console.log(`Exported ${path.relative(ROOT, jsonlPath)} (${(Buffer.byteLength(jsonlText, 'utf8') / 1024).toFixed(1)} KB, ${chunkCount} chunks)`);

  // 3. Build Atlas HTML fragment (27 SVGs + 12 Q&A photos)
  const atlas = buildAtlasHtmlFragments();
  const sharedCss = getSharedPdfCss();

  // 4. Export Visual Atlas PDF (for ChatGPT / Gemini alongside .md)
  const atlasHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8"/>
  <title>Atlas Sơ đồ SVG &amp; Ảnh BEV BYD V1.6</title>
  <style>${sharedCss}</style>
</head>
<body>
  <div class="cover-banner">
    <span class="cover-badge">BYD · Nước ngoài ${SPEC_VERSION} · Build ${BUILD_DATE}</span>
    <h1>Atlas Sơ đồ Vector SVG &amp; Ảnh BEV/2D Thực tế (Q&amp;A)</h1>
    <p>Tài liệu thị giác đi kèm <strong>BYD-Knowledge-Base-V1.6.md</strong> — Gồm toàn bộ ${atlas.totalSvg} sơ đồ vector SVG tiếng Việt và ${atlas.totalPhoto} ảnh BEV/2D tình huống thực tế.</p>
  </div>
  ${atlas.html}
</body>
</html>`;
  const atlasRes = renderPdfViaChrome(chromeBin, atlasHtml, 'BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf', 'atlas-ai');
  console.log(`Exported dist/BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf (${atlasRes.sizeKB} KB, ${atlas.totalSvg} SVGs + ${atlas.totalPhoto} Q&A photos)`);

  // 5. Export Full All-in-One Multimodal PDF (best single-file drop for Gemini / NotebookLM)
  const mdHtml = markdownToHtml(mdText);
  const fullHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8"/>
  <title>BYD Full AI Knowledge Pack V1.6 (Text + SVG + BEV)</title>
  <style>${sharedCss}</style>
</head>
<body>
  <div class="cover-banner">
    <span class="cover-badge">BYD · Full Multimodal AI Pack · ${SPEC_VERSION}</span>
    <h1>Bộ Tri thức Gán nhãn BEV/2D BYD V1.6 (Chữ + ${atlas.totalSvg} SVG + ${atlas.totalPhoto} Ảnh BEV)</h1>
    <p>Phiên bản gộp 1 file hoàn chỉnh dành cho Gemini Chat / Gems / NotebookLM · Cập nhật ${BUILD_DATE}</p>
  </div>
  ${mdHtml}
  <h1 class="part-title">Phụ lục Hình ảnh · ${atlas.totalSvg} Sơ đồ Vector SVG &amp; ${atlas.totalPhoto} Ảnh BEV/2D Q&amp;A</h1>
  ${atlas.html}
</body>
</html>`;
  const fullRes = renderPdfViaChrome(chromeBin, fullHtml, 'BYD-Full-AI-Pack-V1.6.pdf', 'full-ai');
  console.log(`Exported dist/BYD-Full-AI-Pack-V1.6.pdf (${fullRes.sizeKB} KB)`);
}

main();
