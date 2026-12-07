// Challenge widgets: a reusable round / score / feedback shell plus challenge types that plug into it.
//
//   <div class="mf-widget" data-widget="challenge" data-type="intervals" data-length="10"></div>
//
// A challenge type is registered with `Musifold.challenge.define(name, type)`:
//   type.title                        heading shown in the widget
//   type.settings                     [{ id, label, options: [{ value, label }], initial }]  (difficulty, sound, ...)
//   type.tall                         optional: allow a taller figure in the stage
//   type.round(settings, length)      -> array of questions
// and each question is { prompt, choices: [{ id, label, title? }], answer: id,
//   play(),                         sound the question (called on start and on "Replay")
//   draw(stage, revealed),          draw the figure into the stage <div> (revealed = after answering)
//   explain(picked) -> html }       the line shown under the choices after answering
// The shell owns the state of one round (index, score, misses); nothing is stored between rounds or page loads.
(function () {
  "use strict";
  const M = window.Musifold;
  const { el, svg, button, toggleGroup } = M;

  const types = {};

  const CSS = `
    .mf-ch-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 6px 14px; margin-bottom: 6px; }
    .mf-ch-title { font-weight: 700; }
    .mf-ch-score { color: var(--mf-muted); font-size: 0.9em; }
    .mf-ch-score b { color: var(--mf-accent); }
    .mf-ch-stage svg { display: block; margin: 0 auto; max-height: 150px; }
    .mf-ch-prompt { margin: 8px 0 6px; font-weight: 600; }
    .mf-ch-choices { display: flex; flex-wrap: wrap; gap: 6px; }
    .mf-ch-choices button.mf-ch-right { background: var(--mf-accent-3); border-color: var(--mf-accent-3); color: #fff; }
    .mf-ch-choices button.mf-ch-wrong { background: #c0392b; border-color: #c0392b; color: #fff; }
    .mf-ch-choices button:disabled { cursor: default; opacity: 0.85; }
    .mf-ch-feedback { min-height: 2.6em; margin: 8px 0 2px; }
    .mf-ch-ok { color: var(--mf-accent-3); font-weight: 700; }
    .mf-ch-no { color: #c0392b; font-weight: 700; }
    .mf-ch-bar { height: 5px; background: var(--mf-faint); border-radius: 3px; margin-bottom: 6px; overflow: hidden; }
    .mf-ch-bar i { display: block; height: 100%; width: 0; background: var(--mf-accent); transition: width 0.25s; }
    .mf-ch-end { text-align: center; padding: 6px 0; }
    .mf-ch-big { font-size: 2em; font-weight: 700; color: var(--mf-accent); }
    .mf-ch-misses { text-align: left; margin: 6px auto; max-width: 30em; font-size: 0.9em; }
    .mf-ch-misses li { margin: 2px 0; }
    .mf-ch-stage .mf-ch-from { text-align: center; padding: 18px 0; font-size: 1.15em; }
    .mf-ch-stage.mf-tall svg { max-height: 190px; }
    .reveal .mf-ch-stage svg { max-height: 110px; }
    .reveal .mf-ch-stage.mf-tall svg { max-height: 170px; }
  `;

  function injectCss() {
    if (document.getElementById("mf-challenge-css")) return;
    const s = el("style", { id: "mf-challenge-css", text: CSS });
    document.head.appendChild(s);
  }

  function define(name, type) { types[name] = type; }

  function shell(root, type, opts) {
    injectCss();
    const length = Math.max(1, parseInt(opts.length, 10) || 10);
    const settings = {};
    type.settings.forEach((s) => { settings[s.id] = s.initial !== undefined ? s.initial : s.options[0].value; });

    // round state
    let questions = [];
    let index = -1;
    let score = 0;
    let answered = false;
    let misses = [];
    let current = null;

    const head = el("div", { class: "mf-ch-head" }, root);
    el("span", { class: "mf-ch-title", text: type.title }, head);
    const scoreEl = el("span", { class: "mf-ch-score" }, head);
    const setBox = el("div", { class: "mf-controls" }, root);
    const bar = el("div", { class: "mf-ch-bar" }, root);
    const barFill = el("i", {}, bar);
    const body = el("div", { class: "mf-ch-body" }, root);
    const ctl = el("div", { class: "mf-controls" }, root);

    // Settings change what the next round is made of, so changing one abandons the round in progress.
    type.settings.forEach((s) => {
      const box = el("div", { class: "mf-setting" }, setBox);
      el("span", { text: s.label + ": " }, box);
      const initial = Math.max(0, s.options.findIndex((o) => o.value === settings[s.id]));
      const g = el("span", { class: "mf-ch-group" }, box);
      toggleGroup(g, s.options.map((o) => o.label), (i) => { settings[s.id] = s.options[i].value; intro(); }, initial);
    });

    const api = (root.mfChallenge = {
      get state() { return { index, score, length, answered, misses: misses.slice(), settings: { ...settings } }; },
    });

    function status() {
      if (index < 0) scoreEl.innerHTML = `${length} questions`;
      else scoreEl.innerHTML = `Question ${Math.min(index + 1, length)} of ${length} · score <b>${score}</b>`;
      barFill.style.width = `${(Math.max(0, index + (answered ? 1 : 0)) / length) * 100}%`;
    }

    function intro() {
      index = -1; score = 0; misses = []; answered = false; current = null;
      body.innerHTML = ""; ctl.innerHTML = "";
      el("p", { class: "mf-ch-prompt", text: type.intro || "Ready?" }, body);
      button(ctl, "Start round", next);
      status();
    }

    function next() {
      if (index === -1) questions = type.round({ ...settings }, length);
      index += 1;
      if (index >= length) return finish();
      current = questions[index];
      answered = false;
      body.innerHTML = ""; ctl.innerHTML = "";
      const stage = el("div", { class: "mf-ch-stage" + (type.tall ? " mf-tall" : "") }, body);
      current.draw(stage, false);
      el("div", { class: "mf-ch-prompt", text: current.prompt }, body);
      const box = el("div", { class: "mf-ch-choices" }, body);
      current.buttons = current.choices.map((c) =>
        button(box, c.label, () => answer(c, stage)));
      current.buttons.forEach((b, i) => { if (current.choices[i].title) b.title = current.choices[i].title; });
      el("div", { class: "mf-ch-feedback", "aria-live": "polite" }, body);
      button(ctl, "Replay", () => current.play());
      status();
      current.play();
    }

    function answer(choice, stage) {
      if (answered) return;
      answered = true;
      const right = choice.id === current.answer;
      if (right) score += 1;
      else misses.push({ q: current, picked: choice });
      current.choices.forEach((c, i) => {
        const b = current.buttons[i];
        b.disabled = true;
        if (c.id === current.answer) b.classList.add("mf-ch-right");
        else if (c === choice) b.classList.add("mf-ch-wrong");
      });
      current.draw(stage, true);
      body.querySelector(".mf-ch-feedback").innerHTML =
        `<span class="${right ? "mf-ch-ok" : "mf-ch-no"}">${right ? "Correct." : "Not quite."}</span> ${current.explain(choice)}`;
      ctl.innerHTML = "";
      button(ctl, "Replay", () => current.play());
      button(ctl, index + 1 >= length ? "See result" : "Next", next);
      status();
    }

    function finish() {
      answered = false;
      body.innerHTML = ""; ctl.innerHTML = "";
      const box = el("div", { class: "mf-ch-end" }, body);
      el("div", { class: "mf-ch-big", text: `${score} / ${length}` }, box);
      const pct = score / length;
      el("p", { text: pct === 1 ? "A clean round." : pct >= 0.7 ? "Solid. The misses below are worth another listen." : "Keep at it: replay the misses, then go again." }, box);
      if (misses.length) {
        el("div", { text: "Missed:" }, box);
        const ul = el("ul", { class: "mf-ch-misses" }, box);
        misses.forEach((m) => {
          const c = m.q.choices.find((x) => x.id === m.q.answer);
          const li = el("li", {}, ul);
          button(li, "▶", () => m.q.play());
          li.appendChild(document.createTextNode(` ${c.label} (you said ${m.picked.label})`));
        });
      }
      button(ctl, "Play again", intro);
      index = length; status();
      scoreEl.innerHTML = `Round over · score <b>${score}</b> of ${length}`;
    }

    intro();
    return api;
  }

  M.challenge = { define, shell, types };

  M.register("challenge", (root, opts) => {
    const type = types[opts.type];
    if (!type) throw new Error(`unknown challenge type "${opts.type}"`);
    shell(root, type, opts);
  });

  // ------------------------------------------------------------------
  // Challenge type: name the interval.
  // ------------------------------------------------------------------
  const INTERVALS = {
    1: ["minor 2nd", "m2"], 2: ["major 2nd", "M2"], 3: ["minor 3rd", "m3"], 4: ["major 3rd", "M3"],
    5: ["perfect 4th", "P4"], 6: ["tritone", "TT"], 7: ["perfect 5th", "P5"], 8: ["minor 6th", "m6"],
    9: ["major 6th", "M6"], 10: ["minor 7th", "m7"], 11: ["major 7th", "M7"], 12: ["octave", "P8"],
  };
  const LEVELS = {
    easy: [3, 4, 5, 7, 12],
    medium: [2, 3, 4, 5, 7, 9, 10, 12],
    hard: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  };
  const LOW = 60, HIGH = 83; // keyboard range: C4 to B5

  const WHITE = [0, 2, 4, 5, 7, 9, 11];
  const isWhite = (m) => WHITE.includes(M.mod(m, 12));

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Draw the two-octave strip; highlight `lo` and `hi` when revealed.
  function drawKeys(stage, lo, hi, revealed) {
    const w = 30, h = 90, top = 6;
    const whites = [];
    for (let m = LOW; m <= HIGH; m++) if (isWhite(m)) whites.push(m);
    const W = whites.length * w;
    const s = svg("svg", { viewBox: `0 0 ${W + 2} ${h + top + 22}`, role: "img",
      "aria-label": revealed ? `Keyboard: ${M.midiName(lo)} and ${M.midiName(hi)}` : "Keyboard" }, stage);
    const color = (m) => (m === lo ? "#2f6fdf" : m === hi ? "#e0702b" : null);
    const x = new Map();
    whites.forEach((m, i) => {
      x.set(m, i * w + 1);
      const c = revealed && color(m);
      svg("rect", { x: i * w + 1, y: top, width: w, height: h, rx: 3, fill: c || "#fff", stroke: "#9aa5b1" }, s);
    });
    for (let m = LOW; m <= HIGH; m++) {
      if (isWhite(m) || !x.has(m - 1)) continue;
      const c = revealed && color(m);
      svg("rect", { x: x.get(m - 1) + w - 9, y: top, width: 18, height: h * 0.6, rx: 2, fill: c || "#2b333b", stroke: "#2b333b" }, s);
    }
    if (revealed) {
      [lo, hi].forEach((m) => {
        const cx = isWhite(m) ? x.get(m) + w / 2 : x.get(m - 1) + w;
        svg("text", { x: cx, y: top + h + 15, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: color(m), text: M.midiName(m) }, s);
      });
    }
  }

  function intervalQuestion(semis, mode) {
    const root = LOW + Math.floor(Math.random() * (HIGH - LOW - semis + 1));
    const top = root + semis;
    const f1 = M.midiToHz(root), f2 = M.midiToHz(top);
    return {
      semis, mode, root, top,
      prompt: "Which interval did you hear?",
      play() {
        if (mode === "harmonic") M.chord([f1, f2], { dur: 1.8, gain: 0.3 });
        else M.sequence([f1, f2], { step: 0.75, dur: 1.0, gain: 0.2 });
      },
      draw(stage, revealed) { stage.innerHTML = ""; drawKeys(stage, root, top, revealed); },
      explain() {
        const [name] = INTERVALS[semis];
        return `${M.midiName(root)} to ${M.midiName(top)}, played ${mode === "harmonic" ? "together" : "one after the other"}: ` +
          `${name === "octave" ? "an" : "a"} <b>${name}</b>, ${semis} semitone${semis > 1 ? "s" : ""}.`;
      },
    };
  }

  define("intervals", {
    title: "Name the interval",
    intro: "Two notes will play. Name the distance between them. A round is a handful of questions; choose the intervals and the sound first.",
    settings: [
      { id: "level", label: "Intervals", initial: "easy", options: [
        { value: "easy", label: "Easy · 5" }, { value: "medium", label: "Medium · 8" }, { value: "hard", label: "All 12" }] },
      { id: "sound", label: "Sound", initial: "mixed", options: [
        { value: "mixed", label: "Mixed" }, { value: "melodic", label: "One after the other" }, { value: "harmonic", label: "Together" }] },
    ],
    round(settings, length) {
      const pool = LEVELS[settings.level];
      const picks = [];
      while (picks.length < length) {
        let bag = shuffle(pool.slice());
        // do not repeat the previous interval across a bag boundary
        if (picks.length && bag[0] === picks[picks.length - 1]) bag.push(bag.shift());
        picks.push(...bag);
      }
      return picks.slice(0, length).map((semis) => {
        const mode = settings.sound === "mixed" ? (Math.random() < 0.5 ? "melodic" : "harmonic") : settings.sound;
        const q = intervalQuestion(semis, mode);
        q.choices = pool.slice().sort((a, b) => a - b).map((s) => ({ id: s, label: INTERVALS[s][0], title: `${INTERVALS[s][1]} · ${s} semitones` }));
        q.answer = semis;
        return q;
      });
    },
  });

  // ------------------------------------------------------------------
  // Challenge type: spot the Tonnetz move (P, L, R and two-step moves).
  // The Tonnetz math is duplicated in small form from tonnetz.js (spelling, neighbours, lattice).
  // ------------------------------------------------------------------
  const LETTERS = ["C", "D", "E", "F", "G", "A", "B"], LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
  const ACC = { "-1": "♭", 0: "", 1: "♯" };
  const MAJ_ROOT = ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  const MIN_ROOT = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "G♯", "A", "B♭", "B"];
  const accOf = (pc, l) => mod12(pc - LETTER_PC[l] + 6) - 6;
  const mod12 = (n) => ((n % 12) + 12) % 12;

  // A spelled triad: root pitch class, quality, and root letter index (so the spelling can follow the moves).
  const startTriad = (root, major) => ({ root, major, li: LETTERS.indexOf((major ? MAJ_ROOT : MIN_ROOT)[root][0]) });
  const noteName = (pc, l) => { const d = accOf(pc, l); return d in ACC ? LETTERS[l] + ACC[d] : null; };
  function spell(t) { // [root, third, fifth] names, or null if a double accidental would be needed
    const names = [[0, 0], [t.major ? 4 : 3, 2], [7, 4]].map(([semis, steps]) => noteName(t.root + semis, (t.li + steps) % 7));
    return names.includes(null) ? null : names;
  }
  const triadLabel = (t) => { const n = spell(t); return n && `${n[0]} ${t.major ? "major" : "minor"}`; };
  const triadPcs = (t) => [t.root, t.root + (t.major ? 4 : 3), t.root + 7].map(mod12);

  // One P, L or R step. L and R move the root letter a third up or down (see the Tonnetz widget).
  function step(t, op) {
    if (op === "P") return { root: t.root, major: !t.major, li: t.li };
    const up = (op === "L") === t.major || (op === "R" && !t.major);
    const root = t.major ? mod12(t.root + (op === "R" ? 9 : 4)) : mod12(t.root + (op === "R" ? 3 : 8));
    return { root, major: !t.major, li: (t.li + (up ? 2 : 5)) % 7 };
  }
  const applyOps = (t, ops) => { const chain = [t]; [...ops].forEach((o) => chain.push(step(chain[chain.length - 1], o))); return chain; };

  // Voicing: the first chord near middle C, the second moved by the smallest total motion from it.
  function voicings(a, b) {
    let r = 60 + a.root; if (r > 66) r -= 12;
    const A = [r, r + (a.major ? 4 : 3), r + 7];
    const pb = triadPcs(b);
    const near = (pc, m) => m + (mod12(pc - m + 6) - 6);
    let best = null, bd = Infinity;
    [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach((p) => {
      const B = A.map((m, i) => near(pb[p[i]], m));
      const d = B.reduce((s, m, i) => s + Math.abs(m - A[i]), 0);
      if (d < bd && new Set(B).size === 3) { bd = d; best = B; }
    });
    return [A, best];
  }

  const DOWN_UP = { 1: "up a semitone", 11: "down a semitone", 2: "up a whole tone", 10: "down a whole tone" };
  function stepText(a, b, op) {
    const na = spell(a), nb = spell(b), pa = triadPcs(a), pb = triadPcs(b);
    const i = pa.findIndex((p) => !pb.includes(p)), j = pb.findIndex((p) => !pa.includes(p));
    const shared = na.filter((_, k) => pb.includes(pa[k]));
    return `<b>${op}</b>: ${triadLabel(a)} → ${triadLabel(b)}. ${shared.join(" and ")} stay; ${na[i]} moves ${DOWN_UP[mod12(pb[j] - pa[i])]} to ${nb[j]}.`;
  }

  // The small Tonnetz patch: nodes are pitch classes (pc = 7i + 4j); up triangles are major, down triangles minor.
  function patch(chain, spelledAll) {
    const S = 46, H = S * Math.sqrt(3) / 2, rows = 6, cols = 9;
    const pos = (i, j) => ({ x: S * (i + j / 2), y: -H * j });
    const tris = [];
    for (let j = 0; j < rows; j++) for (let i = -3; i < cols; i++) {
      const n = [i, j], a = [i + 1, j], b = [i, j + 1], c = [i + 1, j + 1], pc = mod12(7 * i + 4 * j);
      tris.push({ k: [n, a, b], major: true, root: pc });
      tris.push({ k: [a, b, c], major: false, root: mod12(pc + 4) });
    }
    tris.forEach((t) => {
      t.pts = t.k.map(([i, j]) => pos(i, j));
      t.keys = t.k.map((k) => k.join(","));
      t.cx = t.pts.reduce((s, p) => s + p.x, 0) / 3; t.cy = t.pts.reduce((s, p) => s + p.y, 0) / 3;
    });
    const shares = (u, v) => u.keys.filter((k) => v.keys.includes(k));
    const walk = (t0) => { // follow the chain through adjacent triangles
      const out = [t0];
      for (let n = 1; n < chain.length; n++) {
        const prev = out[out.length - 1];
        const nx = tris.find((t) => t !== prev && shares(prev, t).length === 2 && t.major === chain[n].major && t.root === chain[n].root);
        if (!nx) return null;
        out.push(nx);
      }
      return out;
    };
    // choose the start triangle closest to the middle of the lattice
    const mid = { x: S * (cols / 2 - 1), y: -H * (rows / 2) };
    const starts = tris.filter((t) => t.major === chain[0].major && t.root === chain[0].root)
      .sort((u, v) => Math.hypot(u.cx - mid.x, u.cy - mid.y) - Math.hypot(v.cx - mid.x, v.cy - mid.y));
    let path = null;
    for (const t of starts) { path = walk(t); if (path) break; }
    const xs = path.flatMap((t) => t.pts.map((p) => p.x)), ys = path.flatMap((t) => t.pts.map((p) => p.y));
    const pad = 30, cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const w = Math.max(Math.max(...xs) - Math.min(...xs) + 2 * pad, 420), h = Math.max(Math.max(...ys) - Math.min(...ys) + 2 * pad, 200);
    return { tris, path, shares, view: [cx - w / 2, cy - h / 2, w, h], pos };
  }

  function drawPatch(stage, chain, names) {
    const { tris, path, shares, view, pos } = patch(chain);
    const s = svg("svg", { viewBox: view.join(" "), role: "img", "aria-label": `Tonnetz patch: ${names.join(" to ")}` }, stage);
    const [vx, vy, vw, vh] = view;
    const seen = new Set();
    const colors = ["#2f6fdf", "#8a8f98", "#e0702b"];
    const fillOf = (idx) => (idx === 0 ? colors[0] : idx === path.length - 1 ? colors[2] : colors[1]);
    tris.forEach((t) => {
      if (!path.some((q) => Math.hypot(q.cx - t.cx, q.cy - t.cy) < 1.9 * 46 * 0.58 * 2)) return; // only the neighbourhood of the move
      const idx = path.indexOf(t);
      svg("polygon", { points: t.pts.map((p) => `${p.x},${p.y}`).join(" "), fill: idx >= 0 ? fillOf(idx) : "none",
        opacity: idx >= 0 ? 0.3 : 1, stroke: "#c3cad2", "stroke-width": 1 }, s);
    });
    // shared edges between consecutive triangles, drawn thick
    for (let n = 1; n < path.length; n++) {
      const [k1, k2] = shares(path[n - 1], path[n]);
      const p1 = path[n].pts[path[n].keys.indexOf(k1)], p2 = path[n].pts[path[n].keys.indexOf(k2)];
      svg("line", { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: "#1f2933", "stroke-width": 4, "stroke-linecap": "round" }, s);
    }
    // note nodes: spelled names for the notes of the triads, plain names for the rest
    const spelledPc = new Map();
    chain.forEach((t) => spell(t).forEach((n, k) => spelledPc.set(triadPcs(t)[k], n)));
    path.forEach((t) => t.keys.forEach((k, m) => {
      if (seen.has(k)) return; seen.add(k);
      const p = t.pts[m], pc = mod12(7 * t.k[m][0] + 4 * t.k[m][1]);
      svg("circle", { cx: p.x, cy: p.y, r: 13, fill: "#fff", stroke: "#1f2933", "stroke-width": 1.5 }, s);
      svg("text", { x: p.x, y: p.y + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 700, text: spelledPc.get(pc) || M.pcName(pc) }, s);
    }));
    const lbl = (idx, text) => svg("text", { x: view[0] + 8, y: view[1] + 18 + idx * 16, "font-size": 11, "font-weight": 700, fill: idx === 0 ? colors[0] : colors[2], text }, s);
    lbl(0, `1: ${names[0]}`);
    lbl(1, `2: ${names[names.length - 1]}`);
  }

  const TM_LEVELS = {
    easy: ["P", "L", "R"],
    medium: ["P", "L", "R", "LR", "RL"],
    hard: ["P", "L", "R", "PL", "PR", "LP", "LR", "RP", "RL"],
  };
  const TM_TITLE = {
    P: "Parallel: same root, major ↔ minor", L: "Leading-tone exchange", R: "Relative: major ↔ its relative minor",
  };

  function moveQuestion(ops, mode) {
    let chain, names, tries = 0;
    do { // random start; retry if any chord needs a double accidental
      chain = applyOps(startTriad(Math.floor(Math.random() * 12), Math.random() < 0.5), ops);
      names = chain.map(triadLabel);
      tries++;
    } while (names.some((n) => !n) && tries < 200);
    const a = chain[0], b = chain[chain.length - 1];
    const [VA, VB] = voicings(a, b);
    return {
      ops, mode, chain,
      prompt: `The first chord is ${names[0]}. Which move led to the second?`,
      play() {
        const fa = VA.map(M.midiToHz), fb = VB.map(M.midiToHz);
        if (mode === "broken") { M.sequence(fa, { step: 0.22, dur: 0.9, gain: 0.2 }); M.sequence(fb, { step: 0.22, dur: 1.2, gain: 0.2, at: 1.3 }); }
        else { M.chord(fa, { dur: 1.2, gain: 0.3 }); M.chord(fb, { dur: 1.5, gain: 0.3, at: 1.4 }); }
      },
      draw(stage, revealed) {
        stage.innerHTML = "";
        if (!revealed) { el("div", { class: "mf-ch-from", html: `<b>${names[0]}</b> → ?` }, stage); return; }
        drawPatch(stage, chain, names);
      },
      explain() {
        const steps = [...ops].map((op, i) => stepText(chain[i], chain[i + 1], op));
        return ops.length === 1 ? steps[0] : `${ops.split("").join(" then ")}: ${steps.join(" ")}`;
      },
    };
  }

  define("tonnetz-moves", {
    title: "Spot the Tonnetz move",
    tall: true,
    intro: "Two triads will play, one after the other. The first is named; name the move that took it to the second. A round is a handful of questions; choose the moves and the sound first.",
    settings: [
      { id: "level", label: "Moves", initial: "easy", options: [
        { value: "easy", label: "Easy · P L R" }, { value: "medium", label: "Medium · + LR RL" }, { value: "hard", label: "Hard · all two-step" }] },
      { id: "sound", label: "Sound", initial: "block", options: [
        { value: "block", label: "Block chords" }, { value: "broken", label: "Broken chords" }] },
    ],
    round(settings, length) {
      const pool = TM_LEVELS[settings.level];
      const picks = [];
      while (picks.length < length) {
        const bag = shuffle(pool.slice());
        if (picks.length && bag[0] === picks[picks.length - 1]) bag.push(bag.shift());
        picks.push(...bag);
      }
      return picks.slice(0, length).map((ops) => {
        const q = moveQuestion(ops, settings.sound);
        q.choices = pool.map((o) => ({ id: o, label: o, title: o.length === 1 ? TM_TITLE[o] : `${o[0]} then ${o[1]}` }));
        q.answer = ops;
        return q;
      });
    },
  });
})();
