import { RAGAS, SRUTIS, TALAS, INSTRUMENTS, LAYAS, SWARA_LABELS, compileRagaPrompt, generateRandomRaga } from "./raga-data.js";
import intonation from "./vendor/just-intonation.js";

const ji = intonation({ tonic: "C#", system: "5-limit" });

const state = {
  view: window.location.hash === "#studio" ? "studio" : "overview",
  traditionFilter: "All",
  searchQuery: "",
  ragaId: "yaman",
  generatedRagas: [],
  tuningSystem: "5-limit",
  srutiId: "C#",
  talaId: "teental",
  instrumentId: "sitar",
  layaId: "madhya",
  customNotes: "",
  apiKey: localStorage.getItem("raga_gemini_key") || "",
  hasServerKey: false,
  generating: false,
  takes: [
    {
      id: "sample-yaman-lyria4",
      interactionId: null,
      title: "Rāga Yaman · Sitar & Teental (Lyria 4 Showcase)",
      meta: "48 kHz Stereo · 74.9s · C# · 96 BPM · Pre-generated Sample",
      audioUrl: "./samples/yaman-lyria4.mp3",
      planText:
        "# Raga Yaman\n> Purely instrumental classical Hindustani piece in Raga Yaman (Kalyan Thaat, tivra Ma), tonic Sa at C#, continuous Tanpura drone on Sa-Pa-Sa, opening with unmetered meditative Sitar Alap before Teental (16-beat, 96 BPM) Tabla entry.\n> duration_secs: 75 · bpm: 96",
      isSample: true,
    },
  ],
  activeTakeIdx: 0,
};

const $ = (id) => document.getElementById(id);

function allRagas() { return [...state.generatedRagas, ...RAGAS]; }
function getRaga() { return allRagas().find((r) => r.id === state.ragaId) || RAGAS[0]; }
function getSruti() { return SRUTIS.find((s) => s.id === state.srutiId) || SRUTIS[1]; }
function getTala() { return TALAS.find((t) => t.id === state.talaId) || TALAS[0]; }
function getInstrument() { return INSTRUMENTS.find((i) => i.id === state.instrumentId) || INSTRUMENTS[0]; }
function getLaya() { return LAYAS.find((l) => l.id === state.layaId) || LAYAS[1]; }

function setView(nextView, ragaId = null) {
  state.view = nextView;
  if (ragaId) {
    state.ragaId = ragaId;
    const raga = getRaga();
    state.talaId = raga.defaultTala;
    state.instrumentId = raga.defaultInstrument;
  }
  const targetHash = nextView === "studio" ? "#studio" : "#overview";
  if (window.location.hash !== targetHash) {
    history.replaceState(null, "", targetHash);
  }
  $("view-overview").hidden = nextView !== "overview";
  $("view-studio").hidden = nextView !== "studio";
  document.querySelectorAll("[data-view]").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === nextView);
  });
  if (nextView === "studio") renderAll();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderFeaturedOverview() {
  const picks = ["yaman", "bhairav", "darbari", "malkauns", "kalyani", "hamsadhwani"]
    .map((id) => RAGAS.find((r) => r.id === id))
    .filter(Boolean);
  $("featured-ragas").innerHTML = picks
    .map(
      (r) => `
      <button type="button" class="feat-card" data-open-raga="${r.id}">
        <div class="raga-top">
          <span class="raga-name">${r.name}</span>
          <span class="raga-dev">${r.devanagari}</span>
        </div>
        <div class="raga-sub">${r.tradition} · ${r.prahara}</div>
        <div class="feat-scale">${r.arohana.join(" ")}</div>
      </button>`
    )
    .join("");
  $("featured-ragas").querySelectorAll("[data-open-raga]").forEach((btn) => {
    btn.addEventListener("click", () => setView("studio", btn.dataset.openRaga));
  });
}

function setCatalogOpen(open) {
  const panel = $("catalog-panel");
  const toggle = $("btn-catalog-toggle");
  if (!panel || !toggle) return;
  panel.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
}

function selectRagaById(ragaId, { closeMobileDrawer = false } = {}) {
  state.ragaId = ragaId;
  const raga = getRaga();
  state.talaId = raga.defaultTala;
  state.instrumentId = raga.defaultInstrument;
  if (ji.droneRunning) ji.setTonic(getSruti().hz).drone(raga.tanpura);
  if (closeMobileDrawer && window.innerWidth <= 860) setCatalogOpen(false);
  renderAll();
}

function renderRagaList() {
  const list = $("raga-list");
  const strip = $("raga-strip");
  const catalog = allRagas();
  const q = state.searchQuery.toLowerCase().trim();
  const filtered = catalog.filter((r) => {
    if (state.traditionFilter !== "All" && r.tradition !== state.traditionFilter) return false;
    if (!q) return true;
    return `${r.name} ${r.devanagari} ${r.parent} ${r.prahara} ${r.rasa}`.toLowerCase().includes(q);
  });
  const activeRaga = getRaga();
  $("raga-count").textContent = `${filtered.length}/${catalog.length}`;
  if ($("mobile-active-raga")) $("mobile-active-raga").textContent = activeRaga.name;
  if ($("mobile-raga-count")) $("mobile-raga-count").textContent = `${filtered.length} rāgas`;

  list.innerHTML = filtered
    .map(
      (r) => `
      <button type="button" class="raga-card ${r.id === state.ragaId ? "active" : ""}" data-raga="${r.id}">
        <div class="raga-top">
          <span class="raga-name">${r.name}${r.isGenerated ? '<span class="raga-gen-badge">New</span>' : ""}</span>
          <span class="raga-dev">${r.devanagari}</span>
        </div>
        <div class="raga-sub">${r.tradition} · ${r.prahara}</div>
      </button>`
    )
    .join("");

  list.querySelectorAll("[data-raga]").forEach((btn) => {
    btn.addEventListener("click", () => selectRagaById(btn.dataset.raga, { closeMobileDrawer: true }));
  });

  if (strip) {
    strip.innerHTML = filtered
      .map(
        (r) => `
        <button type="button" class="raga-chip ${r.id === state.ragaId ? "active" : ""}" data-strip-raga="${r.id}">
          <span>${r.name}</span>
          <span class="chip-dev">${r.devanagari}</span>
        </button>`
      )
      .join("");
    strip.querySelectorAll("[data-strip-raga]").forEach((btn) => {
      btn.addEventListener("click", () => selectRagaById(btn.dataset.stripRaga));
    });
    const activeChip = strip.querySelector(".raga-chip.active");
    if (activeChip && strip.offsetParent !== null) {
      activeChip.scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" });
    }
  }
}

function renderSwaraRibbons() {
  const raga = getRaga();
  const sruti = getSruti();
  $("raga-title").textContent = `${raga.name} (${raga.devanagari})`;
  $("raga-parent").textContent = `${raga.tradition} · ${raga.parent}`;
  $("raga-prahara").textContent = raga.prahara;
  $("raga-rasa").textContent = raga.rasa;
  $("raga-vadi").textContent = `${raga.vadi} / ${raga.samvadi}`;
  $("raga-pakad").textContent = raga.pakad;

  // Live Plomp-Levelt (1965) / Sethares (1993) sensory dissonance comparison vs 12-TET
  ji.setTonic(sruti.hz).setSystem(state.tuningSystem);
  const uniqueSwaras = [...new Set([...raga.arohana, ...raga.avarohana])];
  const ac = ji.compare(uniqueSwaras, { system: "5-limit" });
  $("raga-acoustics").textContent =
    `5-Limit JI ${ac.jiRoughness.toFixed(2)} vs 12-TET ${ac.tetRoughness.toFixed(2)} (${ac.reductionPct >= 0 ? "-" : "+"}${Math.abs(ac.reductionPct).toFixed(1)}% roughness) · max Δ ${ac.maxDevCents.toFixed(1)}¢ · active: ${state.tuningSystem === "12-tet" ? "12-TET" : "5-Limit JI"}`;

  const mkPills = (arr, phase) =>
    arr
      .map(
        (sw, i) =>
          `<button type="button" class="swara-pill" data-phase="${phase}" data-idx="${i}" data-swara="${sw}" title="${SWARA_LABELS[sw] || sw} · ${ji.hz(sw).toFixed(1)} Hz">${sw}</button>`
      )
      .join("");

  $("aro-ribbon").innerHTML = mkPills(raga.arohana, "aro");
  $("ava-ribbon").innerHTML = mkPills(raga.avarohana, "ava");

  document.querySelectorAll(".swara-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const sw = pill.dataset.swara;
      ji.setTonic(sruti.hz).setSystem(state.tuningSystem).note(sw, { duration: 0.65, meend: 0, andolan: 0 });
      pill.classList.add("playing");
      setTimeout(() => pill.classList.remove("playing"), 420);
    });
  });
}

function renderControls() {
  const fill = (el, items, val, labelFn) => {
    el.innerHTML = items.map((x) => `<option value="${x.id}" ${x.id === val ? "selected" : ""}>${labelFn(x)}</option>`).join("");
  };
  fill($("sel-sruti"), SRUTIS, state.srutiId, (s) => s.label);
  fill($("sel-tala"), TALAS, state.talaId, (t) => `${t.name} — ${t.beats}`);
  fill($("sel-instrument"), INSTRUMENTS, state.instrumentId, (i) => i.name);
  fill($("sel-laya"), LAYAS, state.layaId, (l) => `${l.name} (${l.bpm} BPM)`);

  $("prompt-preview").value = compileRagaPrompt({
    raga: getRaga(),
    sruti: getSruti(),
    tala: getTala(),
    instrument: getInstrument(),
    laya: getLaya(),
    customNotes: state.customNotes,
  });
}

function renderTakes() {
  const take = state.takes[state.activeTakeIdx];
  if (!take) return;
  $("player-title").textContent = take.title;
  $("player-meta").textContent = take.meta;
  const audio = $("audio-player");
  if (audio.dataset.takeId !== take.id) {
    audio.src = take.audioUrl;
    audio.dataset.takeId = take.id;
  }
  $("btn-download").href = take.audioUrl;
  $("btn-download").download = `${take.id}.mp3`;
  $("song-plan").textContent = take.planText || "No song plan text returned.";

  const canEdit = Boolean(take.interactionId) && !state.generating;
  $("edit-section").classList.toggle("disabled-box", !take.interactionId);
  $("edit-hint").textContent = take.interactionId
    ? `Stateful multi-turn active (${take.interactionId.slice(0, 18)}...) · $0.10/edit`
    : "Generate a fresh Lyria 4 track first to unlock stateful multi-turn stem & tempo edits.";
  document.querySelectorAll("[data-edit-chip], #btn-apply-edit").forEach((b) => {
    b.disabled = !canEdit;
  });

  $("takes-list").innerHTML = state.takes
    .map(
      (t, idx) => `
      <button type="button" class="take-row ${idx === state.activeTakeIdx ? "active" : ""}" data-take="${idx}">
        <span class="take-num">${String(idx + 1).padStart(2, "0")}</span>
        <span class="take-label">${t.title}</span>
        <span class="take-tag">${t.interactionId ? "Lyria 4" : "Sample"}</span>
      </button>`
    )
    .join("");

  $("takes-list").querySelectorAll("[data-take]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTakeIdx = Number(btn.dataset.take);
      renderTakes();
    });
  });
}

function setStatus(msg, isErr = false) {
  const el = $("gen-status");
  el.textContent = msg;
  el.classList.toggle("err", isErr);
}

async function runLyria({ prompt, previousInteractionId = null, label }) {
  if (state.generating) return;
  const keyToUse = state.apiKey.trim();
  if (!keyToUse && !state.hasServerKey) {
    setStatus("Paste a paid-tier Gemini API key in the API Key field to generate with Lyria 4.", true);
    $("api-key-input").focus();
    return;
  }

  state.generating = true;
  $("btn-generate").disabled = true;
  $("btn-generate").textContent = "Composing with Lyria 4 (~25s)...";
  setStatus(previousInteractionId ? "Applying stateful Lyria 4 edit (~25s)..." : "Generating 48 kHz stereo Rāga with Lyria 4 (~25s)...");
  renderTakes();

  const t0 = performance.now();
  try {
    const headers = { "Content-Type": "application/json" };
    if (keyToUse) headers["x-goog-api-key"] = keyToUse;
    const res = await fetch("./api/lyria", {
      method: "POST",
      headers,
      body: JSON.stringify({
        input: prompt,
        previous_interaction_id: previousInteractionId || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error + (data.detail ? `: ${data.detail}` : ""));
    if (!data.audioBase64) throw new Error("Lyria 4 returned no audio payload.");

    const bin = atob(data.audioBase64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: data.audioMime || "audio/mpeg" });
    const audioUrl = URL.createObjectURL(blob);
    const secs = ((performance.now() - t0) / 1000).toFixed(1);

    const newTake = {
      id: `lyria4-${Date.now()}`,
      interactionId: data.id,
      title: label,
      meta: `48 kHz Stereo · Generated in ${secs}s · ${getSruti().id} · ${getTala().name}`,
      audioUrl,
      planText: data.planText || "Generated by Lyria 4.",
      isSample: false,
    };
    state.takes.unshift(newTake);
    state.activeTakeIdx = 0;
    setStatus(`Ready in ${secs}s — SynthID watermarked 48 kHz stereo audio.`);
  } catch (err) {
    setStatus(err.message || "Generation failed", true);
  } finally {
    state.generating = false;
    $("btn-generate").disabled = false;
    $("btn-generate").textContent = "Generate with Lyria 4 ($0.10)";
    renderTakes();
  }
}

function playActiveScale() {
  const raga = getRaga();
  const sruti = getSruti();
  document.querySelectorAll(".swara-pill").forEach((el) => el.classList.remove("playing"));
  const seq = [
    ...raga.arohana.map((s, i) => ({ phase: "aro", idx: i, swara: s })),
    ...raga.avarohana.map((s, i) => ({ phase: "ava", idx: i, swara: s, pause: i === 0 })),
  ];
  ji.setTonic(sruti.hz).setSystem(state.tuningSystem);
  const offStep = ji.on("step", ({ item }) => {
    document.querySelectorAll(".swara-pill").forEach((el) => el.classList.remove("playing"));
    const target = document.querySelector(`.swara-pill[data-phase="${item.phase}"][data-idx="${item.idx}"]`);
    if (target) target.classList.add("playing");
  });
  const offDone = ji.on("done", () => {
    document.querySelectorAll(".swara-pill").forEach((el) => el.classList.remove("playing"));
    offStep();
    offDone();
  });
  ji.play(seq, { stepMs: 390, duration: 0.56, meend: 0 });
}

function synthesizeRandomRaga({ autoPlay = true } = {}) {
  const fresh = generateRandomRaga();
  state.generatedRagas.unshift(fresh);
  if (state.generatedRagas.length > 5) state.generatedRagas.length = 5;
  state.ragaId = fresh.id;
  state.traditionFilter = "All";
  state.searchQuery = "";
  $("raga-search").value = "";
  document.querySelectorAll("[data-trad]").forEach((b) => {
    b.classList.toggle("active", b.dataset.trad === "All");
  });
  state.srutiId = SRUTIS[Math.floor(Math.random() * SRUTIS.length)].id;
  state.talaId = fresh.defaultTala;
  state.instrumentId = fresh.defaultInstrument;
  state.layaId = LAYAS[Math.floor(Math.random() * LAYAS.length)].id;
  if (ji.droneRunning) ji.setTonic(getSruti().hz).drone(fresh.tanpura);
  if (window.innerWidth <= 860) setCatalogOpen(false);
  if (state.view !== "studio") setView("studio");
  else renderAll();
  $("raga-list").scrollTop = 0;
  setStatus(`Synthesized ${fresh.name} (${fresh.parent}) — tap Play Scale or Generate with Lyria 4.`);
  if (autoPlay) playActiveScale();
}

function renderAll() {
  renderRagaList();
  renderSwaraRibbons();
  renderControls();
  renderTakes();
}

async function init() {
  try {
    const st = await (await fetch("./api/status")).json();
    state.hasServerKey = Boolean(st.hasServerKey);
    $("key-badge").textContent = state.hasServerKey
      ? "Local .env key active"
      : state.apiKey
      ? "BYOK key saved"
      : "BYOK key required";
  } catch {
    $("key-badge").textContent = "Offline preview mode";
  }

  $("api-key-input").value = state.apiKey;
  $("api-key-input").addEventListener("input", (e) => {
    state.apiKey = e.target.value.trim();
    localStorage.setItem("raga_gemini_key", state.apiKey);
    $("key-badge").textContent = state.apiKey ? "BYOK key saved" : state.hasServerKey ? "Local .env key active" : "BYOK key required";
  });

  // View navigation
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  $("btn-open-studio").addEventListener("click", () => setView("studio"));
  $("btn-hero-random").addEventListener("click", () => synthesizeRandomRaga({ autoPlay: true }));
  $("btn-random-raga").addEventListener("click", () => synthesizeRandomRaga({ autoPlay: true }));
  if ($("btn-mobile-random")) {
    $("btn-mobile-random").addEventListener("click", () => synthesizeRandomRaga({ autoPlay: true }));
  }
  if ($("btn-catalog-toggle")) {
    $("btn-catalog-toggle").addEventListener("click", () => {
      const panel = $("catalog-panel");
      const nextOpen = !panel.classList.contains("is-open");
      setCatalogOpen(nextOpen);
      if (nextOpen) $("raga-search").focus();
    });
  }
  $("btn-hero-play").addEventListener("click", () => {
    const a = $("hero-audio");
    if (a.paused) { a.play(); $("btn-hero-play-label").textContent = "Pause Rāga Yaman"; }
    else { a.pause(); $("btn-hero-play-label").textContent = "Listen: Rāga Yaman (Lyria 4)"; }
  });
  $("hero-audio").addEventListener("ended", () => {
    $("btn-hero-play-label").textContent = "Listen: Rāga Yaman (Lyria 4)";
  });

  $("raga-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderRagaList();
  });

  document.querySelectorAll("[data-trad]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-trad]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.traditionFilter = btn.dataset.trad;
      renderRagaList();
    });
  });

  $("sel-sruti").addEventListener("change", (e) => {
    state.srutiId = e.target.value;
    if (ji.droneRunning) ji.setTonic(getSruti().hz).drone(getRaga().tanpura);
    renderSwaraRibbons();
    renderControls();
  });
  $("sel-tala").addEventListener("change", (e) => { state.talaId = e.target.value; renderControls(); });
  $("sel-instrument").addEventListener("change", (e) => { state.instrumentId = e.target.value; renderControls(); });
  $("sel-laya").addEventListener("change", (e) => { state.layaId = e.target.value; renderControls(); });
  $("custom-notes").addEventListener("input", (e) => { state.customNotes = e.target.value; renderControls(); });

  $("btn-tuning").addEventListener("click", () => {
    state.tuningSystem = state.tuningSystem === "5-limit" ? "12-tet" : "5-limit";
    $("btn-tuning").textContent = state.tuningSystem === "12-tet" ? "Tuning: 12-TET" : "Tuning: 5-Limit JI";
    $("btn-tuning").classList.toggle("active", state.tuningSystem === "12-tet");
    renderSwaraRibbons();
  });

  $("drone-vol").addEventListener("input", (e) => {
    ji.setDroneGain(Number(e.target.value) / 100);
  });

  $("btn-drone").addEventListener("click", () => {
    if (ji.droneRunning) {
      ji.stopDrone();
      $("btn-drone").classList.remove("active");
      $("btn-drone").textContent = "Tanpura Drone";
    } else {
      ji.setTonic(getSruti().hz).drone(getRaga().tanpura);
      $("btn-drone").classList.add("active");
      $("btn-drone").textContent = "Stop Tanpura";
    }
  });

  $("btn-scale").addEventListener("click", playActiveScale);

  $("btn-generate").addEventListener("click", () => {
    const raga = getRaga();
    const inst = getInstrument();
    const prompt = $("prompt-preview").value.trim();
    runLyria({ prompt, label: `${raga.name} · ${inst.name}` });
  });

  document.querySelectorAll("[data-edit-chip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const active = state.takes[state.activeTakeIdx];
      if (!active?.interactionId) return;
      runLyria({
        prompt: btn.dataset.editChip,
        previousInteractionId: active.interactionId,
        label: `${active.title.split(" · ")[0]} · ${btn.textContent.trim()}`,
      });
    });
  });

  $("btn-apply-edit").addEventListener("click", () => {
    const active = state.takes[state.activeTakeIdx];
    const editPrompt = $("custom-edit").value.trim();
    if (!active?.interactionId || !editPrompt) return;
    runLyria({
      prompt: editPrompt,
      previousInteractionId: active.interactionId,
      label: `${active.title.split(" · ")[0]} · Custom Edit`,
    });
  });

  // Theme toggle
  const themeBtn = $("theme-toggle");
  const themeLbl = $("theme-label");
  const syncTheme = () => {
    const d = document.documentElement.classList.contains("dark");
    if (themeLbl) themeLbl.textContent = d ? "Light" : "Dark";
  };
  const toggleTheme = () => {
    const d = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", d);
    try { localStorage.setItem("theme", d ? "dark" : "light"); } catch {}
    syncTheme();
  };
  themeBtn.addEventListener("click", toggleTheme);
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return;
    if (e.key.toLowerCase() === "t") toggleTheme();
    if (e.key.toLowerCase() === "r" && state.view === "studio") synthesizeRandomRaga({ autoPlay: true });
  });
  syncTheme();
  renderFeaturedOverview();
  setView(state.view);

  /** WebMCP has lived in three places. The tool object carries both the flat and the nested description. */
  function registerTool({ name, readOnly, execute, ...words }) {
    const at = window.toolManager ?? document.modelContext ?? navigator.modelContext;
    if (!at?.registerTool) return;
    const failed = (e) => console.warn(`WebMCP: ${name} was not registered`, e);
    try {
      Promise.resolve(at.registerTool({
        name,
        ...words,
        annotations: { readOnlyHint: readOnly },
        naturalLanguageProperties: { ...words, annotations: { effectHint: readOnly ? "none" : "modifies" } },
        execute: async (input) => execute(input ?? {})
      })).catch(failed);
    } catch (e) { failed(e); }
  }

  // WebMCP tools
  registerTool({
    name: "select_raga",
    title: "Open a rāga",
    readOnly: false,
    description: "Open Rāga Studio on a matching Hindustani or Carnatic rāga and return its scale, Plomp-Levelt consonance, and compiled Lyria 4 prompt.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Rāga name or ID (e.g., yaman, bhairav, kalyani, keeravani)" } },
      required: ["query"],
    },
    outputSchema: { type: "object" },
    execute: async ({ query }) => {
      const q = String(query || "").toLowerCase().trim();
      const match = allRagas().find((r) => r.id === q || r.name.toLowerCase().includes(q));
      if (!match) return { ok: false, error: `No rāga matching "${query}"` };
      setView("studio", match.id);
      return {
        ok: true,
        raga: match,
        acoustics: $("raga-acoustics").textContent,
        prompt: $("prompt-preview").value,
      };
    },
  });

  registerTool({
    name: "synthesize_random_raga",
    title: "Make a random rāga",
    readOnly: false,
    description: "Procedurally synthesize a musicologically valid Hindustani or Carnatic rāga and compile its Lyria 4 prompt.",
    inputSchema: { type: "object", properties: {} },
    outputSchema: { type: "object" },
    execute: async () => {
      synthesizeRandomRaga({ autoPlay: false });
      return {
        ok: true,
        raga: getRaga(),
        acoustics: $("raga-acoustics").textContent,
        prompt: $("prompt-preview").value,
      };
    },
  });

  registerTool({
    name: "play_raga_scale",
    title: "Play the scale",
    readOnly: false,
    description: "Play the currently active rāga's Ārohaṇa and Avarohaṇa in Just Intonation via Web Audio.",
    inputSchema: { type: "object", properties: {} },
    outputSchema: { type: "object" },
    execute: async () => {
      if (state.view !== "studio") setView("studio");
      playActiveScale();
      return { ok: true, raga: getRaga().name, tuning: state.tuningSystem };
    },
  });
}

init();
