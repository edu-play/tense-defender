// =========================================================================
// ระบบตารางอันดับคะแนนออนไลน์ (FIREBASE FIRESTORE + localStorage fallback)
// =========================================================================
if (typeof registerI18n === "function") {
  registerI18n(
    {
      "lb.saving": "⏳ กำลังบันทึก...",
      "lb.savedOnlineBtn": "☁️ บันทึกออนไลน์แล้ว",
      "lb.savedLocalBtn": "✅ บันทึกในเครื่องแล้ว",
      "lb.savedOnlineMsg": "☁️ บันทึกคะแนนขึ้นตารางอันดับออนไลน์ (Firebase) เรียบร้อย!",
      "lb.savedLocalMsg": "💾 บันทึกในเครื่องแล้ว (ออฟไลน์/ยังไม่เปิด Firestore)",
      "lb.empty": "ยังไม่มีสถิติในหมวดนี้ — เล่นจบแล้วบันทึกอันดับแรกของคุณได้เลย!",
      "lb.modeNormal": "ปกติ",
      "lb.accuracy": "แม่น {val}%",
      "lb.loading": "☁️ กำลังโหลดอันดับออนไลน์..."
    },
    {
      "lb.saving": "⏳ Saving...",
      "lb.savedOnlineBtn": "☁️ Saved Online",
      "lb.savedLocalBtn": "✅ Saved Locally",
      "lb.savedOnlineMsg": "☁️ Score saved to the online leaderboard (Firebase)!",
      "lb.savedLocalMsg": "💾 Saved locally (offline / Firestore unavailable)",
      "lb.empty": "No scores in this category yet — finish a run to claim the #1 spot!",
      "lb.modeNormal": "Classic",
      "lb.accuracy": "Acc {val}%",
      "lb.loading": "☁️ Loading online leaderboard..."
    }
  );
}
const FIREBASE_CONFIG = {
  projectId: "tense-defender-game",
  appId: "1:264953287442:web:85b645a4df6b57f35ad9cb",
  storageBucket: "tense-defender-game.firebasestorage.app",
  apiKey: "AIzaSyCLaF8GH1FA4E6Ez8A33tE2ldvV9K5ItAg",
  authDomain: "tense-defender-game.firebaseapp.com",
  messagingSenderId: "264953287442",
  measurementId: "G-9N7E7DWH8S"
};

let fbDb = null;
try {
  if (window.firebase && firebase.initializeApp) {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    fbDb = firebase.firestore();
  }
} catch (err) {
  console.warn("Firebase init skipped, using localStorage fallback:", err);
}

const LB_KEY = "tense_defender_leaderboard_v1";
const PLAYER_NAME_KEY = "tense_defender_player_name_v1";
const leaderboardModal = document.getElementById("leaderboardModal");
const lbList = document.getElementById("lbList");
const lbPlayerNameInput = document.getElementById("lbPlayerNameInput");
const lbSaveBtn = document.getElementById("lbSaveBtn");
const lbSaveMsg = document.getElementById("lbSaveMsg");

let currentLbFilter = "all";
let lastRunEntry = null;
let lbSavedThisRun = false;
let onlineLbCache = null;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[c]));
}

function getSavedPlayerName() {
  try { return localStorage.getItem(PLAYER_NAME_KEY) || ""; } catch { return ""; }
}

function savePlayerName(name) {
  try { localStorage.setItem(PLAYER_NAME_KEY, name); } catch {}
}

function loadLeaderboard() {
  try {
    const arr = JSON.parse(localStorage.getItem(LB_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveLeaderboard(arr) {
  try { localStorage.setItem(LB_KEY, JSON.stringify(arr)); } catch {}
}

async function saveScoreToLeaderboard() {
  if (!lastRunEntry || lbSavedThisRun) return;
  const name = (lbPlayerNameInput.value || "").trim().slice(0, 20) || "Player";
  savePlayerName(name);

  const entry = {
    name,
    score: Math.min(10000000, Math.max(0, Math.round(Number(lastRunEntry.score) || 0))),
    wave: Math.min(999, Math.max(1, Math.round(Number(lastRunEntry.wave) || 1))),
    accuracy: Math.min(100, Math.max(0, Math.round(Number(lastRunEntry.accuracy) || 0))),
    mode: lastRunEntry.mode === "reload" ? "reload" : "normal",
    tense: String(lastRunEntry.tense || "Mixed").slice(0, 30),
    difficulty: String(lastRunEntry.difficulty || "ปานกลาง").slice(0, 20),
    date: String(lastRunEntry.date || new Date().toLocaleDateString("th-TH")).slice(0, 25)
  };

  lbSavedThisRun = true;
  lbSaveBtn.disabled = true;
  lbSaveBtn.classList.add("opacity-50", "cursor-not-allowed");
  lbSaveBtn.textContent = t("lb.saving");

  // บันทึกสำรองลง localStorage เสมอ
  const list = loadLeaderboard();
  list.push(entry);
  list.sort((a, b) => b.score - a.score || b.wave - a.wave);
  saveLeaderboard(list.slice(0, 30));

  // บันทึกขึ้น Firebase Firestore (ออนไลน์ข้ามเครื่อง)
  let savedOnline = false;
  if (fbDb) {
    try {
      await fbDb.collection("leaderboard").add({
        ...entry,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      savedOnline = true;
      onlineLbCache = null; // refresh on next open
    } catch (err) {
      console.warn("Firestore save failed, kept in localStorage:", err);
    }
  }

  lbSaveBtn.textContent = savedOnline ? t("lb.savedOnlineBtn") : t("lb.savedLocalBtn");
  lbSaveMsg.textContent = savedOnline ? t("lb.savedOnlineMsg") : t("lb.savedLocalMsg");
  lbSaveMsg.classList.remove("hidden");
  sfx.upgrade();
}

function renderLeaderboard(sourceList) {
  const all = sourceList || onlineLbCache || loadLeaderboard();
  const diffFilter = document.getElementById("lbDiffFilter")?.value || "all";
  const tenseFilter = document.getElementById("lbTenseFilter")?.value || "all";
  const filtered = all.filter(item => {
    if (currentLbFilter !== "all" && item.mode !== currentLbFilter) return false;
    if (diffFilter !== "all" && item.difficulty !== diffFilter) return false;
    if (tenseFilter !== "all" && item.tense !== tenseFilter) return false;
    return true;
  });
  const top = filtered.slice(0, 10);

  document.querySelectorAll(".lb-tab").forEach(btn => {
    const active = btn.dataset.lbfilter === currentLbFilter;
    btn.className = active
      ? "lb-tab arcade-option opt-cyan px-3 py-1.5 rounded-xl text-xs font-bold text-cyan-200 cursor-pointer"
      : "lb-tab arcade-option px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 cursor-pointer";
  });

  const lbClearBtn = document.getElementById("lbClearBtn");
  if (lbClearBtn) lbClearBtn.classList.toggle("hidden", !!onlineLbCache);

  if (top.length === 0) {
    lbList.innerHTML = `<div class="p-6 text-center text-sm text-slate-400 bg-slate-950/60 rounded-2xl border border-slate-800">${t("lb.empty")}</div>`;
    return;
  }

  const medals = ["🥇", "🥈", "🥉"];
  lbList.innerHTML = top.map((row, i) => {
    const rank = medals[i] || `#${i + 1}`;
    const modeBadge = row.mode === "reload"
      ? `<span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">Reload</span>`
      : `<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">${t("lb.modeNormal")}</span>`;
    const rowBg = i === 0 ? "bg-amber-500/10 border-amber-400/50" : "bg-slate-800/75 border-slate-700/80";
    const diffLabel = typeof getDifficultyLabel === "function" ? getDifficultyLabel(row.difficulty) : row.difficulty;
    return `
      <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${rowBg}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-7 text-center font-black text-base shrink-0">${rank}</span>
          <div class="min-w-0">
            <div class="font-bold text-white text-sm truncate">${escapeHtml(row.name)} ${modeBadge}</div>
            <div class="text-[11px] text-slate-400 truncate">Wave ${row.wave} • ${t("lb.accuracy", { val: row.accuracy })} • ${escapeHtml(row.tense)} • ${escapeHtml(diffLabel)}</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="font-black text-amber-300 text-base">${Number(row.score).toLocaleString()}</div>
          <div class="text-[10px] text-slate-500">${escapeHtml(row.date || "")}</div>
        </div>
      </div>`;
  }).join("");
}

async function openLeaderboard(filter) {
  if (filter) currentLbFilter = filter;
  leaderboardModal.classList.remove("hidden");
  if (fbDb) {
    lbList.innerHTML = `<div class="p-6 text-center text-sm text-cyan-300 bg-slate-950/60 rounded-2xl border border-slate-800">${t("lb.loading")}</div>`;
    try {
      const snap = await fbDb.collection("leaderboard")
        .orderBy("score", "desc")
        .limit(50)
        .get();
      const rows = snap.docs.map(d => d.data());
      onlineLbCache = rows;
      renderLeaderboard(rows);
      return;
    } catch (err) {
      console.warn("Firestore read failed, falling back to localStorage:", err);
      onlineLbCache = null;
    }
  }
  renderLeaderboard(loadLeaderboard());
}

function closeLeaderboard() {
  leaderboardModal.classList.add("hidden");
}

