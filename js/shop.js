// =========================================================================
// เหรียญ & ร้านค้าอัปเกรดถาวร (META PROGRESSION — บันทึกใน localStorage)
// =========================================================================
const META_KEY = "tense_defender_meta_v1";
function loadMeta() {
  try {
    const m = JSON.parse(localStorage.getItem(META_KEY));
    if (m && typeof m === "object") {
      return {
        coins: m.coins || 0,
        upgrades: m.upgrades || {},
        skins: Object.assign({ classic: true }, m.skins || {}),
        activeSkin: m.activeSkin || "classic",
        achievements: m.achievements || {},
        stats: Object.assign({ totalKills: 0, bossKills: 0, mpPlayed: 0, vsWins: 0 }, m.stats || {})
      };
    }
  } catch {}
  return {
    coins: 0,
    upgrades: {},
    skins: { classic: true },
    activeSkin: "classic",
    achievements: {},
    stats: { totalKills: 0, bossKills: 0, mpPlayed: 0, vsWins: 0 }
  };
}
let meta = loadMeta();
function saveMeta() {
  try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch {}
}
function upLv(id) { return meta.upgrades[id] || 0; }

// สกินป้อมปืน (Turret Skins)
const TURRET_SKINS = [
  { id: "classic", name: "Classic Cyan",    desc: "ป้อมปราการสีฟ้านีออนมาตรฐาน",   cost: 0,   base: "#1e293b", trim: "#22d3ee", barrel: "#0ea5e9", lv3: "#fbbf24", muzzle: "rgba(254, 240, 138, 0.9)" },
  { id: "solar",   name: "Solar Flare",     desc: "พลังงานดวงอาทิตย์สีส้มร้อนแรง",  cost: 60,  base: "#2d1610", trim: "#fb923c", barrel: "#f97316", lv3: "#fde047", muzzle: "rgba(253, 186, 116, 0.95)" },
  { id: "emerald", name: "Emerald Matrix",  desc: "เกราะมรกตสายไซเบอร์",            cost: 90,  base: "#0c241b", trim: "#34d399", barrel: "#10b981", lv3: "#a7f3d0", muzzle: "rgba(110, 231, 183, 0.95)" },
  { id: "cosmic",  name: "Cosmic Void",     desc: "ป้อมม่วงอวกาศเรืองแสง",          cost: 120, base: "#1e1233", trim: "#c084fc", barrel: "#a855f7", lv3: "#f472b6", muzzle: "rgba(232, 121, 249, 0.95)" },
  { id: "gold",    name: "Golden Ace",      desc: "รุ่นพิเศษทองคำสำหรับมือโปร",     cost: 200, base: "#2b2108", trim: "#fbbf24", barrel: "#eab308", lv3: "#fef08a", muzzle: "rgba(254, 249, 195, 0.98)" }
];
function getTurretSkin() {
  return TURRET_SKINS.find(s => s.id === meta.activeSkin) || TURRET_SKINS[0];
}

// รางวัลความสำเร็จ (Achievements)
const ACHIEVEMENTS = [
  { id: "first_win",       icon: "🎯", name: "ก้าวแรกนักรบ",      desc: "กำจัดเอเลี่ยนสะสมครบ 10 ตัว",            reward: 15 },
  { id: "combo_10",        icon: "🔥", name: "แม่นราวกับจับวาง",   desc: "ทำ Combo ต่อเนื่องถึง x10",               reward: 25 },
  { id: "wave_5",          icon: "👾", name: "ผู้พิชิตเวฟ 5",      desc: "เอาชีวิตรอดไปถึง Wave 5",                 reward: 30 },
  { id: "boss_slayer",     icon: "🏆", name: "นักล่าบอส",          desc: "ปราบยานแม่บอสได้ 1 ตัว",                  reward: 40 },
  { id: "power_collector", icon: "⚡", name: "นักสะสมบัฟ",         desc: "เก็บ Power-Up 5 ชิ้นในรอบเดียว",          reward: 25 },
  { id: "sharp_shooter",   icon: "🎓", name: "เทพไวยากรณ์",        desc: "จบเกมแม่นยำ ≥ 90% (ตอบ ≥ 10 ข้อ)",       reward: 35 },
  { id: "mp_player",       icon: "🤝", name: "สายลุยเป็นทีม",      desc: "เล่นโหมดออนไลน์ (Versus/Co-op) 1 รอบ",    reward: 25 },
  { id: "vs_winner",       icon: "👑", name: "ราชาผู้รอดชีวิต",    desc: "ชนะโหมด Versus 1 ครั้ง",                  reward: 50 }
];

let achToastTimer = null;
function unlockAchievement(id) {
  if (meta.achievements[id]) return;
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (!ach) return;
  meta.achievements[id] = true;
  meta.coins += ach.reward;
  saveMeta();
  refreshCoinLabels();
  updateAchBadge();
  const toast = document.getElementById("achToast");
  if (toast) {
    document.getElementById("achToastIcon").textContent = ach.icon;
    document.getElementById("achToastText").textContent = `${ach.name} (+${ach.reward} 🪙)`;
    toast.classList.remove("hidden");
    if (achToastTimer) clearTimeout(achToastTimer);
    achToastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
  }
  sfx.powerUp();
}

function updateAchBadge() {
  const el = document.getElementById("achCountBadge");
  if (el) el.textContent = `${Object.keys(meta.achievements || {}).length}/${ACHIEVEMENTS.length}`;
}

// รายการอัปเกรดถาวร (ราคา = cost x (เลเวลถัดไป))
const SHOP_ITEMS = [
  { id: "hp",     icon: "❤️", name: "เกราะฐานเสริม",    desc: "เริ่มเกมด้วยหัวใจ +1",                     max: 3, cost: 40 },
  { id: "ammo",   icon: "🔫", name: "แม็กกาซีนใหญ่",    desc: "กระสุนสูงสุด +2 (โหมด Reload)",            max: 3, cost: 30 },
  { id: "shield", icon: "🛡️", name: "โล่เริ่มเกม",       desc: "เริ่มทุกรอบพร้อมโล่ป้องกัน",                max: 1, cost: 60 },
  { id: "skills", icon: "❄️", name: "คลังสกิล",          desc: "เริ่มเกมด้วย ❄️ Freeze และ 💥 EMP +1",       max: 2, cost: 50 },
  { id: "coin",   icon: "🪙", name: "นักสะสม",           desc: "ได้เหรียญเพิ่ม +25%",                       max: 3, cost: 40 },
  { id: "reroll", icon: "🎲", name: "สุ่ม Perk ใหม่",     desc: "สุ่มการ์ด Perk ใหม่ได้ +1 ครั้งต่อรอบ",      max: 3, cost: 35 },
  { id: "luck",   icon: "🍀", name: "ดวงตำนาน",          desc: "โอกาสเจอ Perk Legendary +5%",               max: 3, cost: 60 }
];

const hudCoins = document.getElementById("hudCoins");
const shopModal = document.getElementById("shopModal");
const shopGrid = document.getElementById("shopGrid");
const shopCoinsEl = document.getElementById("shopCoins");
const perkRerollBtn = document.getElementById("perkRerollBtn");
const perkCoinsEl = document.getElementById("perkCoins");
let currentShopTab = "upgrades";

function addCoins(n) {
  const moneyBuff = state.doubleMoneyTimer > 0 ? 2 : 1;
  const amt = n * (state.coinMult || 1) * moneyBuff + (state.coinFrac || 0);
  const whole = Math.floor(amt);
  state.coinFrac = amt - whole;
  if (whole <= 0) return;
  meta.coins += whole;
  state.runCoins = (state.runCoins || 0) + whole;
  saveMeta();
  hudCoins.textContent = meta.coins;
}

function shopCost(item) { return item.cost * (upLv(item.id) + 1); }

function refreshCoinLabels() {
  document.getElementById("homeCoins").textContent = meta.coins;
  hudCoins.textContent = meta.coins;
  perkCoinsEl.textContent = meta.coins;
  updateAchBadge();
}

function renderShop() {
  shopCoinsEl.textContent = meta.coins;
  updateAchBadge();
  document.querySelectorAll(".shop-tab").forEach(btn => {
    const active = btn.dataset.shoptab === currentShopTab;
    btn.className = active
      ? "shop-tab flex-1 py-2 rounded-xl text-xs font-black border cursor-pointer bg-amber-500/25 border-amber-400 text-amber-200"
      : "shop-tab flex-1 py-2 rounded-xl text-xs font-black border cursor-pointer bg-slate-800 border-slate-700 text-slate-300";
  });
  const sub = document.getElementById("shopSubtitle");
  shopGrid.innerHTML = "";

  if (currentShopTab === "skins") {
    if (sub) sub.textContent = "แต่งสีป้อมปืนด้วยเหรียญที่สะสม — สกินที่เลือกจะแสดงผลทันทีในเกม!";
    TURRET_SKINS.forEach(skin => {
      const owned = !!meta.skins[skin.id];
      const equipped = meta.activeSkin === skin.id;
      const can = !owned && meta.coins >= skin.cost;
      const btnText = equipped ? "กำลังใช้งาน ✓" : (owned ? "สวมใส่" : `🪙 ${skin.cost}`);
      const btnClass = equipped
        ? "bg-emerald-500/25 text-emerald-300 border border-emerald-400/50"
        : owned
          ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
          : can
            ? "bg-amber-400 text-slate-900 hover:bg-amber-300 cursor-pointer"
            : "bg-slate-700 text-slate-400 cursor-not-allowed";
      const card = document.createElement("div");
      card.className = `rounded-2xl p-3 border bg-slate-800/80 ${equipped ? "border-emerald-400/70" : "border-slate-700"} flex items-center justify-between gap-2`;
      card.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-10 h-10 rounded-full shrink-0 border-2 flex items-center justify-center" style="background:${skin.base};border-color:${skin.trim}">
            <div class="w-5 h-2 rounded-sm" style="background:${skin.barrel}"></div>
          </div>
          <div class="min-w-0">
            <div class="font-black text-white text-sm truncate">${skin.name}</div>
            <div class="text-[11px] text-slate-400 truncate">${skin.desc}</div>
          </div>
        </div>
        <button type="button" class="skin-btn shrink-0 px-3 py-1.5 rounded-xl text-xs font-black ${btnClass}" ${(!owned && !can) || equipped ? "disabled" : ""}>${btnText}</button>`;
      card.querySelector(".skin-btn").addEventListener("click", () => {
        if (owned) {
          meta.activeSkin = skin.id;
        } else if (meta.coins >= skin.cost) {
          meta.coins -= skin.cost;
          meta.skins[skin.id] = true;
          meta.activeSkin = skin.id;
        } else {
          return;
        }
        saveMeta();
        sfx.upgrade();
        renderShop();
        refreshCoinLabels();
      });
      shopGrid.appendChild(card);
    });
    return;
  }

  if (currentShopTab === "achievements") {
    if (sub) sub.textContent = "ปลดล็อกรางวัลเพื่อรับเหรียญโบนัสอัตโนมัติ!";
    ACHIEVEMENTS.forEach(ach => {
      const done = !!meta.achievements[ach.id];
      const card = document.createElement("div");
      card.className = `rounded-2xl p-3 border flex items-center justify-between gap-2 ${done ? "bg-amber-500/10 border-amber-400/60" : "bg-slate-800/60 border-slate-700/80 opacity-80"}`;
      card.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-2xl ${done ? "" : "grayscale"}">${ach.icon}</span>
          <div class="min-w-0">
            <div class="font-black text-sm ${done ? "text-amber-200" : "text-slate-200"}">${ach.name}</div>
            <div class="text-[11px] text-slate-400">${ach.desc}</div>
          </div>
        </div>
        <span class="shrink-0 px-2 py-1 rounded-lg text-[11px] font-black ${done ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : "bg-slate-900 text-amber-300 border border-slate-700"}">${done ? "✓ แล้ว" : `+${ach.reward} 🪙`}</span>`;
      shopGrid.appendChild(card);
    });
    return;
  }

  if (sub) sub.textContent = "เก็บเหรียญจากการตอบถูก (+1), เคลียร์เวฟ (+2) และปราบบอส (+10) • อัปเกรดเป็นของถาวร";
  SHOP_ITEMS.forEach(item => {
    const lv = upLv(item.id);
    const maxed = lv >= item.max;
    const cost = shopCost(item);
    const can = !maxed && meta.coins >= cost;
    const pips = Array.from({ length: item.max }, (_, k) =>
      `<span class="inline-block w-4 h-1.5 rounded-full ${k < lv ? "bg-amber-400" : "bg-slate-600"}"></span>`).join("");
    const btnClass = maxed
      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
      : can ? "bg-amber-400 text-slate-900 hover:bg-amber-300 cursor-pointer" : "bg-slate-700 text-slate-400 cursor-not-allowed";
    const card = document.createElement("div");
    card.className = "rounded-2xl p-3 border bg-slate-800/80 border-slate-700 flex flex-col gap-2";
    card.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="text-2xl">${item.icon}</span>
        <div class="min-w-0">
          <div class="font-black text-white text-sm">${item.name} <span class="text-[11px] text-slate-400">Lv.${lv}/${item.max}</span></div>
          <div class="text-[11px] text-slate-400">${item.desc}</div>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <div class="flex gap-1">${pips}</div>
        <button type="button" class="shop-buy px-3 py-1.5 rounded-xl text-xs font-black ${btnClass}" ${can ? "" : "disabled"}>${maxed ? "MAX" : `🪙 ${cost}`}</button>
      </div>`;
    card.querySelector(".shop-buy").addEventListener("click", () => buyUpgrade(item));
    shopGrid.appendChild(card);
  });
}

function buyUpgrade(item) {
  const lv = upLv(item.id);
  if (lv >= item.max) return;
  const cost = shopCost(item);
  if (meta.coins < cost) return;
  meta.coins -= cost;
  meta.upgrades[item.id] = lv + 1;
  saveMeta();
  sfx.upgrade();
  renderShop();
  refreshCoinLabels();
}

function openShop() {
  renderShop();
  shopModal.classList.remove("hidden");
}

function closeShop() {
  shopModal.classList.add("hidden");
  refreshCoinLabels();
}

