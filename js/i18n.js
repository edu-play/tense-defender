// =========================================================================
// ระบบสองภาษา (TH / EN) — i18n Core
// =========================================================================
const LANG_KEY = "tense_defender_lang_v1";

const I18N = {
  th: {
    // Meta
    "meta.title": "Tense Defender — ป้อมปราการต้านกาลเวลา",
    "meta.description": "Tense Defender — เกมอาร์เขตฝึกภาษาอังกฤษเรื่อง Tense แบบเรียลไทม์ เล่นคนเดียวหรือชวนเพื่อนแข่ง Co-op / Versus ออนไลน์",

    // Common / Shared
    "common.langToggleTitle": "สลับภาษา ไทย / อังกฤษ",
    "common.back": "◀ กลับ",
    "common.mainMenu": "◀ เมนูหลัก",
    "common.close": "ปิดหน้าต่าง",

    // Difficulty canonical labels
    "diff.easy": "ง่าย",
    "diff.medium": "ปานกลาง",
    "diff.hard": "ท้าทาย",
    "diff.easyDesc": "ช้า • 5 หัวใจ",
    "diff.mediumDesc": "สมดุล • 4 หัวใจ",
    "diff.hardDesc": "เร็ว • 3 หัวใจ",

    // Home Step 1: Main Menu
    "home.subtitle": "ป้อมปราการต้านกาลเวลา",
    "home.feat1Desc": "อ่านคำบอกเวลา ยิงคำตอบให้ไว",
    "home.feat2Desc": "เก็บ Power-Up และ 4 สกิลกดใช้",
    "home.feat3Desc": "ลุยเดี่ยวหรือชวนเพื่อนออนไลน์",
    "home.playBtn": "▶ เริ่มเล่น (PLAY)",
    "home.shopBtn": "🛒 ร้านค้า & รางวัล",
    "home.lbBtn": "🏆 อันดับ",

    // Home Step 2: Solo vs Multi
    "players.title": "เลือกรูปแบบผู้เล่น",
    "players.subtitle": "ลุยเดี่ยวไต่เวฟ หรือเปิดห้องเล่นออนไลน์กับเพื่อน",
    "players.soloTitle": "เล่นคนเดียว",
    "players.soloDesc": "ไต่เวฟ สะสม Perks ปราบบอสทุก 5 เวฟ และทำสถิติขึ้นตารางอันดับ",
    "players.multiTitle": "เล่นหลายคน",
    "players.multiDescHtml": "สร้างห้องส่งลิงก์เชิญเพื่อน เลือกได้ทั้ง <span class=\"text-rose-300 font-semibold\">Versus</span> และ <span class=\"text-emerald-300 font-semibold\">Co-op</span>",
    "players.quickJoin": "🔑 มีรหัสห้องจากเพื่อนแล้ว? กดเพื่อกรอกรหัสเข้าห้องเลย",

    // Home Step 3: Setup
    "setup.playerSolo": "👤 เล่นคนเดียว",
    "setup.modeLabel": "เลือกโหมดการเล่น",
    "setup.modeNormalTitle": "🎯 โหมดปกติ",
    "setup.modeNormalDesc": "ยิงคำตอบตรงเป้า ไม่จำกัดกระสุน",
    "setup.modeReloadTitle": "🔫 โหมด Reload",
    "setup.modeReloadDesc": "ลากเล็งทัชแพด • ตอบเพื่อเติมกระสุน",
    "setup.tenseLabel": "เลือก Tense ที่ต้องการฝึก",
    "setup.tenseMixed": "🌌 รวมทุก Tense",
    "setup.diffLabel": "ระดับความเร็ว / ความยาก",
    "setup.startBtn": "🚀 เริ่มภารกิจ (START)",

    // Home Step 4: Multiplayer Lobby
    "lobby.nameLabel": "ชื่อเล่นของคุณ",
    "lobby.namePlaceholder": "ใส่ชื่อเล่น...",
    "lobby.typeLabel": "เลือกรูปแบบ (สำหรับผู้สร้างห้อง)",
    "lobby.versusTitle": "⚔️ แข่งเอาชีวิตรอด",
    "lobby.versusDesc": "รอดนานสุดชนะ • x5 ส่งป่วน",
    "lobby.coopTitle": "🤝 Co-op",
    "lobby.coopDesc": "แชร์เลือดฐาน ช่วยกันปราบบอส",
    "lobby.summaryDefault": "🎯 โหมดปกติ • รวมทุก Tense • ระดับปานกลาง",
    "lobby.createBtn": "➕ สร้างห้องใหม่",
    "lobby.orJoin": "หรือเข้าห้องเพื่อน",
    "lobby.joinBtn": "🚪 เข้าห้อง",
    "lobby.codeLabel": "รหัสห้อง (ส่งให้เพื่อน)",
    "lobby.copyCodeBtn": "📋 รหัส",
    "lobby.shareLinkBtn": "🔗 ลิงก์เชิญ",
    "lobby.playersTitle": "ผู้เล่นในห้อง",
    "lobby.startMatchBtn": "🚀 เริ่มการแข่งขัน!",
    "lobby.waitGuest": "⏳ รอหัวหน้าห้องเริ่มเกม...",
    "lobby.leaveBtn": "ออกจากห้อง",

    // Gameplay HUD
    "hud.menuBtnTitle": "กลับเมนูหลัก",
    "hud.menuBtnText": " เมนู",
    "hud.pauseBtnTitle": "พักเกมชั่วคราว (คีย์ P / Esc)",
    "hud.pauseBtnText": "พัก",
    "hud.muteBtnTitle": "เปิด/ปิดเสียง",
    "hud.turretDefault": "ป้อม Lv.1",
    "hud.shieldDefault": "🛡️ ปิด",
    "hud.mobileAimHint": "👆 ลากตรงไหนก็ได้เพื่อเล็ง",
    "hud.mobileFire": "ยิง",
    "hud.scanning": "กำลังสแกนหาเอเลี่ยน...",
    "hud.reloadTitle": "ตอบคำถามเพื่อเติมกระสุน (คีย์ R)",
    "hud.hintTitle": "50/50 ตัดตัวเลือกผิด 2 ข้อ (คีย์ Q)",
    "hud.laserTitle": "เลเซอร์กวาดจอ -1 HP ทุกตัว (คีย์ W)",
    "hud.freezeTitle": "หยุดเวลาเอเลี่ยน 4 วินาที (คีย์ F)",
    "hud.empTitle": "ยิงคลื่น EMP ทำลายเป้าทันที (คีย์ E)",

    // Modals: Reload / Perk / Pause
    "reloadModal.desc": "ตอบคำถามให้ถูกเพื่อเติมกระสุนให้เต็ม! (ตอบผิดได้ฉุกเฉิน +2 นัด)",
    "perkModal.title": "เลือกความสามารถพิเศษ 1 อย่าง",
    "perkModal.desc": "สะสม Perk เพื่อเสริมแกร่งป้อมปราการของคุณ!",
    "perkModal.rerollDefault": "🎲 สุ่มใหม่ (0)",
    "perkModal.shopBtn": "🛒 ร้านค้า",
    "pause.title": "พักเกมชั่วคราว",
    "pause.resumeBtn": "▶️ เล่นต่อ (RESUME)",
    "pause.restartBtn": "🔄 เริ่มเกมใหม่",
    "pause.menuBtn": "◀ กลับเมนูหลัก",

    // Summary Screen
    "summary.title": "สรุปผลการป้องกันฐาน",
    "summary.subtitle": "ภารกิจสิ้นสุดลงแล้ว",
    "summary.mpTitle": "⚔️ ผลการแข่งขันออนไลน์",
    "summary.statScore": "คะแนนรวม",
    "summary.statWave": "เวฟสูงสุด",
    "summary.statCombo": "Max Combo",
    "summary.statAccuracy": "ความแม่นยำ",
    "summary.reviewTitle": "📘 ทบทวนข้อที่พลาด",
    "summary.defeatedDefault": "กำจัดเอเลี่ยน: 0 ตัว",
    "summary.lbPlaceholder": "ใส่ชื่อเพื่อบันทึกอันดับ...",
    "summary.lbSaveBtn": "💾 บันทึกอันดับ",
    "summary.lbSaved": "✅ บันทึกคะแนนลงตารางอันดับแล้ว!",
    "summary.playAgainBtn": "🔄 เล่นอีกครั้ง",
    "summary.lbBtn": "🏆 อันดับ",
    "summary.shopBtn": "🛒 ร้านค้า",
    "summary.menuBtn": "🏠 เมนู",

    // Shop Modal
    "shop.title": "🛒 ร้านค้า & คลังรางวัล",
    "shop.tabUpgrades": "⚡ อัปเกรด",
    "shop.tabSkins": "🎨 สกินป้อม",
    "shop.tabAchievements": "🏅 รางวัล",
    "shop.subtitleDefault": "เก็บเหรียญจากการตอบถูก (+1), เคลียร์เวฟ (+2) และปราบบอส (+10) • อัปเกรดเป็นของถาวร",

    // Leaderboard Modal
    "lb.title": "🏆 ตารางอันดับคะแนน (Top 10)",
    "lb.clearBtn": "ล้างอันดับ",
    "lb.tabAll": "🌌 ทั้งหมด",
    "lb.tabNormal": "🎯 โหมดปกติ",
    "lb.tabReload": "🔫 โหมด Reload",
    "lb.diffAll": "ระดับ: ทั้งหมด",
    "lb.diffEasy": "ระดับ: ง่าย",
    "lb.diffMedium": "ระดับ: ปานกลาง",
    "lb.diffHard": "ระดับ: ท้าทาย",
    "lb.tenseAll": "Tense: ทั้งหมด",
    "lb.tenseMixed": "Mixed (รวมทุก Tense)",
    "lb.closeBtn": "ปิดตารางอันดับ"
  },
  en: {
    // Meta
    "meta.title": "Tense Defender — Grammar Tower Defense",
    "meta.description": "Tense Defender — Real-time arcade English tense trainer. Play solo or invite friends for online Co-op / Versus.",

    // Common / Shared
    "common.langToggleTitle": "Switch language Thai / English",
    "common.back": "◀ Back",
    "common.mainMenu": "◀ Main Menu",
    "common.close": "Close",

    // Difficulty canonical labels
    "diff.easy": "Easy",
    "diff.medium": "Medium",
    "diff.hard": "Hard",
    "diff.easyDesc": "Slow • 5 Hearts",
    "diff.mediumDesc": "Balanced • 4 Hearts",
    "diff.hardDesc": "Fast • 3 Hearts",

    // Home Step 1: Main Menu
    "home.subtitle": "Grammar Tower Defense",
    "home.feat1Desc": "Spot time clues & shoot fast",
    "home.feat2Desc": "Collect Power-Ups & 4 skills",
    "home.feat3Desc": "Go solo or play online",
    "home.playBtn": "▶ PLAY",
    "home.shopBtn": "🛒 Shop & Awards",
    "home.lbBtn": "🏆 Ranking",

    // Home Step 2: Solo vs Multi
    "players.title": "Choose Player Mode",
    "players.subtitle": "Survive solo waves or create an online room with friends",
    "players.soloTitle": "Solo",
    "players.soloDesc": "Climb waves, stack Perks, defeat bosses every 5 waves, and top the leaderboard.",
    "players.multiTitle": "Multiplayer",
    "players.multiDescHtml": "Create a room and share an invite link for <span class=\"text-rose-300 font-semibold\">Versus</span> or <span class=\"text-emerald-300 font-semibold\">Co-op</span>.",
    "players.quickJoin": "🔑 Have a room code from a friend? Tap to join now",

    // Home Step 3: Setup
    "setup.playerSolo": "👤 Solo",
    "setup.modeLabel": "Choose Game Mode",
    "setup.modeNormalTitle": "🎯 Normal Mode",
    "setup.modeNormalDesc": "Tap the right verb • Unlimited ammo",
    "setup.modeReloadTitle": "🔫 Reload Mode",
    "setup.modeReloadDesc": "Drag to aim • Answer to reload",
    "setup.tenseLabel": "Choose Tense to Practice",
    "setup.tenseMixed": "🌌 All Tenses",
    "setup.diffLabel": "Speed / Difficulty",
    "setup.startBtn": "🚀 START MISSION",

    // Home Step 4: Multiplayer Lobby
    "lobby.nameLabel": "Your Nickname",
    "lobby.namePlaceholder": "Enter nickname...",
    "lobby.typeLabel": "Match Type (Host)",
    "lobby.versusTitle": "⚔️ Versus Survival",
    "lobby.versusDesc": "Last one standing • x5 sends hazard",
    "lobby.coopTitle": "🤝 Co-op",
    "lobby.coopDesc": "Shared base HP • Beat bosses together",
    "lobby.summaryDefault": "🎯 Normal Mode • All Tenses • Medium",
    "lobby.createBtn": "➕ Create Room",
    "lobby.orJoin": "Or join a friend",
    "lobby.joinBtn": "🚪 Join",
    "lobby.codeLabel": "Room Code (Share with friends)",
    "lobby.copyCodeBtn": "📋 Code",
    "lobby.shareLinkBtn": "🔗 Invite Link",
    "lobby.playersTitle": "Players in Room",
    "lobby.startMatchBtn": "🚀 Start Match!",
    "lobby.waitGuest": "⏳ Waiting for host to start...",
    "lobby.leaveBtn": "Leave Room",

    // Gameplay HUD
    "hud.menuBtnTitle": "Back to Main Menu",
    "hud.menuBtnText": " Menu",
    "hud.pauseBtnTitle": "Pause (P / Esc)",
    "hud.pauseBtnText": "Pause",
    "hud.muteBtnTitle": "Toggle sound",
    "hud.turretDefault": "Turret Lv.1",
    "hud.shieldDefault": "🛡️ Off",
    "hud.mobileAimHint": "👆 Drag anywhere to aim",
    "hud.mobileFire": "FIRE",
    "hud.scanning": "Scanning for aliens...",
    "hud.reloadTitle": "Answer to reload ammo (Key R)",
    "hud.hintTitle": "50/50 Remove 2 wrong choices (Key Q)",
    "hud.laserTitle": "Screen laser -1 HP all enemies (Key W)",
    "hud.freezeTitle": "Freeze aliens for 4s (Key F)",
    "hud.empTitle": "EMP blast destroys target (Key E)",

    // Modals: Reload / Perk / Pause
    "reloadModal.desc": "Answer correctly to fully reload! (Wrong gives emergency +2 ammo)",
    "perkModal.title": "Choose 1 Upgrade",
    "perkModal.desc": "Stack Perks to power up your turret!",
    "perkModal.rerollDefault": "🎲 Reroll (0)",
    "perkModal.shopBtn": "🛒 Shop",
    "pause.title": "Game Paused",
    "pause.resumeBtn": "▶️ RESUME",
    "pause.restartBtn": "🔄 Restart",
    "pause.menuBtn": "◀ Main Menu",

    // Summary Screen
    "summary.title": "Defense Summary",
    "summary.subtitle": "Mission complete",
    "summary.mpTitle": "⚔️ Online Match Results",
    "summary.statScore": "Total Score",
    "summary.statWave": "Max Wave",
    "summary.statCombo": "Max Combo",
    "summary.statAccuracy": "Accuracy",
    "summary.reviewTitle": "📘 Review Mistakes",
    "summary.defeatedDefault": "Aliens defeated: 0",
    "summary.lbPlaceholder": "Enter name to save score...",
    "summary.lbSaveBtn": "💾 Save Score",
    "summary.lbSaved": "✅ Score saved to leaderboard!",
    "summary.playAgainBtn": "🔄 Play Again",
    "summary.lbBtn": "🏆 Ranking",
    "summary.shopBtn": "🛒 Shop",
    "summary.menuBtn": "🏠 Menu",

    // Shop Modal
    "shop.title": "🛒 Shop & Achievements",
    "shop.tabUpgrades": "⚡ Upgrades",
    "shop.tabSkins": "🎨 Skins",
    "shop.tabAchievements": "🏅 Awards",
    "shop.subtitleDefault": "Earn coins from right answers (+1), wave clears (+2), and bosses (+10) • Upgrades are permanent",

    // Leaderboard Modal
    "lb.title": "🏆 Leaderboard (Top 10)",
    "lb.clearBtn": "Clear",
    "lb.tabAll": "🌌 All",
    "lb.tabNormal": "🎯 Normal",
    "lb.tabReload": "🔫 Reload",
    "lb.diffAll": "Difficulty: All",
    "lb.diffEasy": "Difficulty: Easy",
    "lb.diffMedium": "Difficulty: Medium",
    "lb.diffHard": "Difficulty: Hard",
    "lb.tenseAll": "Tense: All",
    "lb.tenseMixed": "Mixed (All Tenses)",
    "lb.closeBtn": "Close Leaderboard"
  }
};

function registerI18n(thDict, enDict) {
  if (thDict && typeof thDict === "object") Object.assign(I18N.th, thDict);
  if (enDict && typeof enDict === "object") Object.assign(I18N.en, enDict);
}

function getLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "th";
  } catch {
    return "th";
  }
}

function t(key, vars) {
  const lang = getLang();
  let str = (I18N[lang] && I18N[lang][key] !== undefined)
    ? I18N[lang][key]
    : (I18N.th[key] !== undefined ? I18N.th[key] : key);
  if (vars && typeof vars === "object") {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

function pickExplain(qOrMistake) {
  if (!qOrMistake) return "";
  if (getLang() === "en") return qOrMistake.explainEn || qOrMistake.explain || "";
  return qOrMistake.explain || "";
}

function getDifficultyLabel(labelOrKey) {
  const map = {
    "ง่าย": "diff.easy",
    "ปานกลาง": "diff.medium",
    "ท้าทาย": "diff.hard",
    easy: "diff.easy",
    medium: "diff.medium",
    hard: "diff.hard"
  };
  const key = map[labelOrKey];
  return key ? t(key) : (labelOrKey || "");
}

function applyI18n() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = t("meta.title");

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.placeholder = t(key);
  });
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (key) el.title = t(key);
  });

  const labelHtml = lang === "en"
    ? `<span class="text-slate-500">TH</span><span class="text-slate-600 mx-0.5">/</span><span class="text-cyan-300 font-extrabold">EN</span>`
    : `<span class="text-cyan-300 font-extrabold">TH</span><span class="text-slate-600 mx-0.5">/</span><span class="text-slate-500">EN</span>`;

  document.querySelectorAll(".lang-toggle-btn").forEach(btn => {
    btn.title = t("common.langToggleTitle");
    const labelEl = btn.querySelector(".lang-toggle-label");
    if (labelEl) labelEl.innerHTML = labelHtml;
    else btn.innerHTML = labelHtml;
  });
}

function setLang(lang) {
  const next = lang === "en" ? "en" : "th";
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {}
  applyI18n();

  if (typeof syncSoundButtons === "function") syncSoundButtons();
  if (typeof state !== "undefined" && state.running) {
    if (typeof updateHUD === "function") updateHUD();
    if (typeof updateTargetUI === "function") updateTargetUI();
  }
  const waitingEl = document.getElementById("mpLobbyWaiting");
  if (waitingEl && !waitingEl.classList.contains("hidden") && typeof mpRoomCode !== "undefined" && mpRoomCode) {
    if (typeof mpRenderWaitingRoom === "function") mpRenderWaitingRoom();
  }
  const shopEl = document.getElementById("shopModal");
  if (shopEl && !shopEl.classList.contains("hidden") && typeof renderShop === "function") {
    renderShop();
  }
  const lbEl = document.getElementById("leaderboardModal");
  if (lbEl && !lbEl.classList.contains("hidden") && typeof renderLeaderboard === "function") {
    renderLeaderboard();
  }
  if (typeof updateMpSetupSummary === "function") updateMpSetupSummary();
}

function toggleLang() {
  setLang(getLang() === "en" ? "th" : "en");
}
