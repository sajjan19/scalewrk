// A shooting star from (x1, y1), the faint tail, to (x2, y2), the bright head.
function shootingStar(banner, x1, y1, x2, y2, thick = 3) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const tail = document.createElement("span");
  Object.assign(tail.style, {
    position: "absolute", left: x1 + "px", top: y1 - thick / 2 + "px", width: len + "px", height: thick + "px",
    transformOrigin: "0 50%", transform: `rotate(${angle}deg)`, borderRadius: thick + "px",
    background: "linear-gradient(90deg, rgba(167,139,250,0) 0%, rgba(167,139,250,.25) 35%, rgba(199,210,254,.7) 75%, #fff 100%)",
    filter: "drop-shadow(0 0 4px rgba(199,210,254,.8))",
  });
  const head = document.createElement("span");
  const r = thick * 2.2;
  Object.assign(head.style, {
    position: "absolute", left: x2 - r / 2 + "px", top: y2 - r / 2 + "px", width: r + "px", height: r + "px",
    borderRadius: "50%", background: "#fff",
    boxShadow: `0 0 ${thick * 4}px ${thick}px rgba(255,255,255,.9), 0 0 ${thick * 12}px ${thick * 3}px rgba(167,139,250,.55)`,
  });
  banner.append(tail, head);
}
