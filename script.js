// ------------------------------------------------------------
// Bunting (colourful flags at top and bottom)
// ------------------------------------------------------------
const COLORS = ["#ffd400", "#c4005f", "#00a6a6", "#ff8a00", "#1b2a9b", "#ffffff"];

function buildBunting(id) {
  const el = document.getElementById(id);
  for (let i = 0; i < 26; i++) {
    const flag = document.createElement("div");
    flag.className = "pennant";
    flag.style.background = COLORS[i % COLORS.length];
    flag.style.animationDelay = (i % 7) * -0.4 + "s";
    el.appendChild(flag);
  }
}
buildBunting("bunting-top");
buildBunting("bunting-bottom");

// ------------------------------------------------------------
// Scrolling ticker
// ------------------------------------------------------------
const line =
  "★ ਲੱਖ ਲੱਖ ਵਧਾਈਆਂ ★ HAPPY 25TH ANNIVERSARY ★ SILVER JUBILEE ★ BALLE BALLE! ★ 25 SAAL MUBARAK ★ ";
document.getElementById("marquee").innerHTML =
  "<span>" + line.repeat(3) + "</span><span>" + line.repeat(3) + "</span>";

// ------------------------------------------------------------
// Editable names (saved in the browser so they stay after reload)
// ------------------------------------------------------------
const coupleEl = document.getElementById("couple-names");
const dearEl = document.getElementById("dear-name");
const senderEl = document.getElementById("sender-name");
const madeByEl = document.getElementById("made-by");

function syncNames() {
  dearEl.textContent = coupleEl.textContent.trim() || "Beautiful Couple";
  const s = senderEl.textContent.trim();
  madeByEl.textContent = s && s !== "Your Name" ? s : "a very happy guest";
}

try {
  const c = localStorage.getItem("anniv-couple");
  const s = localStorage.getItem("anniv-sender");
  if (c) coupleEl.textContent = c;
  if (s) senderEl.textContent = s;
} catch (e) {}
syncNames();

coupleEl.addEventListener("input", () => {
  syncNames();
  try { localStorage.setItem("anniv-couple", coupleEl.textContent); } catch (e) {}
});
senderEl.addEventListener("input", () => {
  syncNames();
  try { localStorage.setItem("anniv-sender", senderEl.textContent); } catch (e) {}
});
// Stop Enter from adding line breaks in the editable names
[coupleEl, senderEl].forEach((el) =>
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); el.blur(); }
  })
);

// ------------------------------------------------------------
// Confetti – "Balle Balle!" button
// ------------------------------------------------------------
const EMOJI = ["🎉", "✨", "🌼", "💛", "🥁", "🪔", "💃", "🕺", "🌸", "🎊", "💍"];

document.getElementById("celebrate").addEventListener("click", () => {
  const count = window.innerWidth < 600 ? 30 : 50; // fewer on phones
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "confetti";
    p.textContent = EMOJI[Math.floor(Math.random() * EMOJI.length)];
    p.style.left = Math.random() * 100 + "%";
    p.style.fontSize = 22 + Math.random() * 26 + "px";
    p.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    p.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 7000);
  }
});
