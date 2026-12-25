const tree = document.getElementById("tree");
const snowLayer = document.getElementById("snow-layer");

// Christmas bulb colors: red, warm white, gold, and icy blue.
const bulbColors = ["#ff2638", "#fff5cf", "#ffd34e", "#9be7ff", "#ff6bcb"];

// Place each bulb inside the triangular tree silhouette.
const bulbCount = 68;

for (let i = 0; i < bulbCount; i++) {
  const bulb = document.createElement("span");
  bulb.className = "light";

  const y = 7 + Math.random() * 88;       // top-to-bottom percentage
  const halfWidth = 50 * (y / 100);      // triangle widens toward its base
  const x = 50 + (Math.random() * 2 - 1) * halfWidth * 0.91;
  const color = bulbColors[Math.floor(Math.random() * bulbColors.length)];

  bulb.style.left = `${x}%`;
  bulb.style.top = `${y}%`;
  bulb.style.setProperty("--bulb-color", color);
  bulb.style.setProperty("--size", `${5 + Math.random() * 6}px`);
  bulb.style.setProperty("--duration", `${0.55 + Math.random() * 1.7}s`);
  bulb.style.setProperty("--delay", `${Math.random() * 2.5}s`);

  tree.appendChild(bulb);
}

// Snowflakes fall continuously across the whole screen.
let snowflakes = [];

function makeSnow() {
  snowflakes.forEach((flake) => flake.remove());
  snowflakes = [];

  const count = Math.min(105, Math.max(35, Math.floor(window.innerWidth / 7)));

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "✦";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${9 + Math.random() * 13}px`;
    flake.style.opacity = `${0.35 + Math.random() * 0.65}`;

    const seconds = 5 + Math.random() * 8;
    const drift = Math.random() * 90 - 45;

    flake.animate(
      [
        { transform: "translate3d(0, -5vh, 0) rotate(0deg)" },
        { transform: `translate3d(${drift}px, 110vh, 0) rotate(360deg)` }
      ],
      {
        duration: seconds * 1000,
        iterations: Infinity,
        delay: -Math.random() * seconds * 1000,
        easing: "linear"
      }
    );

    snowLayer.appendChild(flake);
    snowflakes.push(flake);
  }
}

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(makeSnow, 200);
});

makeSnow();
