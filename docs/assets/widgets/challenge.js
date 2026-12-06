// Challenge widgets: a reusable round / score / feedback shell plus challenge types that plug into it.
//
//   <div class="mf-widget" data-widget="challenge" data-type="intervals" data-length="10"></div>
//
// A challenge type is registered with `Musifold.challenge.define(name, type)`:
//   type.title                        heading shown in the widget
//   type.settings                     [{ id, label, options: [{ value, label }], initial }]  (difficulty, sound, ...)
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
    .reveal .mf-ch-stage svg { max-height: 110px; }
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
      const stage = el("div", { class: "mf-ch-stage" }, body);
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
})();
