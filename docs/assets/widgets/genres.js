// Genre widgets (genres unit). Load after guitar.js and guitar-chords.js: chords come from the shared chord engine.
//
//   form-grid     A looping form drawn as bar boxes that light up as the chords play.
//     data-presets="Name = I I I I IV IV I I V IV I I | note ; Name2 = …"   (Roman numerals on I–VII, optional ♭ or ♯ prefix;
//                                                                              one box per bar, four boxes per row)
//     data-key="A"  data-speed="1.2" (seconds per bar)  data-position="5" (fretboard position of the voicings)
//     Chord quality: a toggle, "Triads" (as the sources give them) or "Sevenths" (all dominant 7th, as the 12-bar lesson plays them).
//   blues-scale   The blues scale 1 ♭3 4 ♭5 5 ♭7 in a key: chord tones and blue notes marked, playable alone or over the I chord.
//     data-key="A"
(function () {
  "use strict";
  const M = window.Musifold;
  const G = M.guitar;
  const { el, button, toggleGroup, controls, mod } = M;

  const CSS = `
    .mf-fg { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin: 8px 0; }
    .mf-fg-bar { border: 1px solid var(--mf-faint); border-radius: 6px; padding: 5px 4px 4px; text-align: center; cursor: pointer; background: var(--mf-bg, transparent); transition: background 0.12s, border-color 0.12s; }
    .mf-fg-bar small { display: block; color: var(--mf-muted); font-size: 0.7em; }
    .mf-fg-bar b { font-size: 1.05em; }
    .mf-fg-bar i { display: block; font-style: normal; color: var(--mf-muted); font-size: 0.85em; }
    .mf-fg-bar.mf-fg-1 { box-shadow: inset 0 -3px 0 var(--mf-accent); }
    .mf-fg-bar.mf-fg-4 { box-shadow: inset 0 -3px 0 var(--mf-accent-2, #b8860b); }
    .mf-fg-bar.mf-fg-5 { box-shadow: inset 0 -3px 0 var(--mf-accent-3, #2e8b57); }
    .mf-fg-bar.mf-on { background: var(--mf-accent); border-color: var(--mf-accent); color: #fff; }
    .mf-fg-bar.mf-on small, .mf-fg-bar.mf-on i { color: #fff; }
    .mf-fg-read { min-height: 2.4em; }
    .mf-bs { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
    .mf-bs button { min-width: 54px; line-height: 1.25; }
    .mf-bs button small { display: block; color: var(--mf-muted); font-size: 0.72em; }
    .mf-bs button.mf-bs-blue { border-color: #c0392b; }
    .mf-bs button.mf-bs-chord { border-color: var(--mf-accent-3, #2e8b57); }
    .mf-bs button.mf-on { background: var(--mf-accent); border-color: var(--mf-accent); color: #fff; }
    .mf-bs button.mf-on small { color: #fff; }
    .reveal .mf-fg { margin: 4px 0; }
  `;
  function injectCss() {
    if (document.getElementById("mf-genres-css")) return;
    document.head.appendChild(el("style", { id: "mf-genres-css", text: CSS }));
  }

  // Tonic choices: name and pitch class (names as the chord engine spells them).
  const KEYS = [["A", 9], ["E", 4], ["C", 0], ["B♭", 10]];
  const ROMAN = { I: 0, II: 2, III: 4, IV: 5, V: 7, VI: 9, VII: 11 };

  function romanRoot(tok, tonic) {
    const m = /^([♭♯]?)(VII|VI|IV|V|III|II|I)$/.exec(tok);
    if (!m) throw new Error(`form-grid: unknown numeral ${tok}`);
    const off = ROMAN[m[2]] + (m[1] === "♭" ? -1 : m[1] === "♯" ? 1 : 0);
    return M.pcName(tonic + off);
  }

  function parsePresets(opts) {
    return (opts.presets || "= I I I I | ").split(";").map((p) => p.trim()).filter(Boolean).map((p) => {
      const eq = p.indexOf("=");
      const [nums, note = ""] = p.slice(eq + 1).split("|").map((x) => x.trim());
      return { name: p.slice(0, eq).trim(), nums: nums.split(/\s+/), note };
    });
  }

  M.register("form-grid", (root, opts) => {
    injectCss();
    const presets = parsePresets(opts);
    let P = 0, bar = 0, timer = null, sevenths = false;
    let key = Math.max(0, KEYS.findIndex((k) => k[0] === (opts.key || "A")));
    let speed = Number(opts.speed || 1.2);
    const near = Number(opts.position || 5);
    let chords = [], voicings = [], boxes = [];

    if (presets.length > 1) {
      toggleGroup(controls(root), presets.map((p) => p.name), (i) => { P = i; stop(); build(); go(0, false); });
    }
    const ctl = controls(root);
    const playBtn = button(ctl, "▶ Play", () => (timer ? stop() : play()));
    button(ctl, "◀", () => { stop(); go(bar - 1, true); });
    button(ctl, "▶|", () => { stop(); go(bar + 1, true); });
    el("span", { text: "key" }, ctl);
    toggleGroup(ctl, KEYS.map((k) => k[0]), (i) => { key = i; build(); go(bar, false); }, key);
    toggleGroup(ctl, ["Triads", "Sevenths"], (i) => { sevenths = i === 1; build(); go(bar, false); });
    const sp = el("label", { text: "speed" }, ctl);
    const spIn = el("input", { type: "range", min: 0.5, max: 2.5, step: 0.1, value: 3 - speed, style: "width:90px" }, sp);
    spIn.addEventListener("input", () => (speed = 3 - Number(spIn.value)));
    const grid = el("div", { class: "mf-fg" }, root);
    const read = el("div", { class: "mf-readout mf-fg-read" }, root);

    function build() {
      const pr = presets[P];
      let c = near;
      chords = pr.nums.map((n) => G.parseChord(romanRoot(n, KEYS[key][1]) + (sevenths ? "7" : "")));
      voicings = chords.map((ch) => {
        const v = G.choose(G.candidates(ch, "full"), c) || { frets: [null, null, null, null, null, null] };
        c = G.center(v.frets);
        return v;
      });
      grid.innerHTML = "";
      boxes = pr.nums.map((n, i) => {
        const b = el("div", { class: `mf-fg-bar mf-fg-${n === "I" ? 1 : n === "IV" ? 4 : n === "V" ? 5 : 0}`, role: "button", tabindex: 0 }, grid);
        b.innerHTML = `<small>bar ${i + 1}</small><b>${n}${sevenths ? "7" : ""}</b><i>${chords[i].name}</i>`;
        b.addEventListener("click", () => { stop(); go(i, true); });
        return b;
      });
    }

    function go(i, sound) {
      const n = chords.length;
      bar = mod(i, n);
      boxes.forEach((b, j) => b.classList.toggle("mf-on", j === bar));
      const ph = Math.floor(bar / 4) + 1;
      read.innerHTML = `Bar ${bar + 1} of ${n} (line ${ph}): <b>${chords[bar].name}</b>.` +
        (presets[P].note ? `<br><span style="color:var(--mf-muted)">${presets[P].note}</span>` : "");
      if (sound) {
        const midis = G.midisOf(voicings[bar].frets).filter((m) => m !== null);
        G.pluckAll(midis);
      }
    }
    function play() {
      playBtn.textContent = "⏸ Pause";
      go(bar, true);
      const tick = () => { go(bar + 1, true); timer = setTimeout(tick, speed * 1000); };
      timer = setTimeout(tick, speed * 1000);
    }
    function stop() { clearTimeout(timer); timer = null; playBtn.textContent = "▶ Play"; }

    build();
    go(0, false);
  });

  // ------------------------------------------------------------------
  M.register("blues-scale", (root, opts) => {
    injectCss();
    let key = Math.max(0, KEYS.findIndex((k) => k[0] === (opts.key || "A")));
    // degree label, semitones above the tonic, kind
    const DEG = [["1", 0, "chord"], ["♭3", 3, "blue"], ["4", 5, ""], ["♭5", 6, "blue"], ["5", 7, "chord"], ["♭7", 10, "chord"]];
    const ctl = controls(root);
    toggleGroup(ctl, KEYS.map((k) => k[0]), (i) => { key = i; draw(); }, key);
    const row = el("div", { class: "mf-bs" }, root);
    const ctl2 = controls(root);
    const read = el("div", { class: "mf-readout" }, root);
    const base = () => 48 + KEYS[key][1] + (KEYS[key][1] < 4 ? 12 : 0); // tonic near middle C
    const hz = (m) => M.midiToHz(m);
    const scaleMidis = () => DEG.map((d) => base() + d[1]).concat([base() + 12]);
    const playScale = () => M.sequence(scaleMidis().map(hz), { step: 0.32, dur: 0.45 });
    const playChord = () => M.chord([0, 4, 7, 10].map((s) => hz(base() - 12 + s)), { dur: 2.6 });

    button(ctl2, "▶ Scale", playScale);
    button(ctl2, "▶ I7 chord", playChord);
    button(ctl2, "▶ Scale over the chord", () => { playChord(); playScale(); });

    function draw() {
      row.innerHTML = "";
      DEG.forEach(([lab, s, kind]) => {
        const b = button(row, "", () => { M.tone(hz(base() + s), { dur: 0.9 }); });
        b.className = kind ? `mf-bs-${kind}` : "";
        b.innerHTML = `<b>${M.pcName(KEYS[key][1] + s)}</b><small>${lab}${kind === "blue" ? " blue" : kind === "chord" ? " chord tone" : ""}</small>`;
      });
      const t = KEYS[key][0];
      read.innerHTML = `${t} blues scale: ${DEG.map((d) => M.pcName(KEYS[key][1] + d[1])).join(" ")}. ` +
        `Green: notes of the ${t}7 chord (${[0, 4, 7, 10].map((s) => M.pcName(KEYS[key][1] + s)).join(" ")}). Red: the blue notes ♭3 and ♭5, which are not in that chord (it has the major third, a half step above ♭3).`;
    }
    draw();
  });
})();
