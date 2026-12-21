// =========================================================================
// ตัวแปรสถานะเกมและ DOM ELEMENTS
// =========================================================================
const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const summaryScreen = document.getElementById("summaryScreen");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const canvasWrapper = document.getElementById("canvasWrapper");

const hudWave = document.getElementById("hudWave");
const hudScore = document.getElementById("hudScore");
const hudCombo = document.getElementById("hudCombo");
const hudComboBox = document.getElementById("hudComboBox");
const hudHearts = document.getElementById("hudHearts");
const hudTurret = document.getElementById("hudTurret");
const hudShield = document.getElementById("hudShield");
const hudTurretMobile = document.getElementById("hudTurretMobile");
const hudShieldMobile = document.getElementById("hudShieldMobile");

const targetBadge = document.getElementById("targetBadge");
const targetTenseTag = document.getElementById("targetTenseTag");
const targetSentence = document.getElementById("targetSentence");
const skillHintBtn = document.getElementById("skillHintBtn");
const skillLaserBtn = document.getElementById("skillLaserBtn");
const hintCountEl = document.getElementById("hintCount");
const laserCountEl = document.getElementById("laserCount");
const skillFreezeBtn = document.getElementById("skillFreezeBtn");
const skillEmpBtn = document.getElementById("skillEmpBtn");
const freezeCountEl = document.getElementById("freezeCount");
const empCountEl = document.getElementById("empCount");
const pauseBtn = document.getElementById("pauseBtn");
const pauseModal = document.getElementById("pauseModal");
const pauseWave = document.getElementById("pauseWave");
const pauseScore = document.getElementById("pauseScore");
const pauseCombo = document.getElementById("pauseCombo");
const hudAmmo = document.getElementById("hudAmmo");
const hudAmmoBox = document.getElementById("hudAmmoBox");
const hudPerksBar = document.getElementById("hudPerksBar");
const hudBuffsBar = document.getElementById("hudBuffsBar");
const mobileAimHint = document.getElementById("mobileAimHint");
const mobileFireBtn = document.getElementById("mobileFireBtn");
const reloadBtn = document.getElementById("reloadBtn");
const reloadModal = document.getElementById("reloadModal");
const reloadTenseTag = document.getElementById("reloadTenseTag");
const reloadQuestionText = document.getElementById("reloadQuestionText");
const reloadAnsButtons = Array.from(document.querySelectorAll(".reload-ans-btn"));
const perkModal = document.getElementById("perkModal");
const perkCardsGrid = document.getElementById("perkCardsGrid");
const answerButtons = Array.from(document.querySelectorAll("#answerGrid .answer-btn"));

const HIGH_SCORE_KEY = "tense_defender_high_score_v1";

registerI18n(
  {
    "game.perk.extended_mag.desc": "ความจุกระสุน +3 นัด และเติมกระสุนเต็มทันที",
    "game.perk.cryo_core.desc": "เอเลี่ยนเคลื่อนที่ช้าลง 18% ถาวร + รับสกิล ❄️ +1",
    "game.perk.emp_battery.desc": "รับสกิล 💥 EMP ทันที +2 นัด",
    "game.perk.piercing_shot.desc": "ทำดาเมจบอส +1 เพิ่มเติม และคะแนนทุกนัด +25%",
    "game.perk.base_repair.desc": "ฟื้นฟู +1 หัวใจ (หากหัวใจเต็มจะเพิ่ม Max ❤️ +1)",
    "game.perk.auto_shield.desc": "เปิดโล่ป้องกันทันที และได้โล่เร็วขึ้นทุก 4 Combo",
    "game.perk.twin_barrel.desc": "ป้อมปืนขั้นต่ำ Lv.2 ถาวร (ไม่ตกเหลือ Lv.1 เมื่อพลาด)",
    "game.perk.quick_hands.desc": "ตอบถูก 1 ข้อ ได้กระสุนเพิ่มอีก +2 นัด",
    "game.perk.crit_mastery.desc": "ตัวคูณคะแนนจาก Combo แรงขึ้น +40%",
    "game.perk.ricochet.desc": "กระสุนเด้งขอบจอซ้าย/ขวา และเด้งใส่ศัตรูตัวถัดไป +1 ครั้ง (โหมดปกติ: สายฟ้าเด้งเมื่อศัตรูตาย) • ซ้อนได้",
    "game.perk.nova.desc": "ศัตรูตายแล้วระเบิดเป็นวง ทำดาเมจ 1 รอบตัว (ซ้อนแล้ววงใหญ่ขึ้น)",
    "game.perk.phoenix.desc": "เมื่อหัวใจหมด ฐานฟื้นคืนชีพ 1 ครั้งพร้อม 2 หัวใจ",
    "game.perk.midas.desc": "ได้เหรียญ x2 ตลอดรอบนี้ (เอาไปซื้ออัปเกรดถาวร)",
    "game.soundOff": "เสียง: ปิด",
    "game.soundOn": "เสียง: เปิด",
    "game.badgeOnline": "👥 เล่นหลายคน (Online)",
    "game.btnLobby": "➡️ ไปที่ห้องเล่นหลายคน (LOBBY)",
    "game.badgeSolo": "👤 เล่นคนเดียว (Solo)",
    "game.btnStart": "🚀 เริ่มภารกิจ (START)",
    "game.turretLv": "ป้อม Lv.{lv}",
    "game.turretLvMax": "ป้อม Lv.3 ⚡",
    "game.shieldReady": "🛡️ พร้อม",
    "game.shieldOff": "🛡️ ปิด",
    "game.waveNext": "เตรียมพร้อมเข้าสู่ Wave {wave}...",
    "game.scanning": "กำลังสแกนหาเอเลี่ยน...",
    "game.bossBannerSubReload": "เล็งยิงยานแม่! ตอบคำถามด้านล่างเพื่อเติมกระสุน",
    "game.bossBannerSubNormal": "เติมประโยคคำถาม Did + S + V1? เพื่อทำดาเมจหนัก!",
    "game.waveBannerSub": "ป้องกันฐานจากฝูงเอเลี่ยน!",
    "game.bossSpawnMinion": "👾 บอสปล่อยลูกน้อง!",
    "game.bossShotReload": "☄️ ยิงสกัดกระสุนบอส!",
    "game.bossShotNormal": "☄️ ตอบถูกเพื่อทำลายกระสุนบอส!",
    "game.bossShield": "🛡️ บอสเปิดโล่! รอจังหวะยิง",
    "game.bossBlocked": "🛡️ BLOCKED! รอโล่หายก่อนยิง",
    "game.armorBreak": "🛡️ เกราะแตก! +{pts}",
    "game.missWrong": "MISS! คำตอบผิด",
    "game.shieldBlocked": "🛡️ โล่รับความเสียหาย!",
    "game.baseHit": "💔 ฐานถูกโจมตี -1 ❤️",
    "game.phoenixSub": "ฐานฟื้นคืนชีพพร้อม 2 หัวใจ!",
    "game.bossLaserHit": "⚡ บอสยิงเลเซอร์ใส่ฐาน!",
    "game.alienHitBase": "👾 เอเลี่ยนบุกถึงฐาน!",
    "game.bossShotHitBase": "☄️ กระสุนบอสโดนฐาน!",
    "game.slowHint": "⏳ ชะลอเวลาให้อ่านโจทย์ • ตอบเพื่อเติมกระสุน!",
    "game.ammoEmpty": "🔫 กระสุนหมด! ตอบด้านล่าง",
    "game.allTenses": "รวมทุก Tense",
    "game.modeReloadShort": "🔫 Reload",
    "game.modeNormalShort": "🎯 ปกติ",
    "game.summarySubtitle": "{mode} • {tense} • ระดับ: {diff} • สถิติสูงสุด: {best}",
    "game.sumDefeated": "กำจัดเอเลี่ยน: {count} ตัว • Perks: {perks} • 🪙 +{coins}",
    "game.noMistakes": "✨ ยอดเยี่ยมมาก! รอบนี้ไม่มีข้อผิดพลาดเลย — แม่นยำเรื่อง Tense สุดๆ!",
    "game.lbSaveBtn": "💾 บันทึกอันดับ",
    "game.rematchHost": "🔁 Rematch (ห้องเดิม)",
    "game.rematchGuest": "⏳ กลับห้องรอ Rematch",
    "game.playAgain": "🔄 เล่นอีกครั้ง",
    "game.reloadFull": "🔄 RELOAD เต็ม ({ammo} นัด)!",
    "game.reloadWrong": "⚠️ ตอบผิด! เติมฉุกเฉิน +2 นัด",
    "game.perkReroll": "🎲 สุ่มใหม่ ({count})",
    "game.perkPickCta": "คลิกเพื่อเลือกใช้งาน →",
    "game.reloadGain": "🔄 +{gain} กระสุน!",
    "game.turretUpgrade": "⚡ TURRET LV.{lv} (ยิงกระจาย)!",
    "game.wrongAnswerIs": "❌ ผิด! คำตอบคือ \"{answer}\"",
    "game.outOfAmmoHint": "กระสุนหมด! ตอบคำถามด้านล่าง",
    "game.armoredBreakShort": "🛡️ เกราะแตก!",
    "game.splitterPop": "💢 แตกตัว!",
    "game.overdriveReload": "♾️ OVERDRIVE! กระสุนไม่จำกัด",
    "game.overdriveNormal": "♾️ OVERDRIVE! Lv.3 + DMG x2",
    "game.hintUsed": "💡 50/50! ตัดตัวเลือกผิด 2 ข้อ",
    "game.empPierce": "💥 EMP! ทะลุโล่ -2 HP"
  },
  {
    "game.perk.extended_mag.desc": "+3 max ammo and instantly refill magazine.",
    "game.perk.cryo_core.desc": "Aliens move 18% slower permanently + gain ❄️ +1.",
    "game.perk.emp_battery.desc": "Instantly gain +2 💥 EMP charges.",
    "game.perk.piercing_shot.desc": "+1 bonus damage to bosses and +25% score per shot.",
    "game.perk.base_repair.desc": "Restore +1 heart (or +1 Max ❤️ if already full).",
    "game.perk.auto_shield.desc": "Activate shield now and recharge it every 4 Combo.",
    "game.perk.twin_barrel.desc": "Minimum turret Lv.2 permanently (never drops to Lv.1).",
    "game.perk.quick_hands.desc": "Each correct answer grants +2 extra ammo.",
    "game.perk.crit_mastery.desc": "Combo score multiplier boosted by +40%.",
    "game.perk.ricochet.desc": "Shots bounce off left/right walls & to +1 extra enemy (Normal: lightning on kill) • Stackable.",
    "game.perk.nova.desc": "Defeated enemies explode for 1 AoE damage (stacks wider).",
    "game.perk.phoenix.desc": "When hearts hit 0, revive once with 2 hearts.",
    "game.perk.midas.desc": "Double coins (x2) for the rest of this run.",
    "game.soundOff": "Sound: Off",
    "game.soundOn": "Sound: On",
    "game.badgeOnline": "👥 Multiplayer (Online)",
    "game.btnLobby": "➡️ GO TO ONLINE LOBBY",
    "game.badgeSolo": "👤 Solo",
    "game.btnStart": "🚀 START MISSION",
    "game.turretLv": "Turret Lv.{lv}",
    "game.turretLvMax": "Turret Lv.3 ⚡",
    "game.shieldReady": "🛡️ Ready",
    "game.shieldOff": "🛡️ Off",
    "game.waveNext": "Preparing Wave {wave}...",
    "game.scanning": "Scanning for aliens...",
    "game.bossBannerSubReload": "Aim at the mothership! Answer below to reload.",
    "game.bossBannerSubNormal": "Complete Did + S + V1? to deal heavy damage!",
    "game.waveBannerSub": "Defend the base from the alien swarm!",
    "game.bossSpawnMinion": "👾 Boss spawned minions!",
    "game.bossShotReload": "☄️ Shoot down the boss shot!",
    "game.bossShotNormal": "☄️ Answer right to destroy the boss shot!",
    "game.bossShield": "🛡️ Boss shield up! Wait for an opening",
    "game.bossBlocked": "🛡️ BLOCKED! Wait for shield to drop",
    "game.armorBreak": "🛡️ Armor broken! +{pts}",
    "game.missWrong": "MISS! Wrong answer",
    "game.shieldBlocked": "🛡️ Shield absorbed damage!",
    "game.baseHit": "💔 Base hit -1 ❤️",
    "game.phoenixSub": "Base revived with 2 hearts!",
    "game.bossLaserHit": "⚡ Boss laser hit the base!",
    "game.alienHitBase": "👾 Alien breached the base!",
    "game.bossShotHitBase": "☄️ Boss shot hit the base!",
    "game.slowHint": "⏳ Time slowed to read • Answer to reload!",
    "game.ammoEmpty": "🔫 Empty! Answer below",
    "game.allTenses": "All Tenses",
    "game.modeReloadShort": "🔫 Reload",
    "game.modeNormalShort": "🎯 Normal",
    "game.summarySubtitle": "{mode} • {tense} • Level: {diff} • Best: {best}",
    "game.sumDefeated": "Defeated: {count} • Perks: {perks} • 🪙 +{coins}",
    "game.noMistakes": "✨ Flawless run! Zero mistakes — great Tense mastery!",
    "game.lbSaveBtn": "💾 Save Score",
    "game.rematchHost": "🔁 Rematch (Same Room)",
    "game.rematchGuest": "⏳ Back to Lobby for Rematch",
    "game.playAgain": "🔄 Play Again",
    "game.reloadFull": "🔄 FULL RELOAD ({ammo} ammo)!",
    "game.reloadWrong": "⚠️ Wrong! Emergency +2 ammo",
    "game.perkReroll": "🎲 Reroll ({count})",
    "game.perkPickCta": "Click to equip →",
    "game.reloadGain": "🔄 +{gain} ammo!",
    "game.turretUpgrade": "⚡ TURRET LV.{lv} (SPREAD)!",
    "game.wrongAnswerIs": "❌ Wrong! Answer: \"{answer}\"",
    "game.outOfAmmoHint": "Out of ammo! Answer below",
    "game.armoredBreakShort": "🛡️ Armor broken!",
    "game.splitterPop": "💢 Split!",
    "game.overdriveReload": "♾️ OVERDRIVE! Unlimited ammo",
    "game.overdriveNormal": "♾️ OVERDRIVE! Lv.3 + DMG x2",
    "game.hintUsed": "💡 50/50! Removed 2 wrong choices",
    "game.empPierce": "💥 EMP! Shield pierced -2 HP"
  }
);

// =========================================================================
// ระบบ ROGUELIKE PERKS (เลือกอัปเกรด 1 ใน 3 หลังจบแต่ละเวฟ)
// =========================================================================
const ROGUELIKE_PERKS = [
  {
    id: "extended_mag",
    ammoOnly: true,
    icon: "🔫",
    name: "Extended Mag",
    rarity: "Common",
    color: "border-cyan-400/60 bg-cyan-500/10",
    desc: "ความจุกระสุน +3 นัด และเติมกระสุนเต็มทันที",
    apply: () => { state.maxAmmo += 3; state.ammo = state.maxAmmo; }
  },
  {
    id: "cryo_core",
    icon: "❄️",
    name: "Cryo Core",
    rarity: "Rare",
    color: "border-sky-400/70 bg-sky-500/15",
    desc: "เอเลี่ยนเคลื่อนที่ช้าลง 18% ถาวร + รับสกิล ❄️ +1",
    apply: () => { state.slowFactor *= 0.82; state.freezeCharges = Math.min(4, state.freezeCharges + 1); }
  },
  {
    id: "emp_battery",
    icon: "💥",
    name: "EMP Arsenal",
    rarity: "Common",
    color: "border-amber-400/70 bg-amber-500/15",
    desc: "รับสกิล 💥 EMP ทันที +2 นัด",
    apply: () => { state.empCharges = Math.min(5, state.empCharges + 2); }
  },
  {
    id: "piercing_shot",
    icon: "⚡",
    name: "Piercing Plasma",
    rarity: "Epic",
    color: "border-purple-400/80 bg-purple-500/15",
    desc: "ทำดาเมจบอส +1 เพิ่มเติม และคะแนนทุกนัด +25%",
    apply: () => { state.bonusBossDmg += 1; state.scoreMult += 0.25; }
  },
  {
    id: "base_repair",
    icon: "❤️",
    name: "Nanobot Repair",
    rarity: "Rare",
    color: "border-rose-400/70 bg-rose-500/15",
    desc: "ฟื้นฟู +1 หัวใจ (หากหัวใจเต็มจะเพิ่ม Max ❤️ +1)",
    apply: () => {
      if (state.lives < state.maxLives) state.lives++;
      else { state.maxLives++; state.lives++; }
    }
  },
  {
    id: "auto_shield",
    icon: "🛡️",
    name: "Aegis Shield",
    rarity: "Rare",
    color: "border-emerald-400/70 bg-emerald-500/15",
    desc: "เปิดโล่ป้องกันทันที และได้โล่เร็วขึ้นทุก 4 Combo",
    apply: () => { state.shieldActive = true; state.shieldComboStep = 4; }
  },
  {
    id: "twin_barrel",
    icon: "🔥",
    name: "Twin Core",
    rarity: "Epic",
    color: "border-orange-400/80 bg-orange-500/15",
    desc: "ป้อมปืนขั้นต่ำ Lv.2 ถาวร (ไม่ตกเหลือ Lv.1 เมื่อพลาด)",
    apply: () => { state.minTurretLevel = Math.max(state.minTurretLevel, 2); state.turretLevel = Math.max(state.turretLevel, 2); }
  },
  {
    id: "quick_hands",
    icon: "🔄",
    name: "Quick Reload",
    rarity: "Common",
    color: "border-teal-400/70 bg-teal-500/15",
    desc: "ตอบถูก 1 ข้อ ได้กระสุนเพิ่มอีก +2 นัด",
    ammoOnly: true,
    apply: () => { state.reloadGain += 2; }
  },
  {
    id: "crit_mastery",
    icon: "🎯",
    name: "Combo Mastery",
    rarity: "Epic",
    color: "border-yellow-400/80 bg-yellow-500/15",
    desc: "ตัวคูณคะแนนจาก Combo แรงขึ้น +40%",
    apply: () => { state.scoreMult += 0.4; }
  },
  // ---------- LEGENDARY (หายาก โอกาสสุ่มเจอเพิ่มขึ้นตามเวฟ) ----------
  {
    id: "ricochet",
    legendary: true,
    icon: "🔗",
    name: "Ricochet Arc",
    rarity: "Legendary",
    color: "border-fuchsia-400 bg-fuchsia-500/15",
    desc: "กระสุนเด้งไปโดนศัตรูตัวถัดไป +1 ครั้ง (โหมดปกติ: สายฟ้าเด้งเมื่อศัตรูตาย) • ซ้อนได้",
    apply: () => { state.ricochet++; }
  },
  {
    id: "nova",
    legendary: true,
    icon: "💣",
    name: "Nova Core",
    rarity: "Legendary",
    color: "border-fuchsia-400 bg-fuchsia-500/15",
    desc: "ศัตรูตายแล้วระเบิดเป็นวง ทำดาเมจ 1 รอบตัว (ซ้อนแล้ววงใหญ่ขึ้น)",
    apply: () => { state.nova++; }
  },
  {
    id: "phoenix",
    legendary: true,
    unique: true,
    icon: "🔥",
    name: "Phoenix Protocol",
    rarity: "Legendary",
    color: "border-fuchsia-400 bg-fuchsia-500/15",
    desc: "เมื่อหัวใจหมด ฐานฟื้นคืนชีพ 1 ครั้งพร้อม 2 หัวใจ",
    apply: () => { state.phoenix++; }
  },
  {
    id: "midas",
    legendary: true,
    unique: true,
    icon: "🪙",
    name: "Midas Touch",
    rarity: "Legendary",
    color: "border-fuchsia-400 bg-fuchsia-500/15",
    desc: "ได้เหรียญ x2 ตลอดรอบนี้ (เอาไปซื้ออัปเกรดถาวร)",
    apply: () => { state.coinMult *= 2; }
  }
];

let selectedDifficulty = "medium";
let selectedTense = "mixed";
let selectedMode = "normal";
let animFrameId = null;
let lastTimestamp = 0;
let currentReloadQuestion = null;

// สถานะเกมหลัก
let state = {
  running: false,
  modalOpen: false,
  paused: false,
  mode: "normal",
  reloadQ: null,
  reloadGain: 5,
  wave: 1,
  score: 0,
  lives: 4,
  maxLives: 4,
  combo: 0,
  maxCombo: 0,
  turretLevel: 1,
  minTurretLevel: 1,
  shieldActive: false,
  shieldComboStep: 5,
  ammo: 8,
  maxAmmo: 8,
  reloadOvercharge: 0,
  slowFactor: 1,
  bonusBossDmg: 0,
  scoreMult: 1,
  perks: [],
  hintCharges: 2,
  laserCharges: 1,
  hintKey: "",
  hintEliminated: [],
  laserBeamTimer: 0,
  runPowerUps: 0,
  freezeCharges: 1,
  empCharges: 1,
  freezeTimer: 0,
  powerUps: [],
  bulletTimeTimer: 0,
  doubleMoneyTimer: 0,
  overdriveTimer: 0,
  doubleScoreTimer: 0,
  overchargeTimer: 0,
  totalShots: 0,
  correctShots: 0,
  defeatedCount: 0,
  aliensToSpawn: 0,
  spawnTimer: 0,
  waveTransitionTimer: 0,
  isBossWave: false,
  shakeTime: 0,
  shakeMagnitude: 0,
  turretAngle: -Math.PI / 2,
  pointerX: 0,
  pointerY: 0,
  pointerActive: false,
  muzzleFlash: 0,
  bannerText: "",
  bannerSubtext: "",
  bannerColor: "#22d3ee",
  bannerTimer: 0,
  enemies: [],      // เอเลี่ยนทั่วไปและบอส
  bullets: [],      // กระสุนที่ยิงออกไป
  particles: [],    // เอฟเฟกต์ระเบิด/ประกายไฟ
  floatingTexts: [],// คะแนนลอย
  stars: [],        // ดาวฉากหลัง
  lockedEnemyId: null,
  enemyShots: [],   // กระสุนของบอส
  zaps: [],         // เอฟเฟกต์สายฟ้า/วงระเบิดจาก Legendary
  runCoins: 0,
  mistakes: []      // เก็บข้อที่ตอบผิดหรือหลุดเพื่อทบทวน
};

// สถานะเมนูหลายขั้นตอน & ระบบเล่นหลายคน (Firebase Firestore Rooms)
let isMultiFlow = false;
let selectedMpType = "versus";
let mpActive = false;
let mpRng = null;
let mpRoomCode = null;
let mpRoomData = null;
let mpPlayers = [];
let mpSentAttack = 0;
let mpSyncAccum = 0;
let mpSeenAttacks = {};
let mpFinishedMatch = false;
let mpRoomUnsub = null;
let mpPlayersUnsub = null;
let mpSyncInFlight = false;
const mpLiveHud = document.getElementById("mpLiveHud");

let myPlayerId = "";
try {
  myPlayerId = sessionStorage.getItem("tense_defender_pid") || "";
  if (!myPlayerId) {
    myPlayerId = "p_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    sessionStorage.setItem("tense_defender_pid", myPlayerId);
  }
} catch {
  myPlayerId = "p_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function createSeededRng(seed) {
  let a = (seed >>> 0) || 123456;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function formatSurvivalTime(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const mins = Math.floor(s / 60);
  const rem = (s % 60).toFixed(1).padStart(4, "0");
  return `${String(mins).padStart(2, "0")}:${rem}`;
}

// สถานะทัชแพดลากเล็งเป้า (Trackpad) + Soft Aim Assist บนมือถือ
let trackPointerId = null;
let trackLastX = 0;
let trackLastY = 0;
let trackStartX = 0;
let trackStartY = 0;
let trackMoved = false;
let lastInputWasTouch = false;
const TRACKPAD_SENS = 1.45;
function resetTrackpad() {
  trackPointerId = null;
  trackMoved = false;
}

function isTouchDevice() {
  return (
    lastInputWasTouch ||
    Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0)
  );
}

function shouldShowTouchReloadControls() {
  return state.mode === "reload" && (isTouchDevice() || canvasW < 640);
}

function syncTouchReloadControls() {
  const showTouch = shouldShowTouchReloadControls();
  if (mobileAimHint) mobileAimHint.classList.toggle("hidden", !showTouch);
  if (mobileFireBtn) mobileFireBtn.classList.toggle("hidden", !showTouch);
}

// คำนวณเป้าหมายที่ Aim Assist ดูดเกาะเบาๆ (เฉพาะเมื่อใช้ทัชหรือจอมือถือ)
function getAimAssistTarget(x, y) {
  if (state.mode !== "reload" || (!lastInputWasTouch && canvasW >= 640)) return null;
  let best = null;
  let bestDist = Infinity;
  for (const e of state.enemies) {
    const d = Math.hypot(e.x - x, e.y - y);
    const snapR = e.radius + 42;
    if (d <= snapR && d < bestDist) {
      bestDist = d;
      best = { x: e.x, y: e.y, r: e.radius + 6, kind: "enemy" };
    }
  }
  for (const p of state.powerUps) {
    const d = Math.hypot(p.x - x, p.y - y);
    const snapR = p.radius + 32;
    if (d <= snapR && d < bestDist) {
      bestDist = d;
      best = { x: p.x, y: p.y, r: p.radius + 6, kind: "powerup" };
    }
  }
  return best;
}

let enemyIdCounter = 1;

// =========================================================================
// ฟังก์ชันช่วยเหลือ (UTILITIES)
// =========================================================================
function getHighScore() {
  try {
    return parseInt(localStorage.getItem(HIGH_SCORE_KEY) || "0", 10) || 0;
  } catch {
    return 0;
  }
}

function saveHighScore(val) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(val));
  } catch {}
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickQuestion(isBoss = false) {
  const rand = () => (mpActive && mpRng ? mpRng() : Math.random());
  const tenseKeys = Object.keys(TENSE_BANK);
  const chosenKey = selectedTense === "mixed"
    ? tenseKeys[Math.floor(rand() * tenseKeys.length)]
    : selectedTense;
  const bank = TENSE_BANK[chosenKey] || TENSE_BANK.past_simple;
  const pool = isBoss ? bank.boss : bank.regular;
  const q = pool[Math.floor(rand() * pool.length)];
  return {
    tenseShort: bank.short,
    sentence: q.sentence,
    answer: q.answer,
    choices: shuffleArray(q.choices),
    clue: q.clue,
    explain: q.explain
  };
}

function syncSoundButtons() {
  const muted = sfx.muted;
  document.querySelectorAll(".sound-icon").forEach(el => {
    el.textContent = muted ? "🔇" : "🔊";
  });
  document.querySelectorAll(".sound-label").forEach(el => {
    el.textContent = muted ? t("game.soundOff") : t("game.soundOn");
  });
}

function showHomeStep(stepName) {
  ["homeStepMain", "homeStepPlayers", "homeStepSetup", "homeStepLobby"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
  const map = {
    main: "homeStepMain",
    players: "homeStepPlayers",
    setup: "homeStepSetup",
    lobby: "homeStepLobby"
  };
  const target = document.getElementById(map[stepName] || "homeStepMain");
  if (target) target.classList.remove("hidden");

  if (stepName === "setup") {
    const badge = document.getElementById("setupPlayerBadge");
    const startBtn = document.getElementById("startGameBtn");
    if (isMultiFlow) {
      badge.textContent = t("game.badgeOnline");
      badge.className = "px-2.5 py-1 rounded-full text-xs font-black bg-indigo-500/20 border border-indigo-400/50 text-indigo-200";
      startBtn.textContent = t("game.btnLobby");
    } else {
      badge.textContent = t("game.badgeSolo");
      badge.className = "px-2.5 py-1 rounded-full text-xs font-black bg-cyan-500/20 border border-cyan-400/40 text-cyan-200";
      startBtn.textContent = t("game.btnStart");
    }
  } else if (stepName === "lobby") {
    updateMpSetupSummary();
    const nameEl = document.getElementById("mpNameInput");
    if (nameEl && !nameEl.value) nameEl.value = getSavedPlayerName();
  }
}

function showScreen(screenName, homeStep = "main") {
  homeScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  summaryScreen.classList.add("hidden");
  if (screenName === "home") {
    homeScreen.classList.remove("hidden");
    showHomeStep(homeStep);
    document.getElementById("homeHighScore").textContent = getHighScore().toLocaleString();
    document.getElementById("homeCoins").textContent = meta.coins;
  } else if (screenName === "game") {
    gameScreen.classList.remove("hidden");
  } else if (screenName === "summary") {
    summaryScreen.classList.remove("hidden");
  }
}

// =========================================================================
// การปรับขนาด CANVAS (HiDPI Support)
// =========================================================================
let canvasW = 800;
let canvasH = 500;

function resizeCanvas() {
  const rect = canvasWrapper.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasW = rect.width;
  canvasH = rect.height;
  canvas.width = Math.floor(canvasW * dpr);
  canvas.height = Math.floor(canvasH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (state.pointerActive) {
    const maxX = Math.max(18, canvasW - 18);
    const maxY = Math.max(24, canvasH - 70);
    state.pointerX = Math.max(18, Math.min(maxX, state.pointerX));
    state.pointerY = Math.max(24, Math.min(maxY, state.pointerY));
  }
  syncTouchReloadControls();

  if (state.stars.length === 0) {
    initStars();
  }
}

function initStars() {
  state.stars = [];
  for (let i = 0; i < 65; i++) {
    state.stars.push({
      x: Math.random() * canvasW,
      y: Math.random() * canvasH,
      r: Math.random() * 1.6 + 0.4,
      speed: Math.random() * 18 + 8,
      alpha: Math.random() * 0.6 + 0.25
    });
  }
}

window.addEventListener("resize", () => {
  if (!gameScreen.classList.contains("hidden")) {
    resizeCanvas();
  }
});

// =========================================================================
// ระบบอัปเดต HUD และปุ่มกระสุนคำตอบ
// =========================================================================
function updateHUD() {
  hudWave.textContent = state.isBossWave ? `${state.wave} (BOSS)` : `${state.wave}`;
  hudScore.textContent = state.score.toLocaleString();
  hudCombo.textContent = `x${state.combo}`;

  if (state.combo >= 5) {
    hudComboBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl border-emerald-400/70 bg-emerald-500/20 transition-colors whitespace-nowrap";
  } else if (state.combo >= 3) {
    hudComboBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl border-cyan-400/60 bg-cyan-500/20 transition-colors whitespace-nowrap";
  } else {
    hudComboBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl transition-colors whitespace-nowrap";
  }

  const heartsArr = [];
  for (let i = 0; i < state.maxLives; i++) {
    heartsArr.push(i < state.lives ? "❤️" : "🖤");
  }
  hudHearts.textContent = heartsArr.join("");

  const turretLabel = (state.overdriveTimer > 0 || state.overchargeTimer > 0)
    ? t("game.turretLvMax")
    : t("game.turretLv", { lv: state.turretLevel });
  const shieldLabel = state.shieldActive ? t("game.shieldReady") : t("game.shieldOff");
  const shieldClass = state.shieldActive ? "text-cyan-300" : "text-slate-400";

  hudTurret.textContent = turretLabel;
  hudShield.textContent = shieldLabel;
  hudShield.className = shieldClass;

  hudTurretMobile.textContent = turretLabel;
  hudShieldMobile.textContent = shieldLabel;
  hudShieldMobile.className = shieldClass;

  hintCountEl.textContent = state.hintCharges || 0;
  laserCountEl.textContent = state.laserCharges || 0;
  freezeCountEl.textContent = state.freezeCharges;
  empCountEl.textContent = state.empCharges;
  const blocked = state.modalOpen || state.paused;
  const hasQuestion = state.mode === "reload" ? !!state.reloadQ : !!getLockedEnemy();
  skillHintBtn.disabled = (state.hintCharges || 0) <= 0 || !hasQuestion || (state.hintEliminated && state.hintEliminated.length >= 2) || blocked;
  skillLaserBtn.disabled = (state.laserCharges || 0) <= 0 || state.enemies.length === 0 || blocked;
  skillFreezeBtn.disabled = state.freezeCharges <= 0 || state.freezeTimer > 0 || blocked;
  skillEmpBtn.disabled = state.empCharges <= 0 || state.enemies.length === 0 || blocked;
  skillHintBtn.classList.toggle("opacity-40", skillHintBtn.disabled);
  skillLaserBtn.classList.toggle("opacity-40", skillLaserBtn.disabled);
  skillFreezeBtn.classList.toggle("opacity-40", skillFreezeBtn.disabled);
  skillEmpBtn.classList.toggle("opacity-40", skillEmpBtn.disabled);

  const isOverdrive = state.overdriveTimer > 0;
  hudAmmo.textContent = isOverdrive ? "∞" : `${state.ammo}/${state.maxAmmo}`;
  if (isOverdrive) {
    hudAmmoBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl bg-amber-500/25 border-amber-300/80 flex items-center gap-1 whitespace-nowrap";
    reloadBtn.classList.remove("ring-2", "ring-amber-300", "animate-pulse");
  } else if (state.ammo <= 0) {
    hudAmmoBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl bg-rose-500/25 border-rose-400/80 flex items-center gap-1 animate-pulse whitespace-nowrap";
    reloadBtn.classList.add("ring-2", "ring-amber-300", "animate-pulse");
  } else if (state.ammo <= 2) {
    hudAmmoBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl bg-amber-500/20 border-amber-400/70 flex items-center gap-1 whitespace-nowrap";
    reloadBtn.classList.remove("ring-2", "ring-amber-300", "animate-pulse");
  } else {
    hudAmmoBox.className = "hud-chip px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl border-amber-500/40 flex items-center gap-1 whitespace-nowrap";
    reloadBtn.classList.remove("ring-2", "ring-amber-300", "animate-pulse");
  }

  hudAmmoBox.classList.toggle("hidden", state.mode !== "reload");
  syncTouchReloadControls();
  hudCoins.textContent = meta.coins;

  hudPerksBar.innerHTML = state.perks.map(p =>
    `<span class="px-1.5 py-0.5 rounded-md bg-slate-900/85 border border-cyan-500/35 text-[11px]" title="${p.name}: ${p.desc}">${p.icon}</span>`
  ).join("");
  updateBuffBar();
}

function updateBuffBar() {
  if (!hudBuffsBar) return;
  const fmt = t => Math.max(0.1, t).toFixed(1);
  const items = [];
  if (state.freezeTimer > 0.05) {
    items.push(`<span class="px-2 py-0.5 rounded-full bg-sky-500/25 border border-sky-400/60 text-sky-200 text-[10px] font-black">❄️ ${fmt(state.freezeTimer)}s</span>`);
  }
  if (state.bulletTimeTimer > 0.05) {
    items.push(`<span class="px-2 py-0.5 rounded-full bg-indigo-500/25 border border-indigo-400/60 text-indigo-200 text-[10px] font-black">⏳ ${fmt(state.bulletTimeTimer)}s</span>`);
  }
  if (state.overdriveTimer > 0.05) {
    items.push(`<span class="px-2 py-0.5 rounded-full bg-orange-500/30 border border-orange-300/70 text-orange-200 text-[10px] font-black">♾️ OVERDRIVE ${fmt(state.overdriveTimer)}s</span>`);
  }
  if (state.doubleMoneyTimer > 0.05) {
    items.push(`<span class="px-2 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/60 text-amber-200 text-[10px] font-black">🪙x2 ${fmt(state.doubleMoneyTimer)}s</span>`);
  }
  if (state.doubleScoreTimer > 0.05) {
    items.push(`<span class="px-2 py-0.5 rounded-full bg-yellow-500/25 border border-yellow-300/60 text-yellow-200 text-[10px] font-black">⭐x2 ${fmt(state.doubleScoreTimer)}s</span>`);
  }
  if (state.overchargeTimer > 0.05) {
    items.push(`<span class="px-2 py-0.5 rounded-full bg-cyan-500/25 border border-cyan-300/60 text-cyan-200 text-[10px] font-black">🔱 ${fmt(state.overchargeTimer)}s</span>`);
  }
  hudBuffsBar.innerHTML = items.join("");
}

function getEffectiveTurretLevel() {
  if (state.overdriveTimer > 0 || state.overchargeTimer > 0) return 3;
  return state.turretLevel;
}

function getLockedEnemy() {
  if (state.enemies.length === 0) {
    state.lockedEnemyId = null;
    return null;
  }
  let found = state.enemies.find(e => e.id === state.lockedEnemyId);
  if (!found) {
    // ล็อกเป้าหมายที่อยู่ใกล้ฐานที่สุด (y มากที่สุด) อัตโนมัติ
    found = state.enemies.reduce((prev, curr) => (curr.y > prev.y ? curr : prev), state.enemies[0]);
    state.lockedEnemyId = found.id;
  }
  return found;
}

function updateTargetUI() {
  if (state.mode === "reload") {
    renderReloadUI();
    updateHUD();
    return;
  }
  const target = getLockedEnemy();
  if (!target) {
    targetBadge.textContent = state.waveTransitionTimer > 0 ? "WAVE CLEAR" : "SCANNING";
    targetBadge.className = "shrink-0 px-2 py-0.5 rounded-md text-[11px] font-black uppercase bg-slate-700 text-slate-300";
    targetTenseTag.classList.add("hidden");
    const scanMsg = state.waveTransitionTimer > 0
      ? t("game.waveNext", { wave: state.wave + 1 })
      : t("game.scanning");
    targetSentence.textContent = scanMsg;
    answerButtons.forEach(btn => {
      btn.disabled = true;
      btn.classList.add("opacity-50");
      btn.querySelector(".ans-text").textContent = "---";
    });
    updateHUD();
    return;
  }

  if (target.isBoss) {
    targetBadge.textContent = `BOSS HP ${target.hp}/${target.maxHp}`;
    targetBadge.className = "shrink-0 px-2 py-0.5 rounded-md text-[11px] font-black uppercase bg-rose-500/25 text-rose-300 border border-rose-400/50";
  } else {
    targetBadge.textContent = "LOCKED";
    targetBadge.className = "shrink-0 px-2 py-0.5 rounded-md text-[11px] font-black uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-400/40";
  }

  targetTenseTag.textContent = target.question.tenseShort || "TENSE";
  targetTenseTag.classList.remove("hidden");

  // แสดงประโยคและเน้นช่องว่าง + คำบอกเวลา
  const q = target.question;
  let html = q.sentence.replace("_____", `<span class="text-amber-300 font-black underline decoration-amber-400/70">_____</span>`);
  if (q.clue && html.includes(q.clue)) {
    html = html.replace(q.clue, `<span class="text-cyan-300 font-bold">${q.clue}</span>`);
  }
  targetSentence.innerHTML = html;

  const qKey = `${target.id}:${q.sentence}`;
  if (state.hintKey !== qKey) {
    state.hintKey = qKey;
    state.hintEliminated = [];
  }
  answerButtons.forEach((btn, idx) => {
    const elim = state.hintEliminated.includes(idx);
    btn.disabled = elim;
    btn.classList.remove("opacity-50");
    btn.classList.toggle("opacity-25", elim);
    btn.classList.toggle("line-through", elim);
    btn.querySelector(".ans-text").textContent = q.choices[idx] || "---";
  });
  updateHUD();
}

// =========================================================================
// เอฟเฟกต์ GAME FEEL (อนุภาค, คะแนนลอย, จอสั่น)
// =========================================================================
function addParticles(x, y, color, count = 18, speedScale = 1) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (Math.random() * 140 + 40) * speedScale;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 1.4 + 1.2,
      size: Math.random() * 3.5 + 1.8,
      color
    });
  }
  if (state.particles.length > 220) {
    state.particles.splice(0, state.particles.length - 220);
  }
}

function addFloatingText(x, y, text, color = "#fbbf24", size = 16) {
  state.floatingTexts.push({
    x,
    y,
    vy: -52,
    text,
    color,
    size,
    life: 1
  });
  if (state.floatingTexts.length > 30) {
    state.floatingTexts.splice(0, state.floatingTexts.length - 30);
  }
}

function triggerShake(magnitude = 8, duration = 0.25) {
  state.shakeMagnitude = Math.max(state.shakeMagnitude, magnitude);
  state.shakeTime = Math.max(state.shakeTime, duration);
}

function showBanner(title, subtext = "", color = "#22d3ee", duration = 2.1) {
  state.bannerText = title;
  state.bannerSubtext = subtext;
  state.bannerColor = color;
  state.bannerTimer = duration;
}

// =========================================================================
// การสร้างเวฟ, เอเลี่ยน และ BOSS WAVE
// =========================================================================
function startWave(waveNum) {
  state.wave = waveNum;
  if (waveNum >= 5) unlockAchievement("wave_5");
  state.isBossWave = waveNum % 5 === 0;
  state.enemies = [];
  state.enemyShots = [];
  state.lockedEnemyId = null;

  if (state.isBossWave) {
    state.aliensToSpawn = 0;
    spawnBoss(waveNum);
    sfx.bossWarning();
    showBanner(`⚠️ BOSS WAVE ${waveNum} ⚠️`, state.mode === "reload" ? t("game.bossBannerSubReload") : t("game.bossBannerSubNormal"), "#f43f5e", 2.8);
  } else {
    state.aliensToSpawn = 4 + Math.min(8, Math.floor(waveNum * 1.2));
    state.spawnTimer = 0.4;
    showBanner(`WAVE ${waveNum}`, t("game.waveBannerSub"), "#22d3ee", 1.7);
  }
  updateHUD();
  updateTargetUI();
}

// ชนิดศัตรู: ปกติ / เกราะ (2 นัด) / ซิกแซก (เร็ว) / แตกตัว (ตายแล้วแยกเป็น 2) / ลูกน้องจิ๋ว
const ENEMY_TYPES = {
  normal:   { radius: 22, hp: 1, speedMul: 1,    pts: 100, colors: ["#38bdf8", "#a855f7", "#34d399", "#f472b6"] },
  armored:  { radius: 24, hp: 2, speedMul: 0.75, pts: 180, colors: ["#94a3b8"] },
  zigzag:   { radius: 18, hp: 1, speedMul: 1.45, pts: 150, colors: ["#facc15"] },
  splitter: { radius: 24, hp: 1, speedMul: 0.9,  pts: 150, colors: ["#fb923c"] },
  mini:     { radius: 13, hp: 1, speedMul: 1.3,  pts: 60,  colors: ["#fdba74"] }
};

function spawnAlien() {
  const w = state.wave;
  const r = Math.random();
  let type = "normal";
  if (w >= 4 && r < 0.15) type = "splitter";
  else if (w >= 3 && r < 0.35) type = "armored";
  else if (w >= 2 && r < 0.55) type = "zigzag";
  const padX = Math.min(130, canvasW * 0.2);
  const x = padX + Math.random() * Math.max(40, canvasW - padX * 2);
  spawnEnemy(type, x, -45);
}

function spawnEnemy(type, x, y) {
  const cfg = DIFFICULTY_CONFIG[selectedDifficulty];
  const t = ENEMY_TYPES[type] || ENEMY_TYPES.normal;
  const baseSpeed = (cfg.baseSpeed + (state.wave - 1) * cfg.speedPerWave + Math.random() * 10) * state.slowFactor;
  const e = {
    id: enemyIdCounter++,
    isBoss: false,
    type,
    x,
    y,
    baseX: x,
    zigPhase: Math.random() * Math.PI * 2,
    vx: (Math.random() - 0.5) * 18,
    speed: baseSpeed * t.speedMul,
    radius: t.radius,
    color: t.colors[Math.floor(Math.random() * t.colors.length)],
    hp: t.hp,
    maxHp: t.hp,
    pts: t.pts,
    bobPhase: Math.random() * Math.PI * 2,
    hitFlash: 0,
    question: pickQuestion(false)
  };
  state.enemies.push(e);
  updateTargetUI();
  return e;
}

function nearestEnemy(x, y, exclude, maxDist = 340) {
  let best = null;
  let bestD = maxDist;
  for (const o of state.enemies) {
    if (o === exclude) continue;
    const d = Math.hypot(o.x - x, o.y - y);
    if (d < bestD) { bestD = d; best = o; }
  }
  return best;
}

// ท่าโจมตีของบอส: ปล่อยลูกน้อง / ยิงกระสุนใส่ฐาน / เปิดโล่
function bossAttack(boss) {
  const minions = state.enemies.filter(x => !x.isBoss).length;
  const options = ["shoot", "shield"];
  if (minions < 4) options.push("summon", "summon");
  const pick = options[Math.floor(Math.random() * options.length)];

  if (pick === "summon") {
    spawnEnemy("mini", boss.x - 45, boss.y + 30);
    spawnEnemy("mini", boss.x + 45, boss.y + 30);
    sfx.playTone(300, 520, 0.2, "square", 0.12);
    addFloatingText(boss.x, boss.y - 62, t("game.bossSpawnMinion"), "#fdba74", 16);
  } else if (pick === "shoot") {
    const n = state.wave >= 10 ? 3 : 2;
    const speed = state.mode === "reload" ? 140 : 90;
    for (let k = 0; k < n; k++) {
      const tx = canvasW / 2 + (k - (n - 1) / 2) * 70;
      const ang = Math.atan2(canvasH - 60 - boss.y, tx - boss.x);
      state.enemyShots.push({ x: boss.x, y: boss.y + 20, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, r: 8 });
    }
    sfx.playTone(520, 140, 0.3, "sawtooth", 0.13);
    addFloatingText(boss.x, boss.y - 62, state.mode === "reload" ? t("game.bossShotReload") : t("game.bossShotNormal"), "#fb923c", 15);
  } else {
    boss.shieldTimer = 2.6;
    sfx.shieldBlock();
    addFloatingText(boss.x, boss.y - 62, t("game.bossShield"), "#67e8f9", 15);
  }
}

function spawnBoss(waveNum) {
  const cfg = DIFFICULTY_CONFIG[selectedDifficulty];
  const bossHp = state.mode === "reload"
    ? 8 + waveNum                                 // โหมด Reload: บอสเลือดเยอะ ต้องยิงหลายนัด
    : 3 + Math.min(4, Math.floor(waveNum / 5));   // โหมดปกติ: Wave 5 = 4 HP, Wave 10 = 5 HP...
  state.enemies.push({
    id: enemyIdCounter++,
    isBoss: true,
    x: canvasW / 2,
    y: 85,
    targetY: Math.min(115, canvasH * 0.22),
    vx: 42,
    speed: 0,
    radius: 44,
    color: "#f43f5e",
    hp: bossHp,
    maxHp: bossHp,
    bobPhase: 0,
    hitFlash: 0,
    chargeTimer: cfg.bossTimeLimit,
    chargeMax: cfg.bossTimeLimit,
    attackTimer: 3.5,
    shieldTimer: 0,
    question: pickQuestion(true)
  });
  updateTargetUI();
}

// =========================================================================
// การยิงกระสุนคำตอบ (SHOOTING & COLLISION)
// =========================================================================
function fireAnswer(choiceIndex) {
  if (!state.running || state.modalOpen || state.paused) return;
  const target = getLockedEnemy();
  if (!target) return;

  const chosenWord = target.question.choices[choiceIndex];
  if (!chosenWord) return;

  const turretX = canvasW / 2;
  const turretY = canvasH - 36;
  const angle = Math.atan2(target.y - turretY, target.x - turretX);
  state.turretAngle = angle;
  state.muzzleFlash = 0.14;

  const effLevel = getEffectiveTurretLevel();
  sfx.shoot(effLevel);

  // สร้างกระสุนตามระดับป้อมปืน (Lv.1 = 1 นัด, Lv.2 = 2 นัดคู่, Lv.3 = 3 นัด)
  const isCorrect = chosenWord === target.question.answer;
  const bulletColor = state.overdriveTimer > 0 ? "#fb923c" : (isCorrect ? "#22d3ee" : "#fb7185");
  const offsets = effLevel === 1 ? [0] : effLevel === 2 ? [-8, 8] : [-12, 0, 12];

  offsets.forEach((off, idx) => {
    const perpX = -Math.sin(angle) * off;
    const perpY = Math.cos(angle) * off;
    state.bullets.push({
      x: turretX + Math.cos(angle) * 28 + perpX,
      y: turretY + Math.sin(angle) * 28 + perpY,
      targetId: target.id,
      speed: 780,
      answerWord: chosenWord,
      isPrimary: idx === 0, // นัดหลักเป็นตัวตัดสินผลเพื่อไม่ให้นับซ้ำ
      color: bulletColor,
      radius: effLevel === 3 ? 6 : 5
    });
  });
}

function recordMistake(question) {
  const exists = state.mistakes.some(m => m.sentence === question.sentence);
  if (!exists) {
    state.mistakes.push({
      sentence: question.sentence,
      answer: question.answer,
      explain: question.explain
    });
  }
}

function handleBulletImpact(bullet, enemy) {
  if (!bullet.isPrimary) {
    addParticles(bullet.x, bullet.y, bullet.color, 5, 0.5);
    return;
  }

  // บอสเปิดโล่อยู่: กระสุนถูกสะท้อน ต้องรอจังหวะ
  if (enemy.isBoss && enemy.shieldTimer > 0) {
    sfx.shieldBlock();
    addParticles(bullet.x, bullet.y, "#67e8f9", 10, 0.7);
    addFloatingText(enemy.x, enemy.y - 50, t("game.bossBlocked"), "#67e8f9", 15);
    return;
  }

  state.totalShots++;
  const isCorrect = bullet.answerWord === enemy.question.answer;

  if (isCorrect) {
    state.correctShots++;
    state.combo++;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    if (state.combo >= 10) unlockAchievement("combo_10");

    // ตรวจสอบอัปเกรดป้อมปืน & โล่
    const prevLevel = state.turretLevel;
    if (state.combo >= 6) state.turretLevel = 3;
    else if (state.combo >= 3) state.turretLevel = 2;

    if (state.turretLevel > prevLevel) {
      sfx.upgrade();
      addFloatingText(canvasW / 2, canvasH - 72, `⚡ TURRET LV.${state.turretLevel}!`, "#38bdf8", 18);
    }

    if (state.combo > 0 && state.combo % state.shieldComboStep === 0) {
      if (!state.shieldActive) {
        state.shieldActive = true;
        sfx.upgrade();
        addFloatingText(canvasW / 2, canvasH - 96, "🛡️ SHIELD ACTIVATED!", "#22d3ee", 17);
      } else {
        state.score += 150;
        addFloatingText(canvasW / 2, canvasH - 96, "🛡️ SHIELD BONUS +150", "#22d3ee", 15);
      }
      if (mpActive && mpRoomData && mpRoomData.mpType === "versus") {
        mpSendVersusAttack();
      }
    }

    const scoreBuff = state.doubleScoreTimer > 0 ? 2 : 1;
    const comboMultiplier = (1 + Math.min(2.5, Math.floor(state.combo / 2) * 0.25)) * state.scoreMult * scoreBuff;
    addCoins(1);

    // คำตอบถูกสร้างคลื่นพลังทำลายกระสุนของบอสทั้งหมด
    if (state.enemyShots.length) {
      state.enemyShots.forEach(s => addParticles(s.x, s.y, "#f97316", 10, 0.7));
      state.enemyShots = [];
    }

    const baseDmg = enemy.isBoss ? 1 + state.bonusBossDmg : 1;
    const dmg = state.overdriveTimer > 0 ? baseDmg * 2 : baseDmg;
    const pts = Math.round((enemy.isBoss ? 250 : 40) * comboMultiplier);
    state.score += pts;
    enemy.hp -= dmg;
    enemy.hitFlash = 0.2;
    triggerShake(enemy.isBoss ? 5 : 2, 0.12);

    if (enemy.hp > 0) {
      // ยังไม่ตาย (บอส หรือ เอเลี่ยนเกราะ) -> เปลี่ยนคำถามใหม่
      sfx.hitCorrect();
      addParticles(enemy.x, enemy.y, enemy.isBoss ? "#fbbf24" : "#e2e8f0", 18, 1.1);
      addFloatingText(enemy.x, enemy.y - 20, enemy.isBoss ? `CRITICAL -${dmg} HP! +${pts}` : t("game.armorBreak", { pts }), "#fbbf24", 16);
      enemy.question = pickQuestion(enemy.isBoss);
      if (enemy.isBoss) enemy.chargeTimer = enemy.chargeMax;
    } else {
      if (state.combo >= 3) {
        addFloatingText(enemy.x, enemy.y - 34, `COMBO x${state.combo}`, "#fbbf24", 13);
      }
      killEnemy(enemy, 0, comboMultiplier);
    }
  } else {
    // ยิงกระสุนคำตอบผิด!
    sfx.hitWrong();
    state.combo = 0;
    if (state.overchargeTimer <= 0 && state.overdriveTimer <= 0) {
      state.turretLevel = state.minTurretLevel;
    }
    enemy.hitFlash = 0.22;
    triggerShake(7, 0.2);
    addParticles(bullet.x, bullet.y, "#f43f5e", 12, 0.8);
    addFloatingText(enemy.x, enemy.y - 16, t("game.missWrong"), "#fb7185", 15);
    recordMistake(enemy.question);
  }

  updateHUD();
  updateTargetUI();
}

function damageBase(enemy, reasonText) {
  state.combo = 0;
  if (state.overchargeTimer <= 0 && state.overdriveTimer <= 0) {
    state.turretLevel = state.minTurretLevel;
  }
  if (enemy && enemy.question) {
    recordMistake(enemy.question);
  }

  if (state.shieldActive) {
    state.shieldActive = false;
    sfx.shieldBlock();
    triggerShake(7, 0.22);
    addParticles(canvasW / 2, canvasH - 58, "#22d3ee", 30, 1.4);
    addFloatingText(canvasW / 2, canvasH - 85, t("game.shieldBlocked"), "#22d3ee", 18);
    if (mpActive && mpRoomData && mpRoomData.mpType === "coop") {
      mpSetCoopShield(false);
    }
  } else {
    state.lives = Math.max(0, state.lives - 1);
    sfx.damage();
    triggerShake(13, 0.35);
    addParticles(canvasW / 2, canvasH - 40, "#f43f5e", 28, 1.3);
    addFloatingText(canvasW / 2, canvasH - 85, reasonText || t("game.baseHit"), "#f43f5e", 18);
    if (mpActive && mpRoomData && mpRoomData.mpType === "coop") {
      mpAdjustCoopHp(-1);
    }
  }

  updateHUD();
  if (mpActive) mpSyncMyPlayer(true);
  if (state.lives <= 0) {
    // Legendary: Phoenix Protocol ฟื้นคืนชีพ
    if (state.phoenix > 0) {
      state.phoenix--;
      const reviveHp = Math.min(2, state.maxLives);
      state.lives = reviveHp;
      sfx.bossDefeat();
      triggerShake(14, 0.4);
      addParticles(canvasW / 2, canvasH - 60, "#f97316", 60, 2);
      showBanner("🔥 PHOENIX PROTOCOL", t("game.phoenixSub"), "#f97316", 2.2);
      state.enemyShots = [];
      if (mpActive && mpRoomData && mpRoomData.mpType === "coop") {
        mpAdjustCoopHp(reviveHp);
      }
      updateHUD();
      return;
    }
    endGame(false);
  }
}

// =========================================================================
// GAME LOOP (UPDATE & RENDER)
// =========================================================================
function updateGame(dt) {
  // นับเวลาเอาชีวิตรอด (Survival Timer)
  if (mpActive && state.running) {
    state.survivalSec = (state.survivalSec || 0) + dt;
    mpSyncAccum += dt;
    if (mpSyncAccum >= 1.2) {
      mpSyncAccum = 0;
      mpSyncMyPlayer(false);
    }
    mpRenderLiveHud();
  }
  // หยุดเวลาเกมชั่วคราวระหว่างเปิดหน้าต่าง Reload, เลือก Roguelike Perk หรือพักเกม
  if (state.modalOpen || state.paused) return;

  // ดาวฉากหลัง
  for (const s of state.stars) {
    s.y += s.speed * dt;
    if (s.y > canvasH) {
      s.y = -4;
      s.x = Math.random() * canvasW;
    }
  }

  if (state.shakeTime > 0) {
    state.shakeTime = Math.max(0, state.shakeTime - dt);
  }
  if (state.muzzleFlash > 0) {
    state.muzzleFlash = Math.max(0, state.muzzleFlash - dt);
  }
  if (state.bannerTimer > 0) {
    state.bannerTimer = Math.max(0, state.bannerTimer - dt);
  }
  let buffChanged = false;
  if (state.laserBeamTimer > 0) {
    state.laserBeamTimer = Math.max(0, state.laserBeamTimer - dt);
  }
  if (state.freezeTimer > 0) {
    state.freezeTimer = Math.max(0, state.freezeTimer - dt);
    buffChanged = true;
    if (state.freezeTimer === 0) updateHUD();
  }
  if (state.bulletTimeTimer > 0) {
    state.bulletTimeTimer = Math.max(0, state.bulletTimeTimer - dt);
    buffChanged = true;
  }
  if (state.doubleMoneyTimer > 0) {
    state.doubleMoneyTimer = Math.max(0, state.doubleMoneyTimer - dt);
    buffChanged = true;
  }
  if (state.overdriveTimer > 0) {
    state.overdriveTimer = Math.max(0, state.overdriveTimer - dt);
    buffChanged = true;
    if (state.overdriveTimer === 0) updateHUD();
  }
  if (state.doubleScoreTimer > 0) {
    state.doubleScoreTimer = Math.max(0, state.doubleScoreTimer - dt);
    buffChanged = true;
  }
  if (state.overchargeTimer > 0) {
    state.overchargeTimer = Math.max(0, state.overchargeTimer - dt);
    buffChanged = true;
    if (state.overchargeTimer === 0) updateHUD();
  }
  if (buffChanged) updateBuffBar();

  // โหมด Reload: ลดความเร็วพื้นฐานลงนิดหน่อย + ชะลอเวลาอัตโนมัติตอนกระสุนหมดให้อ่านโจทย์ทัน
  const isReloadEmpty = state.mode === "reload" && state.ammo <= 0 && state.overdriveTimer <= 0;
  const reloadModeScale = state.mode === "reload" ? 0.78 : 1;
  const emptyMagSlow = isReloadEmpty ? 0.28 : 1;
  const spawnScale = isReloadEmpty ? 0.25 : 1;

  // ระหว่างเปลี่ยนเวฟ
  if (state.waveTransitionTimer > 0) {
    state.waveTransitionTimer -= dt;
    if (state.waveTransitionTimer <= 0) {
      startWave(state.wave + 1);
    }
  } else if (!state.isBossWave && state.aliensToSpawn > 0) {
    // สปอว์นเอเลี่ยน (ชะลอการเกิดใหม่ตอนกระสุนหมดในโหมด Reload)
    const cfg = DIFFICULTY_CONFIG[selectedDifficulty];
    state.spawnTimer -= dt * spawnScale;
    if (state.spawnTimer <= 0 && state.enemies.length < cfg.maxOnScreen) {
      spawnAlien();
      state.aliensToSpawn--;
      state.spawnTimer = Math.max(1.2, cfg.spawnInterval - state.wave * 0.08);
    }
  }

  // อัปเดตเอเลี่ยนและบอส
  const baseLineY = canvasH - 64;
  const moveScale = state.freezeTimer > 0
    ? 0.08
    : (state.bulletTimeTimer > 0 ? Math.min(0.4, emptyMagSlow) : emptyMagSlow) * reloadModeScale;
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    e.bobPhase += dt * 3.2 * moveScale;
    if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

    if (e.isBoss) {
      if (e.y < e.targetY) {
        e.y += 50 * dt * moveScale;
      } else {
        e.x += e.vx * dt * moveScale;
        const margin = 80;
        if (e.x < margin) { e.x = margin; e.vx = Math.abs(e.vx); }
        if (e.x > canvasW - margin) { e.x = canvasW - margin; e.vx = -Math.abs(e.vx); }

        // นับถอยหลังบอสยิงเลเซอร์ใส่ฐาน
        e.chargeTimer -= dt * moveScale;
        if (e.chargeTimer <= 0) {
          e.chargeTimer = e.chargeMax;
          e.question = pickQuestion(true);
          damageBase(e, t("game.bossLaserHit"));
          updateTargetUI();
          if (!state.running) return;
        }

        // ท่าโจมตีพิเศษของบอส
        if (e.shieldTimer > 0) e.shieldTimer = Math.max(0, e.shieldTimer - dt);
        e.attackTimer -= dt * moveScale;
        if (e.attackTimer <= 0) {
          bossAttack(e);
          e.attackTimer = (selectedDifficulty === "hard" ? 3.5 : selectedDifficulty === "easy" ? 6.5 : 5) + Math.random() * 1.5;
        }
      }
    } else {
      e.y += e.speed * dt * moveScale;
      if (e.type === "zigzag") {
        // ตัวเร็วซิกแซก
        e.zigPhase += dt * 3.2 * moveScale;
        e.x = e.baseX + Math.sin(e.zigPhase) * 70;
      } else {
        e.x += e.vx * dt * moveScale;
      }
      const pad = 75;
      if (e.x < pad) { e.x = pad; e.vx = Math.abs(e.vx); }
      if (e.x > canvasW - pad) { e.x = canvasW - pad; e.vx = -Math.abs(e.vx); }

      // ชนแนวฐานทัพ
      if (e.y >= baseLineY) {
        addParticles(e.x, baseLineY, e.color, 20, 1.1);
        state.enemies.splice(i, 1);
        damageBase(e, t("game.alienHitBase"));
        if (!state.running) return;
        if (state.enemies.length === 0 && state.aliensToSpawn <= 0) {
          openPerkModal();
        }
        updateTargetUI();
      }
    }
  }

  // อัปเดตกระสุนของบอส
  for (let i = state.enemyShots.length - 1; i >= 0; i--) {
    const s = state.enemyShots[i];
    s.x += s.vx * dt * moveScale;
    s.y += s.vy * dt * moveScale;
    let destroyed = false;
    for (let j = state.bullets.length - 1; j >= 0; j--) {
      const b = state.bullets[j];
      if (b.free && Math.hypot(b.x - s.x, b.y - s.y) < s.r + b.radius + 2) {
        state.bullets.splice(j, 1);
        destroyed = true;
        break;
      }
    }
    if (destroyed) {
      addParticles(s.x, s.y, "#f97316", 12, 0.8);
      addFloatingText(s.x, s.y, "+20", "#fdba74", 12);
      state.score += 20;
      state.enemyShots.splice(i, 1);
      continue;
    }
    if (s.y >= baseLineY) {
      state.enemyShots.splice(i, 1);
      addParticles(s.x, baseLineY, "#f97316", 18, 1.1);
      damageBase(null, t("game.bossShotHitBase"));
      if (!state.running) return;
    }
  }

  // อัปเดตเอฟเฟกต์สายฟ้า/วงระเบิด
  for (let i = state.zaps.length - 1; i >= 0; i--) {
    state.zaps[i].life -= dt;
    if (state.zaps[i].life <= 0) state.zaps.splice(i, 1);
  }

  // อัปเดตมุมป้อมปืนตามเป้าหมายหรือเมาส์ (รองรับ Aim Assist บนมือถือ)
  const locked = getLockedEnemy();
  const turretX = canvasW / 2;
  const turretY = canvasH - 36;
  if (state.pointerActive) {
    const assist = getAimAssistTarget(state.pointerX, state.pointerY);
    const ax = assist ? assist.x : state.pointerX;
    const ay = assist ? assist.y : state.pointerY;
    state.turretAngle = Math.atan2(ay - turretY, ax - turretX);
  } else if (locked && state.mode === "normal") {
    const targetAngle = Math.atan2(locked.y - turretY, locked.x - turretX);
    state.turretAngle += (targetAngle - state.turretAngle) * Math.min(1, dt * 12);
  }

  // อัปเดตกระสุน
  for (let i = state.bullets.length - 1; i >= 0; i--) {
    const b = state.bullets[i];

    // กระสุนอิสระ (โหมด Reload): บินตรง ไม่มีระบบล็อกเป้า/ไล่ตามเป้า
    if (b.free) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      // Legendary: Ricochet Arc เด้งขอบจอซ้าย/ขวา
      const wallMargin = b.radius || 5;
      if (state.ricochet > (b.bounces || 0)) {
        if (b.x <= wallMargin && b.vx < 0) {
          b.x = wallMargin;
          b.vx = -b.vx;
          b.bounces = (b.bounces || 0) + 1;
          b.color = "#e879f9";
          addParticles(b.x, b.y, "#e879f9", 6, 0.55);
        } else if (b.x >= canvasW - wallMargin && b.vx > 0) {
          b.x = canvasW - wallMargin;
          b.vx = -b.vx;
          b.bounces = (b.bounces || 0) + 1;
          b.color = "#e879f9";
          addParticles(b.x, b.y, "#e879f9", 6, 0.55);
        }
      }
      if (b.x < -20 || b.x > canvasW + 20 || b.y < -20 || b.y > canvasH + 20) {
        state.bullets.splice(i, 1);
        continue;
      }
      // ยิงโดนแคปซูล Power-Up เพื่อใช้งานทันที
      const puIdx = state.powerUps.findIndex(p => Math.hypot(p.x - b.x, p.y - b.y) < p.radius + b.radius + 6);
      if (puIdx !== -1) {
        const pu = state.powerUps.splice(puIdx, 1)[0];
        state.bullets.splice(i, 1);
        activatePowerUp(pu.type, pu.x, pu.y);
        continue;
      }
      const hit = state.enemies.find(e => Math.hypot(e.x - b.x, e.y - b.y) < e.radius + b.radius);
      if (hit) {
        state.bullets.splice(i, 1);
        handleFreeHit(hit, b);
        if (state.modalOpen) return;
      }
      continue;
    }

    const target = state.enemies.find(e => e.id === b.targetId);
    if (!target) {
      state.bullets.splice(i, 1);
      continue;
    }
    const dx = target.x - b.x;
    const dy = target.y - b.y;
    const dist = Math.hypot(dx, dy);
    if (dist < target.radius + 10) {
      state.bullets.splice(i, 1);
      handleBulletImpact(b, target);
      if (state.modalOpen) return;
      continue;
    }
    b.x += (dx / dist) * b.speed * dt;
    b.y += (dy / dist) * b.speed * dt;
  }

  // อัปเดตแคปซูล Power-Up (หล่นช้าๆ ถึงฐานแล้วดูดเก็บอัตโนมัติ)
  for (let i = state.powerUps.length - 1; i >= 0; i--) {
    const p = state.powerUps[i];
    p.phase += dt * 4.5;
    p.y += p.vy * dt;
    p.x = Math.max(26, Math.min(canvasW - 26, p.baseX + Math.sin(p.phase * 0.7) * 14));
    if (p.y >= baseLineY) {
      state.powerUps.splice(i, 1);
      activatePowerUp(p.type, p.x, baseLineY - 12);
    }
  }

  // อัปเดตอนุภาค
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.96;
    p.vy *= 0.96;
    p.life -= p.decay * dt;
    if (p.life <= 0) state.particles.splice(i, 1);
  }

  // อัปเดตข้อความลอย
  for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
    const ft = state.floatingTexts[i];
    ft.y += ft.vy * dt;
    ft.life -= 0.95 * dt;
    if (ft.life <= 0) state.floatingTexts.splice(i, 1);
  }

  // ป้องกัน Soft-Lock หากจบเวฟขณะมี modal อื่นเปิดอยู่แล้วไม่ได้เรียก openPerkModal()
  if (state.running && !state.paused && !state.modalOpen && !state.isBossWave && state.enemies.length === 0 && state.aliensToSpawn <= 0 && state.waveTransitionTimer <= 0) {
    openPerkModal();
  }
}

function drawRoundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function renderGame() {
  ctx.save();

  // จอสั่นเมื่อโดนโจมตีหรือพลาด
  if (state.shakeTime > 0) {
    const sx = (Math.random() - 0.5) * state.shakeMagnitude * 2;
    const sy = (Math.random() - 0.5) * state.shakeMagnitude * 2;
    ctx.translate(sx, sy);
  }

  // พื้นหลังอวกาศ
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvasH);
  bgGrad.addColorStop(0, "#050814");
  bgGrad.addColorStop(1, "#0b132b");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvasW, canvasH);

  // ดาว
  for (const s of state.stars) {
    ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // เอฟเฟกต์น้ำแข็งเมื่อใช้สกิล Freeze / Bullet Time / Overdrive
  if (state.freezeTimer > 0) {
    ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.strokeStyle = "rgba(125, 211, 252, 0.6)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, canvasW - 4, canvasH - 4);
  } else if (state.bulletTimeTimer > 0) {
    ctx.fillStyle = "rgba(99, 102, 241, 0.09)";
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.strokeStyle = "rgba(165, 180, 252, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, canvasW - 4, canvasH - 4);
  }
  if (state.overdriveTimer > 0) {
    ctx.strokeStyle = "rgba(251, 146, 60, 0.55)";
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, canvasW - 6, canvasH - 6);
  } else if (state.mode === "reload" && state.ammo <= 0 && state.freezeTimer <= 0) {
    ctx.fillStyle = "rgba(251, 191, 36, 0.06)";
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, canvasW - 4, canvasH - 4);

    const slowText = t("game.slowHint");
    ctx.font = "800 12px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const sw = Math.min(canvasW - 24, ctx.measureText(slowText).width + 20);
    const sy = Math.max(76, canvasH - 96);
    ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
    drawRoundedRect((canvasW - sw) / 2, sy - 13, sw, 26, 999);
    ctx.fill();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#fde68a";
    ctx.fillText(slowText, canvasW / 2, sy, sw - 12);
  }

  // แนวป้องกันฐานทัพ & โล่พลังงาน
  const baseLineY = canvasH - 58;
  ctx.strokeStyle = state.shieldActive ? "rgba(34, 211, 238, 0.85)" : "rgba(51, 65, 85, 0.7)";
  ctx.lineWidth = state.shieldActive ? 3 : 1.5;
  ctx.beginPath();
  ctx.moveTo(0, baseLineY);
  ctx.lineTo(canvasW, baseLineY);
  ctx.stroke();

  if (state.shieldActive) {
    const shieldGrad = ctx.createLinearGradient(0, baseLineY - 14, 0, baseLineY + 6);
    shieldGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
    shieldGrad.addColorStop(0.6, "rgba(34, 211, 238, 0.22)");
    shieldGrad.addColorStop(1, "rgba(34, 211, 238, 0)");
    ctx.fillStyle = shieldGrad;
    ctx.fillRect(0, baseLineY - 14, canvasW, 20);
  }

  // วาดเส้นเล็งจากป้อมไปยังเป้าหมายที่ล็อก
  const locked = state.mode === "normal" ? getLockedEnemy() : null;
  const turretX = canvasW / 2;
  const turretY = canvasH - 36;
  if (locked) {
    ctx.save();
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = locked.isBoss ? "rgba(244, 63, 94, 0.35)" : "rgba(34, 211, 238, 0.28)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(turretX, turretY);
    ctx.lineTo(locked.x, locked.y);
    ctx.stroke();
    ctx.restore();
  }

  // วาดเอเลี่ยนและบอส
  for (const e of state.enemies) {
    const isLocked = locked && locked.id === e.id;
    const bobY = e.y + Math.sin(e.bobPhase) * 4;

    // วงแหวนล็อกเป้าหมาย
    if (isLocked) {
      ctx.save();
      ctx.strokeStyle = e.isBoss ? "#f43f5e" : "#22d3ee";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(e.x, bobY, e.radius + 10 + Math.sin(e.bobPhase * 2) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (e.isBoss) {
      // วาดยานแม่ Boss
      ctx.save();
      ctx.translate(e.x, bobY);
      // ออร่าบอส
      ctx.fillStyle = e.hitFlash > 0 ? "rgba(255,255,255,0.65)" : "rgba(244, 63, 94, 0.18)";
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 14, 0, Math.PI * 2);
      ctx.fill();

      // ตัวถังยานแม่
      ctx.fillStyle = e.hitFlash > 0 ? "#ffffff" : "#9f1239";
      ctx.strokeStyle = "#fda4af";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 4, 48, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // โดมแก้วด้านบน
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(0, -6, 22, Math.PI, 0);
      ctx.fill();

      // ดวงตา/ไฟ
      ctx.fillStyle = "#fef08a";
      [-22, 0, 22].forEach(lx => {
        ctx.beginPath();
        ctx.arc(lx, 6, 4, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // โล่ของบอส
      if (e.shieldTimer > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(103, 232, 249, 0.9)";
        ctx.fillStyle = "rgba(103, 232, 249, 0.15)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(e.x, bobY, e.radius + 22 + Math.sin(e.bobPhase * 4) * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // แถบ HP ของ Boss และแถบเวลาชาร์จ
      const barW = 110;
      const barX = e.x - barW / 2;
      const barY = bobY - 46;
      ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
      drawRoundedRect(barX, barY, barW, 8, 4);
      ctx.fill();
      ctx.fillStyle = "#f43f5e";
      drawRoundedRect(barX, barY, barW * (e.hp / e.maxHp), 8, 4);
      ctx.fill();

      // แถบชาร์จเลเซอร์บอส
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      drawRoundedRect(barX, barY + 10, barW, 4, 2);
      ctx.fill();
      ctx.fillStyle = "#fbbf24";
      drawRoundedRect(barX, barY + 10, barW * Math.max(0, e.chargeTimer / e.chargeMax), 4, 2);
      ctx.fill();
    } else {
      // วาดเอเลี่ยน UFO (ขนาดตามชนิด)
      ctx.save();
      ctx.translate(e.x, bobY);
      ctx.scale(e.radius / 22, e.radius / 22);

      // หางความเร็วของตัวซิกแซก
      if (e.type === "zigzag") {
        ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-10, -16); ctx.lineTo(-14, -34);
        ctx.moveTo(10, -16); ctx.lineTo(14, -34);
        ctx.moveTo(0, -18); ctx.lineTo(0, -40);
        ctx.stroke();
      }

      // โดม
      ctx.fillStyle = e.hitFlash > 0 ? "#ffffff" : e.color;
      ctx.beginPath();
      ctx.arc(0, -4, 14, Math.PI, 0);
      ctx.fill();

      // จานบิน
      ctx.fillStyle = e.hitFlash > 0 ? "#ffffff" : "#1e293b";
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 2, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // ตาเอเลี่ยน
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(-5, -6, 2.3, 0, Math.PI * 2);
      ctx.arc(5, -6, 2.3, 0, Math.PI * 2);
      ctx.fill();

      // เกราะ (ต้องยิง 2 ครั้ง)
      if (e.type === "armored" && e.hp >= 2) {
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k + Math.PI / 6;
          const px = Math.cos(a) * 30;
          const py = Math.sin(a) * 22;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      // ตัวแตกตัว: รอยแยกตรงกลาง
      if (e.type === "splitter") {
        ctx.strokeStyle = "#fff7ed";
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(0, -20); ctx.lineTo(0, 12);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    // โหมด Reload: เอเลี่ยนไม่มีประโยค แสดงแค่แถบ HP ของบอสด้านบน
    if (state.mode === "reload") continue;

    // ป้ายประโยคติดตัวเอเลี่ยน
    const sentence = e.question.sentence;
    ctx.font = e.isBoss ? "bold 13px 'Segoe UI', sans-serif" : "600 12px 'Segoe UI', sans-serif";
    const textW = ctx.measureText(sentence).width;
    const padX = 10;
    const boxW = Math.min(canvasW - 20, textW + padX * 2);
    const boxH = 24;
    const boxX = Math.max(10, Math.min(canvasW - boxW - 10, e.x - boxW / 2));
    const boxY = bobY + (e.isBoss ? 34 : 18);

    ctx.fillStyle = isLocked ? "rgba(15, 23, 42, 0.94)" : "rgba(15, 23, 42, 0.82)";
    ctx.strokeStyle = isLocked ? (e.isBoss ? "#f43f5e" : "#22d3ee") : "rgba(100, 116, 139, 0.65)";
    ctx.lineWidth = isLocked ? 2 : 1;
    drawRoundedRect(boxX, boxY, boxW, boxH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(sentence, boxX + boxW / 2, boxY + boxH / 2 + 0.5, boxW - 12);
  }

  // วาดกระสุนคำตอบ
  const useGlow = (state.bullets.length + state.zaps.length + state.enemyShots.length) <= 20;
  for (const b of state.bullets) {
    ctx.save();
    ctx.fillStyle = b.color;
    if (useGlow) {
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 12;
    }
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (b.isPrimary) {
      ctx.font = "bold 11px 'Segoe UI', sans-serif";
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "center";
      ctx.fillText(b.answerWord, b.x, b.y - 10);
    }
  }

  // วาดป้อมปืนผู้เล่น
  ctx.save();
  ctx.translate(turretX, turretY);

  // ฐานป้อม (ใช้สีตามสกินป้อมปืนที่สวมใส่)
  const skin = getTurretSkin();
  ctx.fillStyle = skin.base;
  ctx.strokeStyle = state.turretLevel === 3 ? skin.lv3 : (state.turretLevel === 2 ? "#34d399" : skin.trim);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 8, 26, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // ลำกล้องปืน
  ctx.rotate(state.turretAngle);
  ctx.fillStyle = skin.barrel;
  if (state.turretLevel >= 2) {
    ctx.fillRect(6, -9, 26, 5);
    ctx.fillRect(6, 4, 26, 5);
  } else {
    ctx.fillRect(6, -4, 28, 8);
  }
  if (state.turretLevel === 3) {
    ctx.fillStyle = skin.lv3;
    ctx.fillRect(8, -2.5, 30, 5);
  }

  // แสงปากกระบอกปืน
  if (state.muzzleFlash > 0) {
    ctx.fillStyle = skin.muzzle;
    ctx.beginPath();
    ctx.arc(36, 0, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // เอฟเฟกต์เลเซอร์กวาดจอ (Laser Sweep)
  if (state.laserBeamTimer > 0) {
    const prog = 1 - state.laserBeamTimer / 0.45;
    const beamY = canvasH - 80 - prog * (canvasH - 90);
    ctx.save();
    ctx.globalAlpha = Math.max(0, state.laserBeamTimer / 0.45);
    ctx.fillStyle = "rgba(232, 121, 249, 0.35)";
    ctx.fillRect(0, beamY - 22, canvasW, 44);
    ctx.fillStyle = "#f5d0fe";
    ctx.fillRect(0, beamY - 5, canvasW, 10);
    ctx.restore();
  }

  // กระสุนของบอส
  for (const s of state.enemyShots) {
    ctx.save();
    ctx.fillStyle = "#f97316";
    if (useGlow) {
      ctx.shadowColor = "#f97316";
      ctx.shadowBlur = 14;
    }
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // สายฟ้าเด้ง & วงระเบิด (Legendary)
  for (const z of state.zaps) {
    ctx.save();
    ctx.strokeStyle = "#e879f9";
    if (useGlow) {
      ctx.shadowColor = "#e879f9";
      ctx.shadowBlur = 12;
    }
    if (z.kind === "ring") {
      ctx.globalAlpha = Math.max(0, z.life / 0.35);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(z.x, z.y, z.max * (1 - z.life / 0.35) + 8, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.globalAlpha = Math.max(0, z.life / 0.3);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(z.x1, z.y1);
      ctx.lineTo((z.x1 + z.x2) / 2 + (Math.random() - 0.5) * 30, (z.y1 + z.y2) / 2 + (Math.random() - 0.5) * 30);
      ctx.lineTo(z.x2, z.y2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // วาดแคปซูล Power-Up (แตะเก็บ, ยิงโดน หรือรอหล่นถึงป้อม)
  for (const p of state.powerUps) {
    const def = POWERUP_DEFS[p.type];
    if (!def) continue;
    const pulse = 1 + Math.sin(p.phase * 2.2) * 0.1;
    ctx.save();
    ctx.translate(p.x, p.y);
    // วงเรืองแสงรอบแคปซูล
    ctx.fillStyle = def.glow;
    ctx.beginPath();
    ctx.arc(0, 0, p.radius * 1.38 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
    ctx.strokeStyle = def.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = "16px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(def.icon, 0, 1);
    ctx.font = "800 9px 'Segoe UI', sans-serif";
    ctx.fillStyle = def.color;
    ctx.fillText(def.tag, 0, p.radius + 9);
    ctx.restore();
  }

  // โหมด Reload: เส้นเล็ง + เป้าเล็ง Deadlock (ใช้ได้ทั้ง PC และมือถือ/แท็บเล็ต พร้อม Soft Aim Assist) + จำนวนกระสุนบนจอ
  if (state.mode === "reload") {
    if (state.pointerActive) {
      const aimX = canvasW / 2;
      const aimY = canvasH - 36;
      const assist = getAimAssistTarget(state.pointerX, state.pointerY);
      const cx = assist ? assist.x : state.pointerX;
      const cy = assist ? assist.y : state.pointerY;
      const isOd = state.overdriveTimer > 0;
      const maxAmmo = Math.max(1, state.maxAmmo || 1);
      const curAmmo = Math.max(0, state.ammo || 0);
      const isEmpty = !isOd && curAmmo <= 0;
      const ammoRatio = isOd ? 1 : Math.min(1, curAmmo / maxAmmo);
      const lockColor = assist
        ? (assist.kind === "powerup" ? "rgba(103, 232, 249, 0.95)" : "rgba(52, 211, 153, 0.95)")
        : (isOd ? "rgba(251, 146, 60, 0.95)" : "rgba(34, 229, 255, 0.9)");
      const lineColor = assist
        ? (assist.kind === "powerup" ? "rgba(103, 232, 249, 0.5)" : "rgba(52, 211, 153, 0.5)")
        : (isOd ? "rgba(251, 146, 60, 0.34)" : "rgba(34, 229, 255, 0.24)");
      const crossColor = assist
        ? lockColor
        : (isOd ? "#fb923c" : (isEmpty ? "#fb7185" : "#22e5ff"));
      const outlineColor = "rgba(5, 8, 20, 0.88)";

      ctx.save();
      // Aiming guideline from turret (slightly bolder on touch / while locked)
      ctx.setLineDash(lastInputWasTouch ? [5, 6] : [4, 6]);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = assist || lastInputWasTouch ? 1.5 : 1.25;
      ctx.beginPath();
      ctx.moveTo(aimX, aimY);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Aim Assist lock ring around locked target/power-up
      if (assist) {
        ctx.strokeStyle = lockColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, assist.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Center 4-line + crosshair with dark outline
      const gap = 4.5;
      const armEnd = 10.5;
      ctx.lineCap = "butt";
      ctx.beginPath();
      ctx.moveTo(cx - armEnd, cy); ctx.lineTo(cx - gap, cy);
      ctx.moveTo(cx + gap, cy); ctx.lineTo(cx + armEnd, cy);
      ctx.moveTo(cx, cy - armEnd); ctx.lineTo(cx, cy - gap);
      ctx.moveTo(cx, cy + gap); ctx.lineTo(cx, cy + armEnd);
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = crossColor;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Tiny crisp center dot with dark halo
      ctx.fillStyle = outlineColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crossColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Flip ammo arc away from right/bottom canvas edges on narrow mobile screens
      const flipX = cx + 48 > canvasW;
      const flipY = cy + 56 > canvasH;
      const sx = flipX ? -1 : 1;
      const sy = flipY ? -1 : 1;

      // Curved ammo arcs (mirrored cleanly when flipped)
      const startAng = 0.02 * Math.PI;
      const endAng = 0.48 * Math.PI;
      const totalSpan = endAng - startAng;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sx, sy);

      // Inner arc: magazine ammo ticks
      const tickCount = Math.min(maxAmmo, 20);
      const filledTicks = isOd
        ? tickCount
        : (curAmmo > 0 ? Math.max(1, Math.round((curAmmo / maxAmmo) * tickCount)) : 0);
      const tickRIn = 23;
      const tickROut = 28;
      ctx.lineCap = "butt";
      for (let i = 0; i < tickCount; i++) {
        const frac = tickCount === 1 ? 0.5 : i / (tickCount - 1);
        const ang = endAng - frac * totalSpan;
        const x1 = Math.cos(ang) * tickRIn;
        const y1 = Math.sin(ang) * tickRIn;
        const x2 = Math.cos(ang) * tickROut;
        const y2 = Math.sin(ang) * tickROut;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = "rgba(5, 8, 20, 0.72)";
        ctx.lineWidth = 3.0;
        ctx.stroke();
        ctx.strokeStyle = i < filledTicks
          ? (isOd ? "rgba(251, 146, 60, 0.95)" : "rgba(241, 245, 249, 0.92)")
          : (isEmpty ? "rgba(244, 63, 94, 0.36)" : "rgba(148, 163, 184, 0.28)");
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Outer arc: 3 sleek curved segments proportional to ammo ratio
      const segR = 34;
      const segCount = 3;
      const segGap = 0.032;
      const segSpan = (totalSpan - segGap * (segCount - 1)) / segCount;
      const fillSpan = totalSpan * ammoRatio;
      ctx.lineCap = "butt";
      for (let s = 0; s < segCount; s++) {
        const segStart = endAng - s * (segSpan + segGap) - segSpan;
        const segEnd = segStart + segSpan;
        // Track background
        ctx.beginPath();
        ctx.arc(0, 0, segR, segStart, segEnd);
        ctx.strokeStyle = "rgba(5, 8, 20, 0.6)";
        ctx.lineWidth = 5.0;
        ctx.stroke();
        ctx.strokeStyle = isEmpty ? "rgba(244, 63, 94, 0.26)" : "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = 3.0;
        ctx.stroke();
        // Smooth active fill (vertical -> horizontal matching tick fill direction)
        const progressStart = endAng - fillSpan;
        const activeStart = Math.max(segStart, progressStart);
        if (activeStart < segEnd) {
          ctx.beginPath();
          ctx.arc(0, 0, segR, activeStart, segEnd);
          ctx.strokeStyle = isOd
            ? "rgba(251, 146, 60, 0.95)"
            : (isEmpty ? "rgba(244, 63, 94, 0.9)" : "rgba(226, 232, 240, 0.88)");
          ctx.lineWidth = 3.0;
          ctx.stroke();
        }
      }
      ctx.restore();

      // Numeric ammo readout next to the arc, clamped strictly inside canvas bounds
      const rawReadoutX = cx + sx * 22;
      const readoutY = Math.max(12, Math.min(canvasH - 10, cy + sy * (flipY ? 45 : 47)));
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      if (isOd) {
        ctx.font = "800 12px 'Chakra Petch', 'Segoe UI', sans-serif";
        const ow = ctx.measureText("∞").width;
        const clampedX = Math.max(6 + ow / 2, Math.min(canvasW - 6 - ow / 2, rawReadoutX));
        ctx.textAlign = "center";
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 3;
        ctx.strokeText("∞", clampedX, readoutY);
        ctx.fillStyle = "#fdba74";
        ctx.fillText("∞", clampedX, readoutY);
      } else {
        const numStr = `${curAmmo}`;
        const maxStr = ` / ${maxAmmo}`;
        ctx.font = "700 12px 'Chakra Petch', 'Segoe UI', sans-serif";
        const nw = ctx.measureText(numStr).width;
        ctx.font = "600 10px 'Chakra Petch', 'Segoe UI', sans-serif";
        const mw = ctx.measureText(maxStr).width;
        const totalW = nw + mw;
        const startX = Math.max(6, Math.min(canvasW - 6 - totalW, rawReadoutX - totalW / 2));
        ctx.textAlign = "left";
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 3;
        ctx.font = "700 12px 'Chakra Petch', 'Segoe UI', sans-serif";
        ctx.strokeText(numStr, startX, readoutY);
        ctx.fillStyle = isEmpty ? "#fb7185" : "#f8fafc";
        ctx.fillText(numStr, startX, readoutY);
        ctx.font = "600 10px 'Chakra Petch', 'Segoe UI', sans-serif";
        ctx.strokeText(maxStr, startX + nw, readoutY + 0.5);
        ctx.fillStyle = isEmpty ? "rgba(251, 113, 133, 0.72)" : "#94a3b8";
        ctx.fillText(maxStr, startX + nw, readoutY + 0.5);
      }
      ctx.restore();
    }
    if (canvasW >= 640 && !shouldShowTouchReloadControls()) {
      const isOd = state.overdriveTimer > 0;
      const ammoText = isOd ? "♾️ OVERDRIVE!" : (state.ammo > 0 ? `🔫 ${state.ammo} / ${state.maxAmmo}` : t("game.ammoEmpty"));
      ctx.font = "900 14px 'Segoe UI', sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const tw = ctx.measureText(ammoText).width;
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      drawRoundedRect(10, canvasH - 42, tw + 18, 28, 10);
      ctx.fill();
      ctx.strokeStyle = isOd ? "#fb923c" : (state.ammo > 0 ? "#fbbf24" : "#f43f5e");
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = isOd ? "#fed7aa" : (state.ammo > 0 ? "#fde68a" : "#fda4af");
      ctx.fillText(ammoText, 19, canvasH - 28);
      // แถบกระสุน
      for (let k = 0; k < state.maxAmmo; k++) {
        ctx.fillStyle = isOd ? "#fb923c" : (k < state.ammo ? "#fbbf24" : "rgba(71, 85, 105, 0.7)");
        ctx.fillRect(12 + k * 9, canvasH - 50, 6, 5);
      }
    }
  }

  // วาดอนุภาค
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // วาดข้อความลอย
  for (const ft of state.floatingTexts) {
    ctx.globalAlpha = Math.max(0, ft.life);
    ctx.font = `900 ${ft.size}px 'Segoe UI', sans-serif`;
    ctx.fillStyle = ft.color;
    ctx.textAlign = "center";
    ctx.fillText(ft.text, ft.x, ft.y);
  }
  ctx.globalAlpha = 1;

  // แบนเนอร์ประกาศเวฟ / บอส
  if (state.bannerTimer > 0) {
    const alpha = Math.min(1, state.bannerTimer * 1.5);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
    ctx.strokeStyle = state.bannerColor;
    ctx.lineWidth = 2;
    const bw = Math.min(canvasW - 32, 380);
    const bh = 68;
    const bx = (canvasW - bw) / 2;
    const by = canvasH * 0.34;
    drawRoundedRect(bx, by, bw, bh, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = state.bannerColor;
    ctx.font = "900 20px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(state.bannerText, canvasW / 2, by + 27);

    if (state.bannerSubtext) {
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 12px 'Segoe UI', sans-serif";
      ctx.fillText(state.bannerSubtext, canvasW / 2, by + 50, bw - 20);
    }
    ctx.restore();
  }

  ctx.restore();
}

function gameLoop(timestamp) {
  if (!state.running) {
    animFrameId = null;
    return;
  }
  if (!lastTimestamp) lastTimestamp = timestamp;
  const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;

  try {
    updateGame(dt);
  } catch (err) {
    console.error("updateGame error:", err);
  }
  if (state.running) {
    try {
      renderGame();
    } catch (err) {
      console.error("renderGame error:", err);
    }
    animFrameId = requestAnimationFrame(gameLoop);
  } else {
    animFrameId = null;
  }
}

// =========================================================================
// ควบคุมการเริ่มเกม & จบเกม
// =========================================================================
function startGame(mpConfig = null) {
  sfx.init();
  stopMobileRapidFire();
  resetTrackpad();
  const fromMp = mpConfig && typeof mpConfig === "object" && mpConfig.isMp;
  if (!fromMp) {
    mpActive = false;
    mpRng = null;
    if (mpLiveHud) mpLiveHud.classList.add("hidden");
  } else {
    selectedMode = mpConfig.mode || selectedMode;
    selectedTense = mpConfig.tense || selectedTense;
    selectedDifficulty = mpConfig.difficulty || selectedDifficulty;
    mpActive = true;
    mpRng = createSeededRng(mpConfig.seed || 12345);
    mpSentAttack = 0;
    mpSyncAccum = 0;
    mpSeenAttacks = {};
    mpFinishedMatch = false;
    if (mpLiveHud) mpLiveHud.classList.remove("hidden");
  }
  const cfg = DIFFICULTY_CONFIG[selectedDifficulty];

  state = {
    running: true,
    modalOpen: false,
    pendingPerkModal: false,
    paused: false,
    survivalSec: 0,
    wave: 1,
    score: 0,
    lives: cfg.lives,
    maxLives: cfg.lives,
    combo: 0,
    maxCombo: 0,
    turretLevel: 1,
    minTurretLevel: 1,
    shieldActive: false,
    shieldComboStep: 5,
    mode: selectedMode,
    reloadQ: null,
    reloadGain: 5,
    ammo: 8,
    maxAmmo: 8,
    reloadOvercharge: 0,
    slowFactor: 1,
    bonusBossDmg: 0,
    scoreMult: 1,
    perks: [],
    ricochet: 0,
    nova: 0,
    phoenix: 0,
    coinMult: 1,
    coinFrac: 0,
    runCoins: 0,
    rerolls: 0,
    legendLuck: 0,
    enemyShots: [],
    zaps: [],
    hintCharges: 2,
    laserCharges: 1,
    hintKey: "",
    hintEliminated: [],
    laserBeamTimer: 0,
    runPowerUps: 0,
    freezeCharges: 1,
    empCharges: 1,
    freezeTimer: 0,
    powerUps: [],
    bulletTimeTimer: 0,
    doubleMoneyTimer: 0,
    overdriveTimer: 0,
    doubleScoreTimer: 0,
    overchargeTimer: 0,
    totalShots: 0,
    correctShots: 0,
    defeatedCount: 0,
    aliensToSpawn: 0,
    spawnTimer: 0,
    waveTransitionTimer: 0,
    isBossWave: false,
    shakeTime: 0,
    shakeMagnitude: 0,
    turretAngle: -Math.PI / 2,
    pointerX: 0,
    pointerY: 0,
    pointerActive: false,
    muzzleFlash: 0,
    bannerText: "",
    bannerSubtext: "",
    bannerColor: "#22d3ee",
    bannerTimer: 0,
    enemies: [],
    bullets: [],
    particles: [],
    floatingTexts: [],
    stars: state.stars,
    lockedEnemyId: null,
    mistakes: []
  };

  // ใช้อัปเกรดถาวรจากร้านค้า (Meta Progression — โหมดแข่ง Versus ใช้ค่าเท่ากันเพื่อความยุติธรรม!)
  const useMeta = !(mpActive && mpRoomData && mpRoomData.mpType === "versus");
  if (useMeta) {
    state.lives += upLv("hp");
    state.maxLives = state.lives;
    state.maxAmmo += upLv("ammo") * 2;
    state.ammo = state.maxAmmo;
    if (upLv("shield") > 0) state.shieldActive = true;
    state.freezeCharges += upLv("skills");
    state.empCharges += upLv("skills");
    state.coinMult = 1 + 0.25 * upLv("coin");
    state.rerolls = upLv("reroll");
    state.legendLuck = 0.05 * upLv("luck");
  } else {
    state.ammo = state.maxAmmo;
  }

  if (mpActive && mpRoomData && mpRoomData.mpType === "coop") {
    state.lives = mpRoomData.coopHp;
    state.maxLives = mpRoomData.coopMaxHp;
    state.shieldActive = !!mpRoomData.coopShield;
  }

  reloadModal.classList.add("hidden");
  perkModal.classList.add("hidden");
  shopModal.classList.add("hidden");
  showScreen("game");
  pauseModal.classList.add("hidden");
  resizeCanvas();
  if (state.mode === "reload") {
    state.pointerX = canvasW / 2;
    state.pointerY = Math.max(90, canvasH * 0.42);
    state.pointerActive = true;
    if (mobileAimHint) mobileAimHint.classList.remove("opacity-0");
  }
  startWave(1);
  if (mpActive) {
    mpSyncMyPlayer(true);
    mpRenderLiveHud();
  }
  lastTimestamp = 0;
  if (animFrameId) cancelAnimationFrame(animFrameId);
  animFrameId = requestAnimationFrame(gameLoop);
}

function pauseGame() {
  if (!state.running || state.paused) return;
  state.paused = true;
  stopMobileRapidFire();
  resetTrackpad();
  pauseWave.textContent = state.isBossWave ? `${state.wave} BOSS` : `${state.wave}`;
  pauseScore.textContent = state.score.toLocaleString();
  pauseCombo.textContent = `x${state.combo}`;
  pauseModal.classList.remove("hidden");
  syncSoundButtons();
  updateHUD();
}

function resumeGame() {
  if (!state.paused) return;
  state.paused = false;
  pauseModal.classList.add("hidden");
  lastTimestamp = 0;
  if (state.running && !animFrameId) {
    animFrameId = requestAnimationFrame(gameLoop);
  }
  updateHUD();
}

function togglePause() {
  if (!state.running) return;
  if (state.paused) resumeGame();
  else pauseGame();
}

function stopGameToMenu() {
  state.running = false;
  state.paused = false;
  stopMobileRapidFire();
  resetTrackpad();
  pauseModal.classList.add("hidden");
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if (mpActive || mpRoomCode) {
    mpLeaveRoom(true);
  }
  if (mpLiveHud) mpLiveHud.classList.add("hidden");
  showScreen("home", "main");
}

function endGame(isMpVictory = false) {
  if (!state.running && mpFinishedMatch) return;
  state.running = false;
  state.paused = false;
  stopMobileRapidFire();
  resetTrackpad();
  pauseModal.classList.add("hidden");
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if (mpLiveHud) mpLiveHud.classList.add("hidden");

  if (mpActive) {
    mpFinishedMatch = true;
    meta.stats.mpPlayed = (meta.stats.mpPlayed || 0) + 1;
    unlockAchievement("mp_player");
    if (isMpVictory && mpRoomData?.mpType === "versus") {
      meta.stats.vsWins = (meta.stats.vsWins || 0) + 1;
      unlockAchievement("vs_winner");
    }
    saveMeta();
    mpSyncMyPlayer(true, isMpVictory);
  }

  const prevBest = getHighScore();
  const isNewRecord = state.score > prevBest;
  if (isNewRecord) saveHighScore(state.score);

  const acc = state.totalShots > 0 ? Math.round((state.correctShots / state.totalShots) * 100) : 0;

  const tenseLabel = selectedTense === "mixed" ? t("game.allTenses") : (TENSE_BANK[selectedTense]?.label || selectedTense);
  document.getElementById("newRecordBadge").classList.toggle("hidden", !isNewRecord);
  document.getElementById("summarySubtitle").textContent = t("game.summarySubtitle", {
    mode: state.mode === "reload" ? t("game.modeReloadShort") : t("game.modeNormalShort"),
    tense: tenseLabel,
    diff: getDifficultyLabel(DIFFICULTY_CONFIG[selectedDifficulty].label),
    best: Math.max(prevBest, state.score).toLocaleString()
  });
  document.getElementById("sumScore").textContent = state.score.toLocaleString();
  document.getElementById("sumWave").textContent = state.wave;
  document.getElementById("sumMaxCombo").textContent = state.maxCombo;
  document.getElementById("sumAccuracy").textContent = `${acc}%`;
  document.getElementById("sumDefeated").textContent = t("game.sumDefeated", {
    count: state.defeatedCount,
    perks: state.perks.length,
    coins: state.runCoins
  });

  const mistakeList = document.getElementById("mistakeList");
  mistakeList.innerHTML = "";
  if (state.mistakes.length === 0) {
    mistakeList.innerHTML = `
      <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 font-medium">
        ${t("game.noMistakes")}
      </div>`;
  } else {
    state.mistakes.forEach(m => {
      const item = document.createElement("div");
      item.className = "p-2 rounded-xl bg-slate-900/90 border border-slate-800";
      item.innerHTML = `
        <div class="text-slate-100 font-semibold">${m.sentence.replace("_____", `<span class="text-emerald-300 font-bold underline">${m.answer}</span>`)}</div>
        <div class="text-slate-400 text-xs mt-0.5">💡 ${pickExplain(m)}</div>
      `;
      mistakeList.appendChild(item);
    });
  }

  // เตรียมข้อมูลสำหรับบันทึก Leaderboard
  lastRunEntry = {
    score: state.score,
    wave: state.wave,
    accuracy: acc,
    mode: state.mode,
    tense: selectedTense === "mixed" ? "Mixed" : (TENSE_BANK[selectedTense]?.label || selectedTense),
    difficulty: DIFFICULTY_CONFIG[selectedDifficulty].label,
    date: new Date().toLocaleDateString(getLang() === "en" ? "en-US" : "th-TH")
  };
  lbSavedThisRun = false;
  lbPlayerNameInput.value = getSavedPlayerName();
  lbSaveBtn.disabled = false;
  lbSaveBtn.classList.remove("opacity-50", "cursor-not-allowed");
  lbSaveBtn.textContent = t("game.lbSaveBtn");
  lbSaveMsg.classList.add("hidden");

  if (acc >= 90 && state.totalShots >= 10) {
    unlockAchievement("sharp_shooter");
  }
  const playAgainEl = document.getElementById("playAgainBtn");
  const mpPanel = document.getElementById("mpSummaryPanel");
  if (mpPanel) {
    if (mpActive && mpRoomCode) {
      mpPanel.classList.remove("hidden");
      mpRenderSummaryPanel();
      if (playAgainEl) {
        playAgainEl.textContent = (mpRoomData && mpRoomData.hostId === myPlayerId)
          ? t("game.rematchHost")
          : t("game.rematchGuest");
      }
    } else {
      mpPanel.classList.add("hidden");
      if (playAgainEl) playAgainEl.textContent = t("game.playAgain");
    }
  }

  showScreen("summary");
}

// =========================================================================
// ระบบ RELOAD QUIZ (ตอบคำถามเพื่อเติมกระสุน) & ROGUELIKE PERK DRAFT
// =========================================================================
function openReloadModal() {
  if (!state.running || state.modalOpen) return;
  state.modalOpen = true;
  stopMobileRapidFire();
  resetTrackpad();
  currentReloadQuestion = pickQuestion(false);
  reloadTenseTag.textContent = currentReloadQuestion.tenseShort || "TENSE";

  let html = currentReloadQuestion.sentence.replace("_____", `<span class="text-amber-300 font-black underline">_____</span>`);
  if (currentReloadQuestion.clue && html.includes(currentReloadQuestion.clue)) {
    html = html.replace(currentReloadQuestion.clue, `<span class="text-cyan-300 font-bold">${currentReloadQuestion.clue}</span>`);
  }
  reloadQuestionText.innerHTML = html;

  reloadAnsButtons.forEach((btn, idx) => {
    btn.textContent = currentReloadQuestion.choices[idx] || "---";
  });

  reloadModal.classList.remove("hidden");
  updateHUD();
}

function handleReloadAnswer(idx) {
  if (!state.modalOpen || !currentReloadQuestion) return;
  const chosen = currentReloadQuestion.choices[idx];
  const isCorrect = chosen === currentReloadQuestion.answer;

  if (isCorrect) {
    state.ammo = state.maxAmmo + state.reloadOvercharge;
    sfx.upgrade();
    addFloatingText(canvasW / 2, canvasH - 78, t("game.reloadFull", { ammo: state.ammo }), "#34d399", 18);
  } else {
    state.ammo = Math.min(state.maxAmmo, state.ammo + 2);
    sfx.hitWrong();
    triggerShake(6, 0.18);
    recordMistake(currentReloadQuestion);
    addFloatingText(canvasW / 2, canvasH - 78, t("game.reloadWrong"), "#fb7185", 16);
  }

  currentReloadQuestion = null;
  reloadModal.classList.add("hidden");
  state.modalOpen = false;
  if (state.pendingPerkModal) {
    state.pendingPerkModal = false;
    openPerkModal();
    return;
  }
  updateHUD();
  updateTargetUI();
}

function openPerkModal() {
  if (!state.running) return;
  if (state.modalOpen) {
    state.pendingPerkModal = true;
    return;
  }
  state.pendingPerkModal = false;
  state.modalOpen = true;
  stopMobileRapidFire();
  resetTrackpad();
  addCoins(2);
  renderPerkChoices();
  perkModal.classList.remove("hidden");
  updateHUD();
}

function renderPerkChoices() {
  const pool = ROGUELIKE_PERKS.filter(p => state.mode === "reload" || !p.ammoOnly);
  const normalPool = shuffleArray(pool.filter(p => !p.legendary));
  const legendPool = shuffleArray(pool.filter(p => p.legendary && !(p.unique && state.perks.includes(p))));
  const legendChance = 0.08 + state.wave * 0.012 + (state.legendLuck || 0);
  const choices = [];
  for (let k = 0; k < 3; k++) {
    if (legendPool.length && Math.random() < legendChance) choices.push(legendPool.shift());
    else if (normalPool.length) choices.push(normalPool.shift());
  }
  perkCardsGrid.innerHTML = "";
  perkRerollBtn.textContent = t("game.perkReroll", { count: state.rerolls || 0 });
  perkRerollBtn.disabled = !(state.rerolls > 0);
  perkRerollBtn.classList.toggle("opacity-40", perkRerollBtn.disabled);
  perkCoinsEl.textContent = meta.coins;

  choices.forEach(perk => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `text-left rounded-2xl p-4 border-2 ${perk.color} hover:scale-[1.03] transition-transform cursor-pointer flex flex-col justify-between gap-2${perk.legendary ? " shadow-[0_0_28px_rgba(232,121,249,0.55)]" : ""}`;
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-2xl">${perk.icon}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${perk.legendary ? "bg-fuchsia-500/30 text-fuchsia-200 border-fuchsia-400" : "bg-slate-900/80 text-slate-300 border-slate-700"}">${perk.legendary ? "★ " : ""}${perk.rarity}</span>
        </div>
        <div class="text-base font-black text-white">${perk.name}</div>
        <p class="text-xs text-slate-300 mt-1 leading-relaxed">${t(`game.perk.${perk.id}.desc`)}</p>
      </div>
      <div class="text-[11px] font-bold text-cyan-300 pt-1">${t("game.perkPickCta")}</div>
    `;
    card.addEventListener("click", () => selectPerk(perk));
    perkCardsGrid.appendChild(card);
  });
}

function selectPerk(perk) {
  perk.apply();
  state.perks.push(perk);
  sfx.upgrade();
  perkModal.classList.add("hidden");
  state.modalOpen = false;
  addFloatingText(canvasW / 2, canvasH * 0.45, `${perk.icon} ${perk.name} ACTIVATED!`, "#22d3ee", 20);
  state.waveTransitionTimer = 0.6;
  updateHUD();
  updateTargetUI();
}

// =========================================================================
// โหมด RELOAD: ตอบคำถามที่แถบด้านล่างเพื่อเติมกระสุน + ยิงอิสระ (ไม่มี aimbot)
// =========================================================================
function renderReloadUI() {
  if (!state.reloadQ) state.reloadQ = pickQuestion(false);
  const q = state.reloadQ;
  targetBadge.textContent = `🔄 RELOAD +${state.reloadGain}`;
  targetBadge.className = "shrink-0 px-2 py-0.5 rounded-md text-[11px] font-black uppercase bg-amber-500/25 text-amber-300 border border-amber-400/50";
  targetTenseTag.textContent = q.tenseShort || "TENSE";
  targetTenseTag.classList.remove("hidden");
  let html = q.sentence.replace("_____", `<span class="text-amber-300 font-black underline">_____</span>`);
  if (q.clue && html.includes(q.clue)) {
    html = html.replace(q.clue, `<span class="text-cyan-300 font-bold">${q.clue}</span>`);
  }
  targetSentence.innerHTML = html;
  const rKey = `reload:${q.sentence}`;
  if (state.hintKey !== rKey) {
    state.hintKey = rKey;
    state.hintEliminated = [];
  }
  answerButtons.forEach((btn, idx) => {
    const elim = state.hintEliminated.includes(idx);
    btn.disabled = elim;
    btn.classList.remove("opacity-50");
    btn.classList.toggle("opacity-25", elim);
    btn.classList.toggle("line-through", elim);
    btn.querySelector(".ans-text").textContent = q.choices[idx] || "---";
  });
}

function answerReload(idx) {
  if (!state.running || state.modalOpen || state.paused || !state.reloadQ) return;
  const q = state.reloadQ;
  state.totalShots++;
  if (q.choices[idx] === q.answer) {
    state.correctShots++;
    state.combo++;
    addCoins(1);
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    if (state.combo >= 10) unlockAchievement("combo_10");
    const before = state.ammo;
    state.ammo = Math.min(state.maxAmmo, state.ammo + state.reloadGain);
    sfx.upgrade();
    addFloatingText(canvasW / 2, canvasH - 80, t("game.reloadGain", { gain: state.ammo - before }), "#34d399", 18);

    const prevLevel = state.turretLevel;
    if (state.combo >= 6) state.turretLevel = 3;
    else if (state.combo >= 3) state.turretLevel = Math.max(2, state.minTurretLevel);
    if (state.turretLevel > prevLevel) {
      addFloatingText(canvasW / 2, canvasH - 105, t("game.turretUpgrade", { lv: state.turretLevel }), "#38bdf8", 16);
    }
    if (state.combo % state.shieldComboStep === 0 && !state.shieldActive) {
      state.shieldActive = true;
      addFloatingText(canvasW / 2, canvasH - 130, "🛡️ SHIELD ACTIVATED!", "#22d3ee", 16);
    }
  } else {
    state.combo = 0;
    if (state.overchargeTimer <= 0 && state.overdriveTimer <= 0) {
      state.turretLevel = state.minTurretLevel;
    }
    sfx.hitWrong();
    triggerShake(6, 0.18);
    recordMistake(q);
    addFloatingText(canvasW / 2, canvasH - 80, t("game.wrongAnswerIs", { answer: q.answer }), "#fb7185", 16);
  }
  state.reloadQ = pickQuestion(state.isBossWave && Math.random() < 0.5);
  updateTargetUI();
}

function fireFree(px, py) {
  if (!state.running || state.modalOpen || state.paused || state.mode !== "reload") return;
  const tx = canvasW / 2;
  const ty = canvasH - 36;
  const assist = getAimAssistTarget(px, py);
  const ax = assist ? assist.x : px;
  const ay = assist ? assist.y : py;
  const angle = Math.atan2(ay - ty, ax - tx);
  state.turretAngle = angle;
  const isOd = state.overdriveTimer > 0;
  if (!isOd && state.ammo <= 0) {
    sfx.hitWrong();
    triggerShake(3, 0.1);
    addFloatingText(tx, ty - 60, t("game.outOfAmmoHint"), "#fbbf24", 15);
    return;
  }
  if (!isOd) state.ammo--;
  state.muzzleFlash = 0.14;
  const effLevel = getEffectiveTurretLevel();
  sfx.shoot(effLevel);
  const spreads = effLevel === 1 ? [0] : effLevel === 2 ? [-0.06, 0.06] : [-0.12, 0, 0.12];
  spreads.forEach(s => {
    const a = angle + s;
    state.bullets.push({
      free: true,
      x: tx + Math.cos(a) * 30,
      y: ty + Math.sin(a) * 30,
      vx: Math.cos(a) * (isOd ? 820 : 720),
      vy: Math.sin(a) * (isOd ? 820 : 720),
      color: isOd ? "#fb923c" : "#fbbf24",
      radius: isOd ? 6 : 5
    });
  });
  updateHUD();
}

function handleFreeHit(enemy, b) {
  if (enemy.isBoss && enemy.shieldTimer > 0) {
    sfx.shieldBlock();
    addParticles(b.x, b.y, "#67e8f9", 8, 0.6);
    addFloatingText(enemy.x, enemy.y - 50, "🛡️ BLOCKED!", "#67e8f9", 14);
    return;
  }
  const baseDmg = enemy.isBoss ? 1 + state.bonusBossDmg : 1;
  const dmg = state.overdriveTimer > 0 ? baseDmg * 2 : baseDmg;
  addParticles(b.x, b.y, enemy.isBoss ? "#fbbf24" : enemy.color, 8, 0.7);
  const killed = damageEnemy(enemy, dmg, 0);
  if (!killed) {
    sfx.hitCorrect();
    if (enemy.isBoss) addFloatingText(enemy.x, enemy.y - 30, `-${dmg}`, "#fbbf24", 15);
    else if (enemy.type === "armored") addFloatingText(enemy.x, enemy.y - 24, t("game.armoredBreakShort"), "#e2e8f0", 13);
  }

  // Legendary: Ricochet Arc กระสุนเด้งไปหาตัวถัดไป
  const bounces = b.bounces || 0;
  if (state.ricochet > bounces) {
    const next = nearestEnemy(b.x, b.y, killed ? null : enemy);
    if (next) {
      const a = Math.atan2(next.y - b.y, next.x - b.x);
      const off = enemy.radius + 8;
      state.bullets.push({
        free: true,
        x: b.x + Math.cos(a) * off,
        y: b.y + Math.sin(a) * off,
        vx: Math.cos(a) * 760,
        vy: Math.sin(a) * 760,
        color: "#e879f9",
        radius: 5,
        bounces: bounces + 1
      });
    }
  }
  updateHUD();
}

// ทำดาเมจกับศัตรู (ใช้ร่วมกันทุกระบบ) คืนค่า true ถ้าศัตรูตาย
function damageEnemy(enemy, dmg, depth = 0) {
  if (!state.enemies.includes(enemy)) return false;
  if (enemy.isBoss && enemy.shieldTimer > 0) {
    addFloatingText(enemy.x, enemy.y - 50, "🛡️ BLOCKED", "#67e8f9", 13);
    return false;
  }
  enemy.hp -= dmg;
  enemy.hitFlash = 0.18;
  if (enemy.hp <= 0) {
    killEnemy(enemy, depth);
    return true;
  }
  return false;
}

// ศัตรูตาย: คะแนน, แตกตัว, Legendary (Nova / Ricochet), ตรวจจบเวฟ
function killEnemy(enemy, depth = 0, mult = state.scoreMult) {
  if (!state.enemies.includes(enemy)) return;
  state.enemies = state.enemies.filter(e => e !== enemy);
  state.defeatedCount++;
  const scoreBuff = state.doubleScoreTimer > 0 ? 2 : 1;
  const base = enemy.isBoss ? 500 + state.wave * 50 : (enemy.pts || 100);
  const pts = Math.round(base * mult * (depth > 0 ? scoreBuff : 1));
  state.score += pts;
  addParticles(enemy.x, enemy.y, enemy.color, enemy.isBoss ? 60 : 22, enemy.isBoss ? 1.8 : 1.1);
  addFloatingText(enemy.x, enemy.y - 10, enemy.isBoss ? `BOSS DEFEATED! +${pts}` : `+${pts}`, "#34d399", enemy.isBoss ? 20 : 16);

  meta.stats.totalKills = (meta.stats.totalKills || 0) + 1;
  if (meta.stats.totalKills >= 10) unlockAchievement("first_win");
  else saveMeta();

  if (enemy.isBoss) {
    meta.stats.bossKills = (meta.stats.bossKills || 0) + 1;
    unlockAchievement("boss_slayer");
    sfx.bossDefeat();
    triggerShake(12, 0.35);
    state.freezeCharges = Math.min(4, state.freezeCharges + 1);
    state.empCharges = Math.min(5, state.empCharges + 1);
    addCoins(10);
    addFloatingText(enemy.x, enemy.y + 30, "+1 ❄️  +1 💥  +10 🪙", "#fde68a", 15);
    // ลูกน้องที่เหลือระเบิดตามบอส
    state.enemies.forEach(m => addParticles(m.x, m.y, m.color, 14, 1));
    state.enemies = [];
    state.enemyShots = [];
  } else {
    sfx.hitCorrect();
    if (enemy.type === "splitter") {
      [-1, 1].forEach(d => {
        const m = spawnEnemy("mini", enemy.x + d * 22, enemy.y);
        m.vx = d * 40;
        m.baseX = m.x;
      });
      addFloatingText(enemy.x, enemy.y + 22, t("game.splitterPop"), "#fdba74", 13);
    }
  }

  // สุ่มดรอป Power-Up แคปซูล (การันตีเมื่อปราบบอส)
  if (enemy.type !== "mini") {
    maybeDropPowerUp(enemy);
  }
  if (mpActive && mpRoomData && mpRoomData.mpType === "coop") {
    mpReportCoopKill(pts);
  }

  // Legendary: Nova Core ระเบิดเป็นวง
  if (state.nova > 0 && depth < 3) {
    const radius = 70 + state.nova * 30;
    state.zaps.push({ kind: "ring", x: enemy.x, y: enemy.y, max: radius, life: 0.35 });
    state.enemies
      .filter(o => Math.hypot(o.x - enemy.x, o.y - enemy.y) <= radius + o.radius)
      .forEach(o => damageEnemy(o, 1, depth + 1));
  }

  // Legendary: Ricochet Arc (โหมดปกติ) สายฟ้าเด้งเมื่อศัตรูตาย
  if (state.mode === "normal" && state.ricochet > depth) {
    const next = nearestEnemy(enemy.x, enemy.y, null);
    if (next) {
      state.zaps.push({ kind: "zap", x1: enemy.x, y1: enemy.y, x2: next.x, y2: next.y, life: 0.3 });
      damageEnemy(next, 1, depth + 1);
    }
  }

  if (enemy.isBoss || (state.enemies.length === 0 && state.aliensToSpawn <= 0)) {
    openPerkModal();
  }
  updateHUD();
}

// =========================================================================
// ระบบ POWER-UP DROP (แบบ A: แตะเก็บ / ยิงโดน / ตกถึงป้อมเก็บอัตโนมัติ)
// =========================================================================
const POWERUP_DEFS = {
  bullet_time:  { icon: "⏳", tag: "SLOW",      color: "#a5b4fc", glow: "rgba(99, 102, 241, 0.28)",  label: "BULLET TIME 6s",  dur: 6,  w: 22 },
  double_money: { icon: "🪙", tag: "x2 $",      color: "#fbbf24", glow: "rgba(251, 191, 36, 0.28)",  label: "x2 MONEY 10s",    dur: 10, w: 20 },
  overdrive:    { icon: "♾️", tag: "OVERDRIVE", color: "#fb923c", glow: "rgba(251, 146, 60, 0.32)",  label: "OVERDRIVE 7s!",   dur: 7,  w: 18 },
  double_score: { icon: "⭐", tag: "x2 PTS",    color: "#fde047", glow: "rgba(253, 224, 71, 0.26)",  label: "x2 SCORE 8s",     dur: 8,  w: 16 },
  overcharge:   { icon: "🔱", tag: "LV.3",      color: "#22d3ee", glow: "rgba(34, 211, 238, 0.28)",  label: "OVERCHARGE 8s",   dur: 8,  w: 14 },
  shockwave:    { icon: "🌊", tag: "PUSH",      color: "#38bdf8", glow: "rgba(56, 189, 248, 0.28)",  label: "SHOCKWAVE!",      dur: 0,  w: 14 },
  shield:       { icon: "🛡️", tag: "SHIELD",    color: "#67e8f9", glow: "rgba(103, 232, 249, 0.28)", label: "SHIELD ON!",      dur: 0,  w: 14 },
  repair:       { icon: "❤️", tag: "+1 HP",     color: "#fb7185", glow: "rgba(251, 113, 133, 0.30)", label: "REPAIR +1 HP!",   dur: 0,  w: 8  },
  skill_crate:  { icon: "🎒", tag: "+SKILL",    color: "#c084fc", glow: "rgba(192, 132, 252, 0.28)", label: "+1 SKILL!",       dur: 0,  w: 8  }
};

function maybeDropPowerUp(enemy) {
  if (state.powerUps.length >= 3 && !enemy.isBoss) return;
  const dropChance = enemy.isBoss ? 1.0 : (
    selectedDifficulty === "easy" ? 0.24 :
    selectedDifficulty === "hard" ? 0.14 : 0.18
  );
  const lowHpBoost = state.lives <= 1 ? 0.1 : 0;
  if (Math.random() > Math.min(1, dropChance + lowHpBoost)) return;

  const entries = Object.entries(POWERUP_DEFS).map(([key, def]) => {
    let w = def.w;
    if (state.lives <= 2 && (key === "repair" || key === "bullet_time" || key === "shockwave")) w *= 2;
    if (state.lives >= state.maxLives && key === "repair") w = 0;
    return [key, w];
  });
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let r = Math.random() * total;
  let picked = "bullet_time";
  for (const [k, w] of entries) {
    r -= w;
    if (r <= 0) { picked = k; break; }
  }
  const x = Math.max(36, Math.min(canvasW - 36, enemy.x));
  const y = Math.max(40, Math.min(canvasH - 120, enemy.y));
  state.powerUps.push({
    type: picked,
    x,
    baseX: x,
    y,
    vy: enemy.isBoss ? 42 : 48,
    radius: 17,
    phase: Math.random() * Math.PI * 2
  });
}

function activatePowerUp(type, x, y) {
  const def = POWERUP_DEFS[type];
  if (!def) return;
  state.runPowerUps = (state.runPowerUps || 0) + 1;
  if (state.runPowerUps >= 5) unlockAchievement("power_collector");
  sfx.powerUp();
  addParticles(x, y, def.color, 20, 1.15);

  switch (type) {
    case "bullet_time":
      state.bulletTimeTimer = Math.min(18, state.bulletTimeTimer + def.dur);
      addFloatingText(x, y - 14, `⏳ ${def.label}`, def.color, 16);
      break;
    case "double_money":
      state.doubleMoneyTimer = Math.min(25, state.doubleMoneyTimer + def.dur);
      addFloatingText(x, y - 14, `🪙 ${def.label}`, def.color, 16);
      break;
    case "overdrive":
      state.overdriveTimer = Math.min(18, state.overdriveTimer + def.dur);
      state.ammo = state.maxAmmo;
      triggerShake(5, 0.16);
      addFloatingText(x, y - 14, state.mode === "reload" ? t("game.overdriveReload") : t("game.overdriveNormal"), def.color, 16);
      break;
    case "double_score":
      state.doubleScoreTimer = Math.min(20, state.doubleScoreTimer + def.dur);
      addFloatingText(x, y - 14, `⭐ ${def.label}`, def.color, 16);
      break;
    case "overcharge":
      state.overchargeTimer = Math.min(20, state.overchargeTimer + def.dur);
      addFloatingText(x, y - 14, `🔱 ${def.label}`, def.color, 16);
      break;
    case "shockwave": {
      const push = Math.max(120, canvasH * 0.36);
      state.enemies.forEach(e => {
        if (!e.isBoss) e.y = Math.max(36, e.y - push);
      });
      state.enemyShots = [];
      state.zaps.push({ kind: "ring", x: canvasW / 2, y: canvasH - 64, max: Math.max(canvasW, canvasH) * 0.7, life: 0.45 });
      triggerShake(7, 0.22);
      addFloatingText(canvasW / 2, canvasH * 0.45, "🌊 SHOCKWAVE!", def.color, 20);
      break;
    }
    case "shield":
      if (!state.shieldActive) {
        state.shieldActive = true;
        if (mpActive && mpRoomData && mpRoomData.mpType === "coop") mpSetCoopShield(true);
        addFloatingText(x, y - 14, mpActive && mpRoomData?.mpType === "coop" ? "🛡️ TEAM SHIELD!" : "🛡️ SHIELD ON!", def.color, 16);
      } else {
        state.score += 150;
        if (state.mode === "reload") state.ammo = state.maxAmmo;
        addFloatingText(x, y - 14, state.mode === "reload" ? "🛡️ FULL AMMO +150" : "🛡️ BONUS +150", def.color, 15);
      }
      break;
    case "repair":
      if (state.lives < state.maxLives) {
        state.lives++;
        if (mpActive && mpRoomData && mpRoomData.mpType === "coop") mpAdjustCoopHp(1);
        addFloatingText(x, y - 14, mpActive && mpRoomData?.mpType === "coop" ? "❤️ TEAM +1 HP!" : "❤️ +1 HP!", def.color, 17);
      } else {
        state.score += 150;
        addFloatingText(x, y - 14, "❤️ HP MAX +150", def.color, 15);
      }
      break;
    case "skill_crate":
      if (state.freezeCharges <= state.empCharges) {
        state.freezeCharges = Math.min(5, state.freezeCharges + 1);
        addFloatingText(x, y - 14, "❄️ +1 FREEZE!", "#7dd3fc", 16);
      } else {
        state.empCharges = Math.min(6, state.empCharges + 1);
        addFloatingText(x, y - 14, "💥 +1 EMP!", "#fbbf24", 16);
      }
      break;
  }
  updateHUD();
}


// =========================================================================
// สกิลพิเศษ (TIME FREEZE & EMP BLAST)
// =========================================================================
function useHintSkill() {
  if (!state.running || state.modalOpen || state.paused || (state.hintCharges || 0) <= 0) return;
  const q = state.mode === "reload" ? state.reloadQ : getLockedEnemy()?.question;
  if (!q || !q.choices || state.hintEliminated.length >= 2) return;
  const wrongIdxs = [];
  q.choices.forEach((c, idx) => {
    if (c !== q.answer && !state.hintEliminated.includes(idx)) wrongIdxs.push(idx);
  });
  const picked = shuffleArray(wrongIdxs).slice(0, 2);
  if (picked.length === 0) return;
  state.hintCharges--;
  state.hintEliminated = state.hintEliminated.concat(picked);
  sfx.upgrade();
  addFloatingText(canvasW / 2, canvasH * 0.65, t("game.hintUsed"), "#6ee7b7", 17);
  if (state.mode === "reload") renderReloadUI();
  else updateTargetUI();
}

function useLaserSkill() {
  if (!state.running || state.modalOpen || state.paused || (state.laserCharges || 0) <= 0) return;
  if (state.enemies.length === 0) return;
  state.laserCharges--;
  state.laserBeamTimer = 0.45;
  state.enemyShots = [];
  sfx.bossDefeat();
  triggerShake(10, 0.28);
  const dmg = state.overdriveTimer > 0 ? 2 : 1;
  const targets = [...state.enemies];
  targets.forEach(e => {
    addParticles(e.x, e.y, "#e879f9", 14, 1.0);
    damageEnemy(e, dmg, 0);
  });
  addFloatingText(canvasW / 2, canvasH * 0.42, `⚡ LASER SWEEP! -${dmg} HP`, "#f0abfc", 20);
  updateHUD();
  updateTargetUI();
}

function useFreezeSkill() {
  if (!state.running || state.modalOpen || state.paused || state.freezeCharges <= 0 || state.freezeTimer > 0) return;
  state.freezeCharges--;
  state.freezeTimer = 4.0;
  sfx.shieldBlock();
  addFloatingText(canvasW / 2, canvasH * 0.45, "❄️ TIME FREEZE 4s!", "#7dd3fc", 22);
  updateHUD();
}

function useEmpSkill() {
  if (!state.running || state.modalOpen || state.paused || state.empCharges <= 0) return;
  const target = getLockedEnemy();
  if (!target) return;
  state.empCharges--;
  sfx.bossDefeat();
  triggerShake(9, 0.25);
  addParticles(target.x, target.y, "#fbbf24", 36, 1.5);

  if (target.isBoss) {
    target.shieldTimer = 0; // EMP ทะลุโล่บอส
    addFloatingText(target.x, target.y - 20, t("game.empPierce"), "#fbbf24", 18);
    const killed = damageEnemy(target, 2);
    if (!killed) {
      target.question = pickQuestion(true);
      target.chargeTimer = target.chargeMax;
    }
  } else {
    addFloatingText(target.x, target.y - 10, "💥 EMP BLAST!", "#fbbf24", 18);
    damageEnemy(target, 99);
  }
  updateHUD();
  updateTargetUI();
}

