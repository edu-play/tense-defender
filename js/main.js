// =========================================================================
// EVENT LISTENERS (เมาส์, ทัชสกรีน, คีย์บอร์ด, ปุ่ม UI)
// =========================================================================
// เลือกโหมด Tense ในหน้าแรก
document.querySelectorAll(".tense-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedTense = btn.dataset.tense;
    document.querySelectorAll(".tense-btn").forEach(b => {
      b.className = "tense-btn rounded-xl px-3 py-2 border text-xs sm:text-sm font-bold cursor-pointer transition-all bg-slate-800/70 border-slate-700 text-slate-300 hover:border-cyan-400/60";
    });
    btn.className = "tense-btn rounded-xl px-3 py-2 border text-xs sm:text-sm font-bold cursor-pointer transition-all bg-amber-500/20 border-amber-400 text-amber-200 ring-2 ring-amber-400/40";
  });
});

// เลือกโหมดการเล่น (ปกติ / Reload)
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedMode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach(b => {
      b.className = "mode-btn rounded-2xl p-3 border text-left cursor-pointer transition-all bg-slate-800/70 border-slate-700";
    });
    btn.className = selectedMode === "reload"
      ? "mode-btn rounded-2xl p-3 border text-left cursor-pointer transition-all bg-amber-500/20 border-amber-400 ring-2 ring-amber-400/40"
      : "mode-btn rounded-2xl p-3 border text-left cursor-pointer transition-all bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-400/40";
  });
});

// เลือกระดับความยากในหน้าแรก
document.querySelectorAll(".diff-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedDifficulty = btn.dataset.diff;
    document.querySelectorAll(".diff-btn").forEach(b => {
      b.className = "diff-btn rounded-2xl p-3 border text-center cursor-pointer transition-all bg-slate-800/70 border-slate-700 hover:border-slate-500";
    });
    const ringMap = {
      easy: "bg-emerald-500/20 border-emerald-400 ring-2 ring-emerald-400/40",
      medium: "bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-400/40",
      hard: "bg-rose-500/20 border-rose-400 ring-2 ring-rose-400/40"
    };
    btn.className = `diff-btn rounded-2xl p-3 border text-center cursor-pointer transition-all ${ringMap[selectedDifficulty]}`;
  });
});

// ปุ่มเสียง
document.getElementById("homeMuteBtn").addEventListener("click", () => {
  sfx.toggleMute();
  syncSoundButtons();
});
document.getElementById("gameMuteBtn").addEventListener("click", () => {
  sfx.toggleMute();
  syncSoundButtons();
});
document.getElementById("pauseMuteBtn").addEventListener("click", () => {
  sfx.toggleMute();
  syncSoundButtons();
});

// ปุ่มพักเกม (Pause) & หยุดอัตโนมัติเมื่อสลับแอป/แท็บ
pauseBtn.addEventListener("click", togglePause);
document.getElementById("resumeGameBtn").addEventListener("click", resumeGame);
document.getElementById("pauseRestartBtn").addEventListener("click", () => {
  if (mpActive || mpRoomCode) {
    stopGameToMenu();
  } else {
    startGame();
  }
});
document.getElementById("pauseMenuBtn").addEventListener("click", stopGameToMenu);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.running && !state.paused && !state.modalOpen && !mpActive) {
    pauseGame();
  }
});

// นำทางเมนูหลายขั้นตอน: Main -> Solo/Multi -> Normal/Reload -> Lobby
document.getElementById("menuPlayBtn").addEventListener("click", () => showHomeStep("players"));
document.getElementById("backToMainBtn").addEventListener("click", () => showHomeStep("main"));
document.getElementById("pickSoloBtn").addEventListener("click", () => {
  isMultiFlow = false;
  showHomeStep("setup");
});
document.getElementById("pickMultiBtn").addEventListener("click", () => {
  isMultiFlow = true;
  showHomeStep("setup");
});
document.getElementById("quickJoinBtn").addEventListener("click", () => {
  isMultiFlow = true;
  showMpError("");
  mpShowLobbyForm();
  showHomeStep("lobby");
  setTimeout(() => mpJoinCodeInput && mpJoinCodeInput.focus(), 60);
});
document.getElementById("backToPlayersBtn").addEventListener("click", () => showHomeStep("players"));
document.getElementById("backFromLobbyBtn").addEventListener("click", async () => {
  if (mpRoomCode) await mpLeaveRoom(true);
  showMpError("");
  mpShowLobbyForm();
  showHomeStep(isMultiFlow ? "setup" : "players");
});

// เลือก Versus / Co-op
document.querySelectorAll(".mptype-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedMpType = btn.dataset.mptype;
    document.querySelectorAll(".mptype-btn").forEach(b => {
      b.className = "mptype-btn rounded-2xl p-3 border text-left cursor-pointer transition-all bg-slate-800/70 border-slate-700";
    });
    btn.className = selectedMpType === "coop"
      ? "mptype-btn rounded-2xl p-3 border text-left cursor-pointer transition-all bg-emerald-500/20 border-emerald-400 ring-2 ring-emerald-400/40"
      : "mptype-btn rounded-2xl p-3 border text-left cursor-pointer transition-all bg-rose-500/20 border-rose-400 ring-2 ring-rose-400/40";
  });
});

// ปุ่มห้องเล่นหลายคน
document.getElementById("mpCreateRoomBtn").addEventListener("click", mpCreateRoom);
document.getElementById("mpJoinRoomBtn").addEventListener("click", mpJoinRoom);
mpJoinCodeInput.addEventListener("keydown", e => {
  if (e.key === "Enter") { e.preventDefault(); mpJoinRoom(); }
});
document.getElementById("mpCopyCodeBtn").addEventListener("click", async () => {
  if (!mpRoomCode) return;
  try {
    await navigator.clipboard.writeText(mpRoomCode);
    const btn = document.getElementById("mpCopyCodeBtn");
    btn.textContent = "✅ คัดลอกแล้ว";
    setTimeout(() => { btn.textContent = "📋 รหัส"; }, 1400);
  } catch {
    prompt("คัดลอกรหัสห้อง:", mpRoomCode);
  }
});
document.getElementById("mpShareLinkBtn").addEventListener("click", async () => {
  if (!mpRoomCode) return;
  const url = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(mpRoomCode)}`;
  const btn = document.getElementById("mpShareLinkBtn");
  try {
    if (navigator.share) {
      await navigator.share({ title: "Tense Defender", text: `มาเล่น Tense Defender กัน! รหัสห้อง: ${mpRoomCode}`, url });
      return;
    }
  } catch {}
  try {
    await navigator.clipboard.writeText(url);
    btn.textContent = "✅ คัดลอกลิงก์แล้ว";
    setTimeout(() => { btn.textContent = "🔗 ลิงก์เชิญ"; }, 1600);
  } catch {
    prompt("คัดลอกลิงก์เชิญเพื่อน:", url);
  }
});
mpStartMatchBtn.addEventListener("click", mpStartMatch);
document.getElementById("mpLeaveRoomBtn").addEventListener("click", () => mpLeaveRoom(false));

// ปุ่มนำทางหลัก
document.getElementById("startGameBtn").addEventListener("click", () => {
  if (isMultiFlow) {
    showMpError("");
    mpShowLobbyForm();
    showHomeStep("lobby");
  } else {
    startGame();
  }
});
document.getElementById("backToMenuBtn").addEventListener("click", stopGameToMenu);
document.getElementById("playAgainBtn").addEventListener("click", async () => {
  if (mpActive && mpRoomCode) {
    if (mpRoomData && mpRoomData.hostId === myPlayerId) {
      await mpRematch();
    } else {
      mpActive = false;
      mpFinishedMatch = false;
      showScreen("home", "lobby");
      mpShowWaitingRoom();
    }
  } else {
    startGame();
  }
});
document.getElementById("summaryMenuBtn").addEventListener("click", async () => {
  if (mpActive || mpRoomCode) await mpLeaveRoom(true);
  showScreen("home", "main");
});

// ร้านค้า & แท็บสกิน/รางวัล & สุ่ม Perk ใหม่
document.getElementById("homeShopBtn").addEventListener("click", openShop);
document.getElementById("summaryShopBtn").addEventListener("click", openShop);
document.getElementById("perkShopBtn").addEventListener("click", openShop);
document.getElementById("shopCloseBtn").addEventListener("click", closeShop);
document.querySelectorAll(".shop-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    currentShopTab = btn.dataset.shoptab;
    renderShop();
  });
});

// ตารางอันดับคะแนน (Leaderboard)
document.getElementById("homeLbBtn").addEventListener("click", () => openLeaderboard("all"));
document.getElementById("summaryLbBtn").addEventListener("click", () => openLeaderboard(lastRunEntry?.mode || "all"));
document.getElementById("lbCloseBtn").addEventListener("click", closeLeaderboard);
lbSaveBtn.addEventListener("click", saveScoreToLeaderboard);
lbPlayerNameInput.addEventListener("keydown", e => {
  if (e.key === "Enter") { e.preventDefault(); saveScoreToLeaderboard(); }
});
document.querySelectorAll(".lb-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    currentLbFilter = btn.dataset.lbfilter;
    renderLeaderboard();
  });
});
document.getElementById("lbDiffFilter").addEventListener("change", () => renderLeaderboard());
document.getElementById("lbTenseFilter").addEventListener("change", () => renderLeaderboard());
document.getElementById("lbClearBtn").addEventListener("click", () => {
  if (confirm("ต้องการล้างตารางอันดับคะแนนทั้งหมดใช่ไหม?")) {
    saveLeaderboard([]);
    renderLeaderboard();
  }
});
perkRerollBtn.addEventListener("click", () => {
  if (!(state.rerolls > 0)) return;
  state.rerolls--;
  sfx.shoot(1);
  renderPerkChoices();
});

// ปุ่มกระสุนคำตอบ 1-4 (รองรับทั้งเมาส์และทัช)
answerButtons.forEach((btn, idx) => {
  btn.addEventListener("pointerdown", e => {
    e.preventDefault();
    if (state.paused || state.modalOpen) return;
    if (state.mode === "reload") answerReload(idx);
    else fireAnswer(idx);
  });
});

// ปุ่ม Reload & สกิลพิเศษ
reloadBtn.addEventListener("click", openReloadModal);
reloadAnsButtons.forEach((btn, idx) => {
  btn.addEventListener("click", () => handleReloadAnswer(idx));
});
skillHintBtn.addEventListener("click", useHintSkill);
skillLaserBtn.addEventListener("click", useLaserSkill);
skillFreezeBtn.addEventListener("click", useFreezeSkill);
skillEmpBtn.addEventListener("click", useEmpSkill);

// คีย์ลัด 1-4 สำหรับยิงบนคีย์บอร์ด + Q/W/F/E สำหรับสกิล + P/Esc สำหรับพักเกม
window.addEventListener("keydown", e => {
  if (!state.running) return;
  if (e.key === "Escape" || e.key.toLowerCase() === "p") {
    if (shopModal.classList.contains("hidden") && leaderboardModal.classList.contains("hidden")) {
      e.preventDefault();
      togglePause();
    }
    return;
  }
  if (state.paused) return;
  if (state.modalOpen && !reloadModal.classList.contains("hidden")) {
    if (["1", "2", "3", "4"].includes(e.key)) {
      e.preventDefault();
      handleReloadAnswer(parseInt(e.key, 10) - 1);
    }
    return;
  }
  if (state.modalOpen) return;

  if (["1", "2", "3", "4"].includes(e.key)) {
    e.preventDefault();
    const k = parseInt(e.key, 10) - 1;
    if (state.mode === "reload") answerReload(k);
    else fireAnswer(k);
  } else if (e.key.toLowerCase() === "q") {
    e.preventDefault();
    useHintSkill();
  } else if (e.key.toLowerCase() === "w") {
    e.preventDefault();
    useLaserSkill();
  } else if (e.key.toLowerCase() === "f") {
    e.preventDefault();
    useFreezeSkill();
  } else if (e.key.toLowerCase() === "e") {
    e.preventDefault();
    useEmpSkill();
  }
});

// คลิก/แตะบน Canvas เพื่อล็อกเป้าหมายเอเลี่ยนที่ต้องการ + เล็งป้อมตามเมาส์
function handleCanvasSelect(clientX, clientY) {
  if (!state.running || state.modalOpen || state.paused) return;
  const rect = canvas.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  let closest = null;
  let minDist = 75;
  for (const e of state.enemies) {
    const d = Math.hypot(e.x - x, e.y - y);
    if (d < minDist) {
      minDist = d;
      closest = e;
    }
  }
  if (closest) {
    state.lockedEnemyId = closest.id;
    updateTargetUI();
  }
}

// เช็กการแตะโดนแคปซูล Power-Up โดยตรง
function tryTapPowerUp(x, y) {
  if (!state.running || state.modalOpen || state.paused) return false;
  const idx = state.powerUps.findIndex(p => Math.hypot(p.x - x, p.y - y) < p.radius + 18);
  if (idx !== -1) {
    const pu = state.powerUps.splice(idx, 1)[0];
    activatePowerUp(pu.type, pu.x, pu.y);
    return true;
  }
  return false;
}

// ปรับตำแหน่งเป้าเล็ง (Crosshair) บนมือถือ/PC พร้อมกันขอบจอ
function setCrosshairFromEvent(e, isTouch) {
  const rect = canvas.getBoundingClientRect();
  const rawX = e.clientX - rect.left;
  const rawY = e.clientY - rect.top;
  const yOffset = isTouch ? -34 : 0; // ยกเป้าขึ้นเล็กน้อยไม่ให้นิ้วบังเอเลี่ยน
  state.pointerX = Math.max(18, Math.min(canvasW - 18, rawX));
  state.pointerY = Math.max(24, Math.min(canvasH - 70, rawY + yOffset));
  state.pointerActive = true;
  return { rawX, rawY };
}

// กด/ค้างปุ่มยิงบนมือถือ (Reload mode — รองรับ multi-touch ลากทัชแพดพร้อมกดยิง)
let mobileFireTimer = null;
let firePointerId = null;
function stopMobileRapidFire() {
  firePointerId = null;
  if (mobileFireTimer) {
    clearInterval(mobileFireTimer);
    mobileFireTimer = null;
  }
}
mobileFireBtn.addEventListener("pointerdown", e => {
  e.preventDefault();
  e.stopPropagation();
  if (!state.running || state.modalOpen || state.paused || state.mode !== "reload") return;
  lastInputWasTouch = e.pointerType !== "mouse";
  firePointerId = e.pointerId;
  try { mobileFireBtn.setPointerCapture(e.pointerId); } catch {}
  if (!state.pointerActive) {
    state.pointerX = canvasW / 2;
    state.pointerY = Math.max(90, canvasH * 0.42);
    state.pointerActive = true;
  }
  fireFree(state.pointerX, state.pointerY);
  if (mobileFireTimer) clearInterval(mobileFireTimer);
  mobileFireTimer = setInterval(() => {
    if (!state.running || state.modalOpen || state.paused || state.mode !== "reload") {
      stopMobileRapidFire();
      return;
    }
    fireFree(state.pointerX, state.pointerY);
  }, 160);
});
["pointerup", "pointercancel", "pointerleave"].forEach(ev => {
  mobileFireBtn.addEventListener(ev, e => {
    if (firePointerId === null || e.pointerId === firePointerId) stopMobileRapidFire();
  });
});

canvas.addEventListener("pointerdown", e => {
  if (!state.running || state.modalOpen || state.paused) return;
  const isTouch = e.pointerType !== "mouse";
  lastInputWasTouch = isTouch;
  const rect = canvas.getBoundingClientRect();
  const rawX = e.clientX - rect.left;
  const rawY = e.clientY - rect.top;

  if (state.mode === "reload") {
    if (isTouch) {
      // มือถือ: แตะตรงไหนก็ได้บนฉากแล้วลากแบบทัชแพดเพื่อเลื่อน Crosshair 1:1
      if (!state.pointerActive) {
        state.pointerX = canvasW / 2;
        state.pointerY = Math.max(90, canvasH * 0.42);
        state.pointerActive = true;
      }
      trackPointerId = e.pointerId;
      trackLastX = rawX;
      trackLastY = rawY;
      trackStartX = rawX;
      trackStartY = rawY;
      trackMoved = false;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      // ซ่อนข้อความแนะนำหลังผู้เล่นเริ่มลากครั้งแรก
      if (mobileAimHint) mobileAimHint.classList.add("opacity-0", "transition-opacity", "duration-500");
    } else {
      // PC: แตะเก็บแคปซูล หรือคลิกยิงตามตำแหน่งเมาส์เหมือนเดิม
      if (tryTapPowerUp(rawX, rawY)) return;
      setCrosshairFromEvent(e, false);
      fireFree(state.pointerX, state.pointerY);
    }
  } else {
    if (tryTapPowerUp(rawX, rawY)) return;
    handleCanvasSelect(e.clientX, e.clientY);
  }
});

canvas.addEventListener("pointermove", e => {
  if (!state.running || state.modalOpen || state.paused) return;
  if (e.pointerType === "mouse") {
    lastInputWasTouch = false;
    setCrosshairFromEvent(e, false);
  } else if (e.pointerId === trackPointerId && state.mode === "reload") {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;
    const dx = rawX - trackLastX;
    const dy = rawY - trackLastY;
    trackLastX = rawX;
    trackLastY = rawY;
    if (!trackMoved && Math.hypot(rawX - trackStartX, rawY - trackStartY) > 10) {
      trackMoved = true;
    }
    state.pointerX = Math.max(18, Math.min(canvasW - 18, state.pointerX + dx * TRACKPAD_SENS));
    state.pointerY = Math.max(24, Math.min(canvasH - 70, state.pointerY + dy * TRACKPAD_SENS));
    state.pointerActive = true;
  }
});

["pointerup", "pointercancel"].forEach(ev => {
  canvas.addEventListener(ev, e => {
    if (e.pointerId !== trackPointerId) return;
    // ถ้าเป็นการแตะสั้นๆ (ไม่ได้ลาก) บนแคปซูล Power-Up ให้เก็บทันที
    if (!trackMoved && ev === "pointerup" && state.mode === "reload") {
      const rect = canvas.getBoundingClientRect();
      tryTapPowerUp(e.clientX - rect.left, e.clientY - rect.top);
    }
    resetTrackpad();
  });
});

canvas.addEventListener("pointerleave", e => {
  if (e.pointerType === "mouse" && state.mode !== "reload") {
    state.pointerActive = false;
  }
});

// เริ่มต้นแสดงหน้าแรก (หรือเปิดห้องทันทีถ้ามาจากลิงก์เชิญ ?room=CODE)
syncSoundButtons();
updateAchBadge();
const urlRoomCode = (new URLSearchParams(window.location.search).get("room") || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
if (urlRoomCode.length >= 4) {
  isMultiFlow = true;
  showScreen("home", "lobby");
  mpShowLobbyForm();
  mpJoinCodeInput.value = urlRoomCode;
  showMpError(`📨 ได้รับคำเชิญเข้าห้อง <strong>${escapeHtml(urlRoomCode)}</strong> — กรอกชื่อเล่นแล้วกด <strong>เข้าห้อง</strong> ได้เลย!`);
} else {
  showScreen("home");
}
