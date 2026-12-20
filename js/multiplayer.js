// =========================================================================
// ระบบเล่นหลายคนออนไลน์ (MULTIPLAYER: VERSUS & CO-OP — FIREBASE FIRESTORE)
// =========================================================================
registerI18n(
  {
    "mp.errPermission":
      "⚠️ <strong>ยังไม่ได้อัปเดตสิทธิ์ Firestore Rules สำหรับห้องเล่นหลายคน</strong><br>" +
      "กรุณานำไฟล์ <code>firestore.rules</code> ล่าสุดจาก GitHub ไปวางและกด <strong>Publish</strong> ใน Firebase Console → Firestore Database → Rules แล้วลองใหม่อีกครั้งครับ",
    "mp.errConn": "⚠️ เชื่อมต่อห้องไม่สำเร็จ: {msg}",
    "mp.errRetry": "กรุณาลองใหม่",
    "mp.errNoFirebase": "⚠️ ไม่สามารถเชื่อมต่อ Firebase ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วรีเฟรชหน้า",
    "mp.errBadCode": "⚠️ กรุณากรอกรหัสห้องให้ถูกต้อง (เช่น K7M4P)",
    "mp.errNotFound": "⚠️ ไม่พบห้องรหัส <strong>{code}</strong> — ตรวจสอบรหัสกับเพื่อนอีกครั้ง",
    "mp.errAlreadyStarted": "⚠️ ห้องนี้เริ่มเกมไปแล้ว กรุณาสร้างห้องใหม่หรือรอจบรอบ",
    "mp.errFull": "⚠️ ห้องนี้เต็มแล้ว (สูงสุด 4 คน)",

    "mp.modeReloadFull": "🔫 โหมด Reload",
    "mp.modeNormalFull": "🎯 โหมดปกติ",
    "mp.modeReloadShort": "🔫 Reload",
    "mp.modeNormalShort": "🎯 ปกติ",
    "mp.typeCoop": "🤝 Co-op",
    "mp.typeVersus": "⚔️ Versus (เอาชีวิตรอด)",
    "mp.tenseMixed": "รวมทุก Tense",
    "mp.setupSummary": "{mode} • {tense} • ระดับ{diff}",
    "mp.roomMeta": "{type} • {mode} • {tense} • ระดับ{diff}",

    "mp.you": "(คุณ)",
    "mp.ready": "● พร้อม",
    "mp.startReady": "🚀 เริ่มเกมเลย! ({count} คน)",
    "mp.startWait": "⏳ รอเพื่อนเข้าห้อง (เริ่มเดี่ยวทดลองได้)",

    "mp.coopBaseDown": "💔 ฐานทีมแตกแล้ว!",
    "mp.lastSurvivor": "คุณเป็นผู้รอดชีวิตคนสุดท้าย!",
    "mp.sentAttack": "⚔️ ส่งเอเลี่ยนป่วน!",
    "mp.rivalAttack": "⚠️ {name} ส่งเอเลี่ยนป่วนมา!",
    "mp.hudCoopKills": "🤝 ทีมฆ่า {kills}",

    "mp.summaryCoopTitle": "🤝 สรุปผลงานทีม Co-op",
    "mp.summaryCoopStatus": "กำจัดรวม {kills} ตัว • คะแนนทีม {score}",
    "mp.summaryVersusTitle": "⚔️ ผลการแข่งขันเอาชีวิตรอด (Versus)",
    "mp.summaryWaiting": "⏳ กำลังรอ {count} คนที่ยังรอด...",
    "mp.summaryYouWin": "🏆 คุณชนะ!",
    "mp.summaryWinner": "🏆 ผู้ชนะ: {name}",
    "mp.alive": "● ยังรอด",
    "mp.eliminated": "💀 ตกรอบ"
  },
  {
    "mp.errPermission":
      "⚠️ <strong>Firestore Rules not yet updated for multiplayer rooms</strong><br>" +
      "Please paste the latest <code>firestore.rules</code> from GitHub and click <strong>Publish</strong> in Firebase Console → Firestore Database → Rules, then try again.",
    "mp.errConn": "⚠️ Failed to connect to room: {msg}",
    "mp.errRetry": "Please try again",
    "mp.errNoFirebase": "⚠️ Unable to connect to Firebase. Please check your internet connection and refresh the page.",
    "mp.errBadCode": "⚠️ Please enter a valid room code (e.g. K7M4P)",
    "mp.errNotFound": "⚠️ Room <strong>{code}</strong> not found — please double-check the code with your friend.",
    "mp.errAlreadyStarted": "⚠️ This room has already started. Create a new room or wait for the match to end.",
    "mp.errFull": "⚠️ This room is full (max 4 players).",

    "mp.modeReloadFull": "🔫 Reload Mode",
    "mp.modeNormalFull": "🎯 Normal Mode",
    "mp.modeReloadShort": "🔫 Reload",
    "mp.modeNormalShort": "🎯 Normal",
    "mp.typeCoop": "🤝 Co-op",
    "mp.typeVersus": "⚔️ Versus (Survival)",
    "mp.tenseMixed": "All Tenses",
    "mp.setupSummary": "{mode} • {tense} • {diff}",
    "mp.roomMeta": "{type} • {mode} • {tense} • {diff}",

    "mp.you": "(You)",
    "mp.ready": "● Ready",
    "mp.startReady": "🚀 Start Match! ({count} players)",
    "mp.startWait": "⏳ Waiting for friends (can test solo)",

    "mp.coopBaseDown": "💔 Team base destroyed!",
    "mp.lastSurvivor": "You are the last survivor!",
    "mp.sentAttack": "⚔️ Hazard sent!",
    "mp.rivalAttack": "⚠️ {name} sent a hazard!",
    "mp.hudCoopKills": "🤝 Team kills {kills}",

    "mp.summaryCoopTitle": "🤝 Co-op Team Summary",
    "mp.summaryCoopStatus": "Total defeated: {kills} • Team score: {score}",
    "mp.summaryVersusTitle": "⚔️ Versus Survival Results",
    "mp.summaryWaiting": "⏳ Waiting for {count} surviving player(s)...",
    "mp.summaryYouWin": "🏆 You Win!",
    "mp.summaryWinner": "🏆 Winner: {name}",
    "mp.alive": "● Alive",
    "mp.eliminated": "💀 Out"
  }
);

const mpErrorBox = document.getElementById("mpErrorBox");
const mpLobbyForm = document.getElementById("mpLobbyForm");
const mpLobbyWaiting = document.getElementById("mpLobbyWaiting");
const mpNameInput = document.getElementById("mpNameInput");
const mpJoinCodeInput = document.getElementById("mpJoinCodeInput");
const mpRoomCodeText = document.getElementById("mpRoomCodeText");
const mpRoomMetaText = document.getElementById("mpRoomMetaText");
const mpPlayerCountText = document.getElementById("mpPlayerCountText");
const mpPlayersList = document.getElementById("mpPlayersList");
const mpStartMatchBtn = document.getElementById("mpStartMatchBtn");
const mpWaitGuestMsg = document.getElementById("mpWaitGuestMsg");

function showMpError(msg) {
  if (!mpErrorBox) return;
  if (!msg) {
    mpErrorBox.classList.add("hidden");
    mpErrorBox.textContent = "";
    return;
  }
  mpErrorBox.innerHTML = msg;
  mpErrorBox.classList.remove("hidden");
}

function handleMpFirestoreError(err) {
  console.error("MP Firestore error:", err);
  const code = err?.code || "";
  if (code === "permission-denied") {
    showMpError(t("mp.errPermission"));
  } else {
    showMpError(t("mp.errConn", { msg: escapeHtml(err?.message || t("mp.errRetry")) }));
  }
}

function getMpNickname() {
  const val = (mpNameInput?.value || "").trim().slice(0, 16);
  if (val) {
    savePlayerName(val);
    return val;
  }
  const saved = (getSavedPlayerName() || "").trim().slice(0, 16);
  if (saved) return saved;
  return "Player-" + Math.floor(100 + Math.random() * 900);
}

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function updateMpSetupSummary() {
  const el = document.getElementById("mpSetupSummary");
  if (!el) return;
  const modeLbl = selectedMode === "reload" ? t("mp.modeReloadFull") : t("mp.modeNormalFull");
  const tenseLbl = selectedTense === "mixed" ? t("mp.tenseMixed") : (TENSE_BANK[selectedTense]?.label || selectedTense);
  const diffLbl = getDifficultyLabel(selectedDifficulty);
  el.textContent = t("mp.setupSummary", { mode: modeLbl, tense: tenseLbl, diff: diffLbl });
}

function mpBuildMyPlayerDoc(isHost, overrides = {}) {
  const acc = state.totalShots > 0 ? Math.round((state.correctShots / state.totalShots) * 100) : 0;
  const alive = overrides.alive !== undefined ? overrides.alive : (state.running ? state.lives > 0 : true);
  return {
    id: myPlayerId,
    name: getMpNickname(),
    isHost: !!isHost,
    alive,
    hp: Math.max(0, Math.min(40, Math.round(overrides.hp !== undefined ? overrides.hp : (state.running ? state.lives : DIFFICULTY_CONFIG[selectedDifficulty].lives)))),
    maxHp: Math.max(1, Math.min(40, Math.round(state.running ? state.maxLives : DIFFICULTY_CONFIG[selectedDifficulty].lives))),
    wave: Math.max(1, Math.min(999, Math.round(state.running ? state.wave : 1))),
    score: Math.max(0, Math.min(10000000, Math.round(state.running ? state.score : 0))),
    combo: Math.max(0, Math.min(9999, Math.round(state.running ? state.combo : 0))),
    accuracy: Math.max(0, Math.min(100, acc)),
    defeated: Math.max(0, Math.min(100000, Math.round(state.running ? state.defeatedCount : 0))),
    survivalSec: Math.max(0, Math.min(86400, Math.round((state.running || mpFinishedMatch ? (state.survivalSec || 0) : 0) * 10) / 10)),
    sentAttack: Math.max(0, Math.min(1000, Math.round(mpSentAttack))),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };
}

async function mpCreateRoom() {
  showMpError("");
  if (!fbDb) {
    showMpError(t("mp.errNoFirebase"));
    return;
  }
  const code = generateRoomCode();
  const baseHp = DIFFICULTY_CONFIG[selectedDifficulty].lives;
  const seed = Math.floor(1 + Math.random() * 2000000000);
  const roomDoc = {
    code,
    hostId: myPlayerId,
    mpType: selectedMpType,
    mode: selectedMode,
    tense: selectedTense,
    difficulty: selectedDifficulty,
    seed,
    status: "waiting",
    startedAtMs: 0,
    coopHp: baseHp + 2,
    coopMaxHp: baseHp + 2,
    coopWave: 1,
    coopScore: 0,
    coopKills: 0,
    coopShield: false,
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  try {
    await fbDb.collection("rooms").doc(code).set(roomDoc);
    await fbDb.collection("rooms").doc(code).collection("players").doc(myPlayerId).set(mpBuildMyPlayerDoc(true, { alive: true, hp: baseHp, score: 0 }));
    mpRoomCode = code;
    mpRoomData = roomDoc;
    mpAttachRoomListeners(code);
    mpShowWaitingRoom();
  } catch (err) {
    handleMpFirestoreError(err);
  }
}

async function mpJoinRoom() {
  showMpError("");
  if (!fbDb) {
    showMpError(t("mp.errNoFirebase"));
    return;
  }
  const code = (mpJoinCodeInput?.value || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length < 4) {
    showMpError(t("mp.errBadCode"));
    return;
  }
  try {
    const snap = await fbDb.collection("rooms").doc(code).get();
    if (!snap.exists) {
      showMpError(t("mp.errNotFound", { code: escapeHtml(code) }));
      return;
    }
    const data = snap.data();
    if (data.status !== "waiting") {
      showMpError(t("mp.errAlreadyStarted"));
      return;
    }
    const playersSnap = await fbDb.collection("rooms").doc(code).collection("players").get();
    if (playersSnap.size >= 4 && !playersSnap.docs.some(d => d.id === myPlayerId)) {
      showMpError(t("mp.errFull"));
      return;
    }
    const hpBase = DIFFICULTY_CONFIG[data.difficulty || "medium"].lives;
    await fbDb.collection("rooms").doc(code).collection("players").doc(myPlayerId).set(
      mpBuildMyPlayerDoc(data.hostId === myPlayerId, { alive: true, hp: hpBase })
    );
    mpRoomCode = code;
    mpRoomData = data;
    selectedMode = data.mode;
    selectedTense = data.tense;
    selectedDifficulty = data.difficulty;
    selectedMpType = data.mpType;
    mpAttachRoomListeners(code);
    mpShowWaitingRoom();
  } catch (err) {
    handleMpFirestoreError(err);
  }
}

function mpShowWaitingRoom() {
  if (mpLobbyForm) mpLobbyForm.classList.add("hidden");
  if (mpLobbyWaiting) mpLobbyWaiting.classList.remove("hidden");
  if (mpRoomCodeText) mpRoomCodeText.textContent = mpRoomCode || "-----";
  mpRenderWaitingRoom();
}

function mpShowLobbyForm() {
  if (mpLobbyWaiting) mpLobbyWaiting.classList.add("hidden");
  if (mpLobbyForm) mpLobbyForm.classList.remove("hidden");
  updateMpSetupSummary();
}

function mpDetachRoomListeners() {
  if (mpRoomUnsub) { mpRoomUnsub(); mpRoomUnsub = null; }
  if (mpPlayersUnsub) { mpPlayersUnsub(); mpPlayersUnsub = null; }
}

async function mpLeaveRoom(silent = false) {
  const code = mpRoomCode;
  mpDetachRoomListeners();
  mpActive = false;
  mpRng = null;
  mpRoomCode = null;
  mpRoomData = null;
  mpPlayers = [];
  mpFinishedMatch = false;
  if (mpLiveHud) mpLiveHud.classList.add("hidden");
  if (!silent) mpShowLobbyForm();
  if (fbDb && code) {
    try {
      await fbDb.collection("rooms").doc(code).collection("players").doc(myPlayerId).delete();
    } catch {}
  }
}

function mpAttachRoomListeners(code) {
  mpDetachRoomListeners();
  mpRoomUnsub = fbDb.collection("rooms").doc(code).onSnapshot(snap => {
    if (!snap.exists) return;
    const data = snap.data();
    const prevStatus = mpRoomData?.status;
    mpRoomData = data;

    // อัปเดต HP/Shield กลางสำหรับโหมด Co-op
    if (mpActive && data.mpType === "coop" && state.running) {
      if (data.coopHp !== state.lives || data.coopMaxHp !== state.maxLives || !!data.coopShield !== state.shieldActive) {
        state.lives = Math.max(0, data.coopHp);
        state.maxLives = Math.max(1, data.coopMaxHp);
        state.shieldActive = !!data.coopShield;
        updateHUD();
        if (state.lives <= 0 && !mpFinishedMatch) {
          addFloatingText(canvasW / 2, canvasH * 0.45, t("mp.coopBaseDown"), "#fb7185", 20);
          endGame(false);
        }
      }
    }

    // เริ่มเกมพร้อมกันเมื่อหัวหน้าห้องกด Start
    if (data.status === "playing" && prevStatus !== "playing" && !state.running) {
      mpFinishedMatch = false;
      startGame({
        isMp: true,
        mode: data.mode,
        tense: data.tense,
        difficulty: data.difficulty,
        seed: data.seed
      });
    } else if (data.status === "waiting") {
      if (prevStatus === "playing" && !state.running) {
        mpActive = false;
        mpFinishedMatch = false;
        showScreen("home", "lobby");
        mpShowWaitingRoom();
        mpSyncMyPlayer(true);
      } else {
        mpRenderWaitingRoom();
      }
    }
  }, handleMpFirestoreError);

  mpPlayersUnsub = fbDb.collection("rooms").doc(code).collection("players").onSnapshot(snap => {
    mpPlayers = snap.docs.map(d => d.data());
    mpPlayers.sort((a, b) => (b.isHost ? 1 : 0) - (a.isHost ? 1 : 0));

    if (!mpActive && (!mpRoomData || mpRoomData.status === "waiting")) {
      mpRenderWaitingRoom();
    }

    // เช็กเอเลี่ยนป่วนจากคู่แข่ง (Versus)
    if (mpActive && mpRoomData?.mpType === "versus" && state.running) {
      for (const p of mpPlayers) {
        if (p.id === myPlayerId) continue;
        const prevAtk = mpSeenAttacks[p.id];
        const curAtk = p.sentAttack || 0;
        if (prevAtk !== undefined && curAtk > prevAtk) {
          mpSpawnRivalAlien(p.name);
        }
        mpSeenAttacks[p.id] = curAtk;
      }

      // เช็กเป็นผู้รอดชีวิตคนสุดท้าย (Last Survivor Victory!)
      if (mpPlayers.length >= 2) {
        const aliveOthers = mpPlayers.filter(p => p.id !== myPlayerId && p.alive);
        if (aliveOthers.length === 0 && state.lives > 0 && !mpFinishedMatch) {
          sfx.bossDefeat();
          showBanner("🏆 VICTORY!", t("mp.lastSurvivor"), "#fde047", 2.0);
          endGame(true);
        }
      }
    }

    if (mpActive) mpRenderLiveHud();
    if (mpFinishedMatch) mpRenderSummaryPanel();
  }, handleMpFirestoreError);
}

function mpRenderWaitingRoom() {
  if (!mpRoomData) return;
  const typeLbl = mpRoomData.mpType === "coop" ? t("mp.typeCoop") : t("mp.typeVersus");
  const modeLbl = mpRoomData.mode === "reload" ? t("mp.modeReloadShort") : t("mp.modeNormalShort");
  const tenseLbl = mpRoomData.tense === "mixed" ? t("mp.tenseMixed") : (TENSE_BANK[mpRoomData.tense]?.label || mpRoomData.tense);
  const diffLbl = getDifficultyLabel(mpRoomData.difficulty);
  if (mpRoomMetaText) mpRoomMetaText.textContent = t("mp.roomMeta", { type: typeLbl, mode: modeLbl, tense: tenseLbl, diff: diffLbl });
  if (mpPlayerCountText) mpPlayerCountText.textContent = `${mpPlayers.length}/4`;

  if (mpPlayersList) {
    mpPlayersList.innerHTML = mpPlayers.map(p => `
      <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900 border ${p.id === myPlayerId ? "border-cyan-400/60" : "border-slate-800"}">
        <span class="font-bold text-sm text-white">${p.isHost ? "👑 " : "👤 "}${escapeHtml(p.name)} ${p.id === myPlayerId ? `<span class="text-[10px] text-cyan-300">${t("mp.you")}</span>` : ""}</span>
        <span class="text-xs font-bold text-emerald-300">${t("mp.ready")}</span>
      </div>
    `).join("");
  }

  const amHost = mpRoomData.hostId === myPlayerId;
  if (mpStartMatchBtn) {
    mpStartMatchBtn.classList.toggle("hidden", !amHost);
    const ready = mpPlayers.length >= 2;
    mpStartMatchBtn.textContent = ready
      ? t("mp.startReady", { count: mpPlayers.length })
      : t("mp.startWait");
  }
  if (mpWaitGuestMsg) mpWaitGuestMsg.classList.toggle("hidden", amHost);
}

async function mpStartMatch() {
  if (!fbDb || !mpRoomCode || !mpRoomData || mpRoomData.hostId !== myPlayerId) return;
  const baseHp = DIFFICULTY_CONFIG[mpRoomData.difficulty || "medium"].lives;
  const teamHp = Math.min(20, baseHp + Math.max(1, mpPlayers.length));
  try {
    await fbDb.collection("rooms").doc(mpRoomCode).update({
      status: "playing",
      startedAtMs: Date.now(),
      coopHp: teamHp,
      coopMaxHp: teamHp,
      coopWave: 1,
      coopScore: 0,
      coopKills: 0,
      coopShield: false,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    handleMpFirestoreError(err);
  }
}

async function mpRematch() {
  if (!fbDb || !mpRoomCode || !mpRoomData || mpRoomData.hostId !== myPlayerId) return;
  const baseHp = DIFFICULTY_CONFIG[mpRoomData.difficulty || "medium"].lives;
  const newSeed = Math.floor(1 + Math.random() * 2000000000);
  try {
    mpActive = false;
    mpFinishedMatch = false;
    await fbDb.collection("rooms").doc(mpRoomCode).update({
      status: "waiting",
      seed: newSeed,
      startedAtMs: 0,
      coopHp: baseHp + Math.max(1, mpPlayers.length),
      coopMaxHp: baseHp + Math.max(1, mpPlayers.length),
      coopWave: 1,
      coopScore: 0,
      coopKills: 0,
      coopShield: false,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    mpSentAttack = 0;
    await fbDb.collection("rooms").doc(mpRoomCode).collection("players").doc(myPlayerId).set(
      mpBuildMyPlayerDoc(true, { alive: true, hp: baseHp, score: 0 })
    );
    showScreen("home", "lobby");
    mpShowWaitingRoom();
  } catch (err) {
    handleMpFirestoreError(err);
  }
}

async function mpSyncMyPlayer(force = false, isVictory = false) {
  if (!fbDb || !mpRoomCode || !mpActive) return;
  if (mpSyncInFlight && !force) return;
  mpSyncInFlight = true;
  try {
    const amHost = mpRoomData?.hostId === myPlayerId;
    const alive = isVictory ? true : (state.running && state.lives > 0);
    await fbDb.collection("rooms").doc(mpRoomCode).collection("players").doc(myPlayerId).set(
      mpBuildMyPlayerDoc(amHost, { alive })
    );
  } catch (err) {
    console.warn("MP sync skipped:", err);
  } finally {
    mpSyncInFlight = false;
  }
}

function mpAdjustCoopHp(delta) {
  if (!fbDb || !mpRoomCode || !mpRoomData || mpRoomData.mpType !== "coop") return;
  const ref = fbDb.collection("rooms").doc(mpRoomCode);
  fbDb.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists) return;
    const d = snap.data();
    const nextHp = Math.max(0, Math.min(d.coopMaxHp || 10, (d.coopHp || 0) + delta));
    tx.update(ref, {
      coopHp: nextHp,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }).catch(err => console.warn("Coop HP tx failed:", err));
}

function mpSetCoopShield(on) {
  if (!fbDb || !mpRoomCode || !mpRoomData || mpRoomData.mpType !== "coop") return;
  fbDb.collection("rooms").doc(mpRoomCode).update({
    coopShield: !!on,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }).catch(() => {});
}

function mpReportCoopKill(pts) {
  if (!fbDb || !mpRoomCode || !mpRoomData || mpRoomData.mpType !== "coop") return;
  const ref = fbDb.collection("rooms").doc(mpRoomCode);
  fbDb.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists) return;
    const d = snap.data();
    const kills = Math.min(100000, (d.coopKills || 0) + 1);
    const score = Math.min(10000000, (d.coopScore || 0) + Math.round(pts || 0));
    tx.update(ref, {
      coopKills: kills,
      coopScore: score,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }).catch(() => {});
}

function mpSendVersusAttack() {
  mpSentAttack++;
  addFloatingText(canvasW / 2, canvasH - 118, t("mp.sentAttack"), "#fb7185", 16);
  mpSyncMyPlayer(true);
}

function mpSpawnRivalAlien(fromName) {
  const padX = Math.min(120, canvasW * 0.18);
  const x = padX + Math.random() * Math.max(40, canvasW - padX * 2);
  const e = spawnEnemy("zigzag", x, -42);
  e.color = "#f43f5e";
  e.speed *= 1.15;
  addFloatingText(canvasW / 2, 72, t("mp.rivalAttack", { name: fromName }), "#fda4af", 15);
  sfx.bossWarning();
}

function mpRenderLiveHud() {
  if (!mpLiveHud || !mpActive) return;
  const tStr = formatSurvivalTime(state.survivalSec);
  const isCoop = mpRoomData?.mpType === "coop";
  const parts = [`<span class="text-amber-300">⏱️ ${tStr}</span>`];
  if (isCoop && mpRoomData) {
    parts.push(`<span class="text-emerald-300">${t("mp.hudCoopKills", { kills: mpRoomData.coopKills || 0 })}</span>`);
  }
  const others = mpPlayers.filter(p => p.id !== myPlayerId);
  others.forEach(p => {
    const icon = p.alive ? "🟢" : "💀";
    const shortName = escapeHtml((p.name || "?").slice(0, 8));
    parts.push(`<span class="${p.alive ? "text-slate-100" : "text-slate-500 line-through"}">${icon} ${shortName} W${p.wave} ${isCoop ? p.score : `❤️${p.hp}`}</span>`);
  });
  mpLiveHud.innerHTML = parts.join(`<span class="text-slate-600 mx-1">|</span>`);
}

function mpRenderSummaryPanel() {
  const titleEl = document.getElementById("mpSummaryTitle");
  const statusEl = document.getElementById("mpSummaryStatus");
  const listEl = document.getElementById("mpSummaryList");
  if (!listEl || !mpRoomData) return;

  const isCoop = mpRoomData.mpType === "coop";
  const ranked = [...mpPlayers].sort((a, b) => {
    if (!isCoop && a.alive !== b.alive) return a.alive ? -1 : 1;
    if (!isCoop && (b.survivalSec || 0) !== (a.survivalSec || 0)) return (b.survivalSec || 0) - (a.survivalSec || 0);
    return (b.score || 0) - (a.score || 0);
  });

  const stillAliveCount = ranked.filter(p => p.alive).length;
  if (isCoop) {
    titleEl.textContent = t("mp.summaryCoopTitle");
    statusEl.textContent = t("mp.summaryCoopStatus", {
      kills: mpRoomData.coopKills || 0,
      score: (mpRoomData.coopScore || 0).toLocaleString()
    });
  } else {
    titleEl.textContent = t("mp.summaryVersusTitle");
    if (stillAliveCount > 0 && ranked.length >= 2) {
      statusEl.textContent = t("mp.summaryWaiting", { count: stillAliveCount });
    } else if (ranked.length > 0) {
      statusEl.textContent = ranked[0].id === myPlayerId
        ? t("mp.summaryYouWin")
        : t("mp.summaryWinner", { name: ranked[0].name });
    }
  }

  const medals = ["🥇", "🥈", "🥉", "4️⃣"];
  listEl.innerHTML = ranked.map((p, idx) => `
    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border ${p.id === myPlayerId ? "border-cyan-400/70" : "border-slate-800"}">
      <div class="min-w-0 truncate">
        <span class="font-black mr-1">${medals[idx] || "•"}</span>
        <span class="font-bold text-white">${escapeHtml(p.name)}</span>
        ${p.id === myPlayerId ? `<span class="text-[10px] text-cyan-300 ml-1">${t("mp.you")}</span>` : ""}
        <span class="ml-1.5 text-[10px] ${p.alive ? "text-emerald-300" : "text-rose-300"}">${p.alive ? t("mp.alive") : t("mp.eliminated")}</span>
      </div>
      <div class="shrink-0 text-right font-bold">
        <span class="text-amber-300">⏱️ ${formatSurvivalTime(p.survivalSec)}</span>
        <span class="text-slate-500 mx-1">•</span>
        <span class="text-cyan-300">W${p.wave}</span>
        <span class="text-slate-500 mx-1">•</span>
        <span class="text-emerald-300">${(p.score || 0).toLocaleString()}</span>
      </div>
    </div>
  `).join("");
}

