#!/usr/bin/env node
// Quét mã giao diện tìm dấu hiệu "AI slop": mẫu giao diện rập khuôn do AI sinh ra và lỗi tay nghề dễ thấy.
// Chỉ bắt được mẫu nhìn thấy trong mã nguồn. Lỗi chỉ thấy khi render (tràn, che chữ, tương phản thật)
// phải kiểm tra bằng trình duyệt theo skill /anti-slop.
//
// Cách dùng:
//   node scripts/design/slop-scan.mjs                    quét mọi thư mục FE_*/src
//   node scripts/design/slop-scan.mjs FE_Web/src/pages   quét một file hoặc thư mục
//   node scripts/design/slop-scan.mjs --json             in kết quả dạng JSON
//   node scripts/design/slop-scan.mjs --errors-only      chỉ in mức lỗi
//   node scripts/design/slop-scan.mjs --list-rules       in danh sách luật
//
// Bỏ qua có chủ đích: thêm comment "anti-slop-ignore <mã-luật>: <lý do>" trên cùng dòng hoặc dòng ngay trên.
// Lý do là bắt buộc, ví dụ: {/* anti-slop-ignore backdrop-blur: thanh điều hướng dính đầu trang */}
//
// Mã thoát: 0 không có lỗi (có thể có cảnh báo), 2 có lỗi, 1 không đọc được đường dẫn.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

const MARKUP = [".jsx", ".tsx", ".js", ".ts", ".vue", ".svelte", ".astro", ".html"];
const STYLE = [".css", ".scss"];
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".next", "coverage", ".git", "public"]);
// File chứa token được phép có mã màu thật
const TOKEN_FILE = /(^|[\\/])(theme|tokens?)\.(css|scss)$/i;

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";

// Mỗi luật: id, mức (error | warn), nhóm, loại file, mẫu tìm, thông báo.
// Mức error: vi phạm design system hoặc lỗi chắc chắn. Mức warn: cần người xem quyết định.
const RULES = [
  // Token và design system
  {
    id: "hardcoded-color",
    level: "error",
    group: "token",
    files: MARKUP,
    pattern: new RegExp(`(?:#[0-9a-fA-F]{3,8}\\b(?![\\w-]))|\\brgba?\\(|\\bhsla?\\(|\\boklch\\(|\\b(?:bg|text|border|from|via|to|ring|fill|stroke|outline|decoration|divide|shadow)-(?:${PALETTE})-\\d{2,3}\\b`),
    message: "Màu viết cứng hoặc màu Tailwind mặc định. Chỉ dùng token trong DESIGN_SYSTEM.md",
  },
  {
    id: "hardcoded-color-css",
    level: "warn",
    group: "token",
    files: STYLE,
    skipTokenFile: true,
    pattern: /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/,
    message: "Màu viết cứng trong CSS ngoài file token. Dùng biến token",
  },
  {
    id: "default-shadow",
    level: "error",
    group: "token",
    files: MARKUP,
    pattern: /\bshadow-(?:sm|md|lg|xl|2xl)\b/,
    message: "Bóng mặc định của Tailwind. Dùng bóng theo token: shadow-card, shadow-raised",
  },
  // Màu và hiệu ứng nền
  {
    id: "gradient-text",
    level: "error",
    group: "color",
    files: [...MARKUP, ...STYLE],
    pattern: /\bbg-clip-text\b|background-clip:\s*text/,
    message: "Chữ tô gradient, dấu hiệu AI rất phổ biến. Dùng màu chữ đặc",
  },
  {
    id: "ai-purple-gradient",
    level: "error",
    group: "color",
    files: MARKUP,
    pattern: /\b(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b/,
    message: "Gradient tím xanh rập khuôn",
  },
  {
    id: "gradient",
    level: "warn",
    group: "color",
    files: [...MARKUP, ...STYLE],
    pattern: /\bbg-(?:gradient|linear|radial|conic)-|\b(?:linear|conic)-gradient\(/,
    message: "Gradient trang trí. Chỉ giữ khi DESIGN_SYSTEM.md cho phép và có lý do",
  },
  {
    id: "radial-glow",
    level: "warn",
    group: "color",
    files: [...MARKUP, ...STYLE],
    pattern: /radial-gradient\(|\bblur-3xl\b|\bblur-\[\d{2,}px\]/,
    message: "Quầng sáng hoặc đốm màu mờ sau nội dung, kiểu nền AI hay dùng",
  },
  {
    id: "glow-shadow",
    level: "warn",
    group: "color",
    files: [...MARKUP, ...STYLE],
    pattern: /shadow-\[0_0_|box-shadow:\s*0(?:px)?\s+0(?:px)?\s+\d/,
    message: "Bóng không lệch, phát sáng quanh phần tử. Bóng phải có độ lệch và mờ mềm",
  },
  // Viền, bóng, khối
  {
    id: "side-stripe",
    level: "warn",
    group: "visual",
    files: [...MARKUP, ...STYLE],
    pattern: /\bborder-[lr]-(?:[4-8]|\[\d+px\])\b|border-(?:left|right):\s*[3-9]px/,
    message: "Sọc màu dày một bên khối, kiểu thẻ AI rập khuôn",
  },
  {
    id: "hard-offset-shadow",
    level: "warn",
    group: "visual",
    files: [...MARKUP, ...STYLE],
    pattern: /shadow-\[-?\d+px_-?\d+px_0(?:px)?_|box-shadow:\s*-?\d+px\s+-?\d+px\s+0(?:px)?\s/,
    message: "Bóng cứng lệch không mờ, kiểu 'sticker' rập khuôn",
  },
  {
    id: "glassmorphism",
    level: "warn",
    group: "visual",
    files: [...MARKUP, ...STYLE],
    pattern: /\bbackdrop-blur(?:-\w+)?\b|backdrop-filter:\s*blur/,
    message: "Kính mờ. Chỉ hợp lý cho lớp phủ hoặc thanh dính đầu trang",
  },
  {
    id: "over-round",
    level: "warn",
    group: "visual",
    files: MARKUP,
    pattern: /\brounded(?:-[trbl]{1,2})?-(?:3xl|\[(?:[3-9]\d|\d{3,})px\]|\[(?:[2-9](?:\.\d+)?)rem\])/,
    message: "Bo góc quá lớn cho khối. Dùng bậc bo góc trong DESIGN_SYSTEM.md",
  },
  {
    id: "grid-background",
    level: "warn",
    group: "visual",
    files: [...MARKUP, ...STYLE],
    pattern: /repeating-linear-gradient\(|bg-\[(?:url\([^)]*grid|linear-gradient\(to_right)/,
    message: "Nền kẻ lưới hoặc sọc trang trí",
  },
  // Chữ
  {
    id: "tiny-text",
    level: "warn",
    group: "type",
    files: [...MARKUP, ...STYLE],
    pattern: /\btext-\[(?:[5-9]|1[01])px\]|font-size:\s*(?:[5-9]|1[01])px/,
    message: "Chữ dưới 12px khó đọc",
  },
  {
    id: "extreme-tracking",
    level: "warn",
    group: "type",
    files: [...MARKUP, ...STYLE],
    pattern: /tracking-\[-0\.(?:0[5-9]|[1-9])\w*\]|letter-spacing:\s*-0\.(?:0[5-9]|[1-9])em/,
    message: "Giãn chữ âm quá mức, chữ dính nhau",
  },
  {
    id: "eyebrow-label",
    level: "warn",
    group: "type",
    files: MARKUP,
    pattern: /(?=[^\n]*\buppercase\b)(?=[^\n]*\btracking-(?:widest|wider|\[0\.\d+em\]))(?=[^\n]*\btext-(?:xs|\[1[0-2]px\]))/,
    message: "Nhãn chữ hoa nhỏ giãn rộng trên tiêu đề (eyebrow), dấu hiệu AI phổ biến",
  },
  {
    id: "justified-text",
    level: "warn",
    group: "type",
    files: [...MARKUP, ...STYLE],
    pattern: /\btext-justify\b|text-align:\s*justify/,
    message: "Căn đều hai bên tạo khoảng trắng lỗ chỗ, nhất là với tiếng Việt",
  },
  // Chuyển động
  {
    id: "bounce-animation",
    level: "warn",
    group: "motion",
    files: [...MARKUP, ...STYLE],
    pattern: /\banimate-(?:bounce|ping)\b|ease-?out-?back|\belastic\b/,
    message: "Chuyển động nảy hoặc đàn hồi. Dùng giảm tốc tự nhiên",
  },
  {
    id: "pulse-decoration",
    level: "warn",
    group: "motion",
    files: MARKUP,
    pattern: /\banimate-pulse\b(?![^\n]*skeleton)/i,
    message: "Chấm nhấp nháy trang trí. animate-pulse chỉ dùng cho skeleton đang tải",
  },
  {
    id: "infinite-animation",
    level: "warn",
    group: "motion",
    files: [...MARKUP, ...STYLE],
    pattern: /\binfinite\b|repeat:\s*Infinity|\bmarquee\b/,
    message: "Chuyển động lặp vô hạn. Chỉ dùng cho chỉ báo đang tải",
  },
  {
    id: "transition-all",
    level: "warn",
    group: "motion",
    files: [...MARKUP, ...STYLE],
    pattern: /\btransition-all\b|transition:\s*all\b/,
    message: "transition-all làm chuyển động cả thuộc tính không cần. Ghi rõ thuộc tính",
  },
  {
    id: "layout-animation",
    level: "warn",
    group: "motion",
    files: [...MARKUP, ...STYLE],
    pattern: /transition-\[(?:width|height|top|left|right|bottom|margin|padding)|transition(?:-property)?:\s*(?:width|height|top|left|margin|padding)\b/,
    message: "Chuyển động thuộc tính bố cục gây giật. Dùng transform và opacity",
  },
  {
    id: "custom-cursor",
    level: "warn",
    group: "motion",
    files: [...MARKUP, ...STYLE],
    pattern: /\bcursor-none\b|cursor:\s*(?:none|url\()/,
    message: "Con trỏ tùy biến",
  },
  // Nội dung và câu chữ
  {
    id: "emoji",
    level: "error",
    group: "copy",
    files: MARKUP,
    pattern: /[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}]/u,
    message: "Emoji trong giao diện hoặc mã. Dùng icon trong bộ icon của dự án",
  },
  {
    id: "placeholder-content",
    level: "error",
    group: "copy",
    files: MARKUP,
    pattern: /lorem ipsum|\bJohn Doe\b|\bJane Doe\b|\bAcme(?: Corp)?\b|Nguyễn Văn A\b|example@(?:gmail|email)\.com|0123456789|\b123-456-7890\b/i,
    message: "Nội dung giữ chỗ hoặc tên giả rập khuôn",
  },
  {
    id: "buzzword",
    level: "warn",
    group: "copy",
    files: MARKUP,
    pattern: /\b(?:seamless(?:ly)?|elevate|unleash|next-gen(?:eration)?|game[- ]changer|world-class|cutting-edge|revolutioni[sz]e|supercharge|effortless(?:ly)?|delve)\b|liền mạch|đột phá|vượt trội|đẳng cấp|nâng tầm|cách mạng hóa|tiên phong|hàng đầu thế giới|trải nghiệm tuyệt vời|giải pháp toàn diện/i,
    message: "Từ ngữ quảng cáo sáo rỗng. Nói cụ thể sản phẩm làm được gì",
  },
  {
    id: "fake-metric",
    level: "warn",
    group: "copy",
    files: MARKUP,
    pattern: /\b99[.,]9+%|\b10x\b|\b(?:10|50|100)[kK]\+|\b1[.,]?000\+/,
    message: "Con số tròn trịa kiểu bịa. Chỉ ghi số có nguồn thật",
  },
  {
    id: "em-dash",
    level: "warn",
    group: "copy",
    files: MARKUP,
    pattern: /—/,
    message: "Gạch dài em dash dùng tràn lan là dấu hiệu văn AI. Tách câu bằng dấu chấm, phẩy, hai chấm",
  },
  {
    id: "numbered-section-label",
    level: "warn",
    group: "copy",
    files: MARKUP,
    pattern: />\s*0[1-9]\s*(?:[/.—–-]|<)|['"`]0[1-9]\s*\/\s*0[1-9]['"`]/,
    message: "Nhãn đánh số mục kiểu 01, 02, 03 trang trí",
  },
  // Bố cục và kỹ thuật
  {
    id: "h-screen",
    level: "warn",
    group: "layout",
    files: MARKUP,
    pattern: /\b(?:min-)?h-screen\b|height:\s*100vh/,
    message: "100vh bị lệch trên điện thoại do thanh địa chỉ. Dùng dvh",
  },
  {
    id: "arbitrary-z-index",
    level: "warn",
    group: "layout",
    files: MARKUP,
    pattern: /\bz-\[\d{3,}\]|\bz-50\b/,
    message: "z-index tùy tiện. Dùng hằng số lớp chung của dự án",
  },
  // Khả năng truy cập
  {
    id: "img-no-alt",
    level: "error",
    group: "a11y",
    files: MARKUP,
    pattern: /<img\b(?![^>]*\balt=)[^>]*>/,
    message: "Ảnh thiếu alt. Ảnh trang trí dùng alt rỗng",
  },
  {
    id: "outline-none",
    level: "warn",
    group: "a11y",
    files: MARKUP,
    pattern: /^(?![^\n]*focus(?:-visible)?:(?:ring|outline))[^\n]*\boutline-none\b/,
    message: "Tắt viền focus mà không có focus-visible thay thế",
  },
  {
    id: "positive-tabindex",
    level: "error",
    group: "a11y",
    files: MARKUP,
    pattern: /tabIndex=\{?["']?[1-9]|tabindex=["'][1-9]/,
    message: "tabIndex dương làm sai thứ tự Tab",
  },
];

// Kiểm tra riêng cubic-bezier có điểm điều khiển vượt 0..1, tức là nảy hoặc vượt đích
function overshootBezier(line) {
  const out = [];
  for (const m of line.matchAll(/cubic-bezier\(([^)]*)\)|ease-\[cubic-bezier\(([^)]*)\)\]/g)) {
    const nums = (m[1] ?? m[2]).split(/[,_\s]+/).filter(Boolean).map(Number);
    if (nums.length === 4 && [nums[1], nums[3]].some((y) => y < 0 || y > 1)) out.push(m[0]);
  }
  return out;
}

function listFiles(target) {
  const files = [];
  const walk = (p) => {
    const st = statSync(p);
    if (st.isDirectory()) {
      for (const name of readdirSync(p)) if (!SKIP_DIRS.has(name)) walk(join(p, name));
    } else if ([...MARKUP, ...STYLE].includes(extname(p))) files.push(p);
  };
  walk(target);
  return files;
}

function defaultTargets() {
  return readdirSync(root)
    .filter((d) => /^FE_/.test(d) && existsSync(join(root, d, "src")))
    .map((d) => join(root, d, "src"));
}

function ignored(lines, i, id) {
  const re = new RegExp(`anti-slop-ignore\\s+(?:[\\w-]+,\\s*)*${id}\\b[^:]*:\\s*\\S`);
  return re.test(lines[i]) || (i > 0 && re.test(lines[i - 1]));
}

function scanFile(file) {
  const ext = extname(file);
  const isToken = TOKEN_FILE.test(file);
  const text = readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);
  const findings = [];
  const add = (rule, i, snippet) => {
    if (ignored(lines, i, rule.id)) return;
    findings.push({ file, line: i + 1, id: rule.id, level: rule.level, group: rule.group, message: rule.message, snippet });
  };
  // Luật theo dòng
  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (/^(?:\/\/|\/\*|\*|<!--)/.test(trimmed) && !/anti-slop/.test(trimmed)) return;
    for (const rule of RULES) {
      if (!rule.files.includes(ext) || rule.id === "img-no-alt") continue;
      if (rule.skipTokenFile && isToken) continue;
      const m = line.match(rule.pattern);
      if (m) add(rule, i, (m[0] || trimmed).slice(0, 80));
    }
    for (const hit of overshootBezier(line)) {
      add({ id: "overshoot-easing", level: "warn", group: "motion", message: "Đường cong easing vượt đích, tức là nảy. Dùng giảm tốc tự nhiên" }, i, hit);
    }
  });
  // Luật cần đọc qua nhiều dòng: thẻ img viết trên nhiều dòng
  if (MARKUP.includes(ext)) {
    const rule = RULES.find((r) => r.id === "img-no-alt");
    for (const m of text.matchAll(/<img\b[\s\S]*?\/?>/g)) {
      if (!/\balt=/.test(m[0])) {
        const i = text.slice(0, m.index).split(/\r?\n/).length - 1;
        add(rule, i, m[0].replace(/\s+/g, " ").slice(0, 80));
      }
    }
  }
  return findings.sort((a, b) => a.line - b.line);
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const errorsOnly = args.includes("--errors-only");
  if (args.includes("--list-rules")) {
    for (const r of RULES) console.log(`${r.level.padEnd(5)} ${r.group.padEnd(7)} ${r.id.padEnd(24)} ${r.message}`);
    console.log(`warn  motion  ${"overshoot-easing".padEnd(24)} Đường cong easing vượt đích, tức là nảy`);
    return 0;
  }
  const paths = args.filter((a) => !a.startsWith("--"));
  const targets = paths.length ? paths.map((p) => resolve(p)) : defaultTargets();
  if (!targets.length) {
    console.error("Không tìm thấy thư mục FE_*/src. Truyền đường dẫn cần quét, ví dụ: node scripts/design/slop-scan.mjs FE_Web/src");
    return 1;
  }
  let findings = [];
  for (const t of targets) {
    if (!existsSync(t)) {
      console.error(`Không tìm thấy: ${t}`);
      return 1;
    }
    for (const f of listFiles(t)) findings.push(...scanFile(f));
  }
  if (errorsOnly) findings = findings.filter((f) => f.level === "error");
  const errors = findings.filter((f) => f.level === "error").length;
  const warns = findings.length - errors;

  if (json) {
    console.log(JSON.stringify(findings.map((f) => ({ ...f, file: relative(root, f.file) })), null, 2));
  } else {
    let current = "";
    for (const f of findings) {
      const rel = relative(root, f.file);
      if (rel !== current) console.log(`\n${(current = rel)}`);
      const tag = f.level === "error" ? "LỖI " : "CẢNH";
      console.log(`  ${String(f.line).padStart(4)}  ${tag}  ${f.id.padEnd(22)} ${f.message}  [${f.snippet}]`);
    }
    console.log(`\nKết quả: ${errors} lỗi, ${warns} cảnh báo.`);
    if (findings.length) console.log("Cảnh báo cần người xem quyết định. Giữ lại có chủ đích thì thêm comment: anti-slop-ignore <mã-luật>: <lý do>");
  }
  return errors ? 2 : 0;
}

process.exitCode = main();
