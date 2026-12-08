/**
 * Phong Thủy UI — Bát Trạch + Huyền Không phi tinh
 * Engine: @nhatnguyet/fengshui@0.4.0 (pinned CDN ESM; browser-verified via jsDelivr +esm)
 */
import {
  lifeGua,
  flyingStarChart,
  ENGINE_VERSION,
} from "https://cdn.jsdelivr.net/npm/@nhatnguyet/fengshui@0.4.0/+esm";

const OPTS = { lang: "vi" };

const DIR_VI = {
  north: "Bắc",
  northeast: "Đông Bắc",
  east: "Đông",
  southeast: "Đông Nam",
  south: "Nam",
  southwest: "Tây Nam",
  west: "Tây",
  northwest: "Tây Bắc",
  center: "Trung cung",
};

const GROUP_VI = {
  east: "Đông tứ mệnh",
  west: "Tây tứ mệnh",
};

/** South-on-top Lo Shu order for display: [[4,9,2],[3,5,7],[8,1,6]] */
const LO_SHU_DISPLAY = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

const els = {
  tabBat: document.getElementById("tab-bat-trach"),
  tabPhi: document.getElementById("tab-phi-tinh"),
  panelBat: document.getElementById("panel-bat-trach"),
  panelPhi: document.getElementById("panel-phi-tinh"),
  formBat: document.getElementById("form-bat-trach"),
  formPhi: document.getElementById("form-phi-tinh"),
  resultBat: document.getElementById("result-bat-trach"),
  resultPhi: document.getElementById("result-phi-tinh"),
  tagline: document.getElementById("tagline-text"),
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function selectTab(which) {
  const bat = which === "bat";
  els.tabBat.setAttribute("aria-selected", String(bat));
  els.tabPhi.setAttribute("aria-selected", String(!bat));
  els.panelBat.classList.toggle("is-active", bat);
  els.panelPhi.classList.toggle("is-active", !bat);
  els.panelBat.hidden = !bat;
  els.panelPhi.hidden = bat;
}

function renderLifeGua(gua) {
  const dirs = gua.directions
    .map((d) => {
      const kind = d.favorable ? "good" : "bad";
      const label = d.favorable ? "Tốt" : "Xấu";
      return `
        <li class="dir-item is-${kind}">
          <div>
            <strong>${escapeHtml(DIR_VI[d.direction] || d.directionName)}</strong>
            <span class="body-6">${escapeHtml(d.starName)}</span>
          </div>
          <span class="badge badge-${kind}">${label}</span>
        </li>`;
    })
    .join("");

  const note = gua.note
    ? `<p class="note body-6">${escapeHtml(gua.note)}</p>`
    : "";

  els.resultBat.innerHTML = `
    <div class="result-block">
      <div class="result-meta">
        <span class="pill caption-3">Quái ${escapeHtml(gua.number)}</span>
        <span class="pill caption-3">${escapeHtml(gua.trigram.name)}</span>
        <span class="pill pill-brass caption-3">${escapeHtml(GROUP_VI[gua.group] || gua.groupName)}</span>
        <span class="pill caption-3">${escapeHtml(gua.element)}</span>
      </div>
      ${note}
      <p class="caption-5" style="margin:0 0 var(--space-200)">
        Năm âm ${escapeHtml(gua.lunarYear)} · ranh giới năm: Tết VN (${escapeHtml(gua.yearBoundary)})
      </p>
      <ul class="dir-list">${dirs}</ul>
    </div>`;
}

function palaceMap(chart) {
  const map = new Map();
  for (const p of chart.palaces) map.set(p.palace, p);
  return map;
}

function renderFlyingStar(chart) {
  const map = palaceMap(chart);
  const cells = LO_SHU_DISPLAY.flat()
    .map((n) => {
      const p = map.get(n);
      const dir = DIR_VI[p.direction] || p.directionName;
      return `
        <div class="palace" data-palace="${p.palace}">
          <span class="palace-dir caption-5">${escapeHtml(dir)}</span>
          <span class="palace-stars">${p.mountain}${p.facing}</span>
          <span class="palace-base caption-5">/${p.base}</span>
        </div>`;
    })
    .join("");

  els.resultPhi.innerHTML = `
    <div class="result-block">
      <div class="result-meta">
        <span class="pill caption-3">Vận ${escapeHtml(chart.period)}</span>
        <span class="pill caption-3">Hướng ${escapeHtml(chart.facing.name)}</span>
        <span class="pill pill-brass caption-3">Tọa ${escapeHtml(chart.sitting.name)}</span>
        ${
          chart.patternName
            ? `<span class="pill caption-3">${escapeHtml(chart.patternName)}</span>`
            : ""
        }
      </div>
      <div class="star-grid" aria-label="Lưới chín cung, Nam phía trên">
        ${cells}
      </div>
      <p class="chart-legend caption-5">
        Mỗi ô: sơn hướng / vận tinh · Nam trên · engine ${escapeHtml(ENGINE_VERSION)}
      </p>
    </div>`;
}

function showError(target, message) {
  target.innerHTML = `<p class="note body-6" role="alert">${escapeHtml(message)}</p>`;
}

els.tabBat.addEventListener("click", () => selectTab("bat"));
els.tabPhi.addEventListener("click", () => {
  selectTab("phi");
  history.replaceState(null, "", "#phi-tinh");
});

els.formBat.addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(els.formBat);
  const birth = String(fd.get("birth") || "");
  const gender = String(fd.get("gender") || "female");
  try {
    const gua = lifeGua(birth, gender, OPTS);
    renderLifeGua(gua);
  } catch (err) {
    showError(
      els.resultBat,
      err instanceof Error ? err.message : "Không tính được quái mệnh. Kiểm tra ngày sinh."
    );
  }
});

els.formPhi.addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(els.formPhi);
  const period = Number(fd.get("period"));
  const facing = String(fd.get("facing"));
  try {
    const chart = flyingStarChart({ period, facing }, OPTS);
    renderFlyingStar(chart);
  } catch (err) {
    showError(
      els.resultPhi,
      err instanceof Error ? err.message : "Không vẽ được phi tinh. Kiểm tra vận và hướng."
    );
  }
});

function setupReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((n) => n.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.18 }
  );
  nodes.forEach((n) => io.observe(n));
}

function setupTagline() {
  const el = els.tagline;
  if (!el) return;
  const text = el.textContent.trim();
  const words = text.split(/\s+/);
  el.textContent = "";
  const spans = words.map((word) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = word;
    el.append(span, document.createTextNode(" "));
    return span;
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    spans.forEach((s) => s.classList.add("is-on"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        spans.forEach((span, i) => {
          window.setTimeout(() => span.classList.add("is-on"), Math.min(i * 70, 400));
        });
        io.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  io.observe(el);
}

function bootFromHash() {
  if (location.hash === "#phi-tinh") selectTab("phi");
}

bootFromHash();
setupReveals();
setupTagline();

// Default demo results so the tool is never an empty shell
els.formBat.requestSubmit();
els.formPhi.requestSubmit();

console.info("[phong-thuy] @nhatnguyet/fengshui engine", ENGINE_VERSION);
