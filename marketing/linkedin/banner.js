// Draws the stars and the mini bridge for a LinkedIn banner. Same seeded stars every time, so renders match.
const mark =
  '<svg viewBox="0 0 192 274"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a2ff5"/><stop offset="1" stop-color="#0d6efd"/></linearGradient></defs><polygon points="192,0 192,60 80,105 192,145 192,205 0,274 0,212 107,175 0,136 0,76" fill="url(#g)"/></svg>';

function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function stars(banner, count, seed, keepOut = []) {
  const rand = seeded(seed);
  const { width: w, height: h } = banner.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const size = rand() < 0.15 ? 2.4 : rand() < 0.5 ? 1.6 : 1.1;
    const glow = rand();
    if (keepOut.some(([x1, y1, x2, y2]) => x > x1 && x < x2 && y > y1 && y < y2)) continue;
    const s = document.createElement("span");
    s.className = "star";
    Object.assign(s.style, {
      left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px`,
      opacity: 0.25 + glow * 0.6,
      boxShadow: size > 2 ? "0 0 6px rgba(255,255,255,.8)" : "none",
    });
    banner.prepend(s);
  }
}

// people / startups: [{ icon, t, d }], lit: [personRow, startupRow]
function bridge(el, { people, startups, lit, cardWidth = 0.36, hub = 56 }) {
  const { width: w, height: h } = el.getBoundingClientRect();
  const rows = people.map((_, i) => ((i + 0.5) / people.length) * h);
  const cw = w * cardWidth;
  const cx = w / 2, cy = h / 2;
  const left = (y) => `M ${cw} ${y} C ${cw + (cx - hub / 2 - cw) * 0.6} ${y}, ${cx - hub / 2 - (cx - hub / 2 - cw) * 0.6} ${cy}, ${cx - hub / 2} ${cy}`;
  const right = (y) => `M ${cx + hub / 2} ${cy} C ${cx + hub / 2 + (w - cw - cx - hub / 2) * 0.6} ${cy}, ${w - cw - (w - cw - cx - hub / 2) * 0.6} ${y}, ${w - cw} ${y}`;
  let svg = `<svg class="lines" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="lit" gradientUnits="userSpaceOnUse" x1="${cw}" y1="0" x2="${w - cw}" y2="0"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>`;
  rows.forEach((y, i) => (svg += `<path class="line ${i === lit[0] ? "on" : ""}" d="${left(y)}"/>`));
  rows.forEach((y, i) => (svg += `<path class="line ${i === lit[1] ? "on" : ""}" d="${right(y)}"/>`));
  svg += "</svg>";
  const card = (item, i, side) =>
    `<div class="card glass ${side} ${i === lit[side === "person" ? 0 : 1] ? "on" : ""}" style="top:${rows[i]}px;${side === "person" ? "left:0" : "right:0"};width:${cw}px">` +
    `<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[item.icon]}</svg></span>` +
    `<span><span class="t">${item.t}</span><span class="d">${item.d}</span></span></div>`;
  el.innerHTML =
    svg +
    people.map((p, i) => card(p, i, "person")).join("") +
    startups.map((s, i) => card(s, i, "startup")).join("") +
    `<div class="hub" style="left:${cx}px;top:${cy}px;width:${hub}px;height:${hub}px">${mark.replace("<svg", `<svg style="height:${hub * 0.5}px;width:auto"`)}</div>` +
    `<div class="matched" style="left:${cx}px;top:${cy + hub / 2 + 8}px">✓ Matched</div>`;
}
