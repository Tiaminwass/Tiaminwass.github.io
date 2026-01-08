const cursor = document.querySelector(".cursor");
const trail = document.querySelector(".trail");
const glow = document.querySelector(".glow");

let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
let tx = cx, ty = cy;

const lerp = (a, b, t) => a + (b - a) * t;

document.addEventListener("mousemove", (e) => {
  cx = e.clientX;
  cy = e.clientY;

  // cursor hemen gelsin
  if (cursor) {
    cursor.style.left = cx + "px";
    cursor.style.top = cy + "px";
  }

  // glow biraz geriden gelsin
  if (glow) {
    glow.style.left = cx + "px";
    glow.style.top = cy + "px";
  }
});

// trail yumuşak takip
function tick(){
  tx = lerp(tx, cx, 0.18);
  ty = lerp(ty, cy, 0.18);

  if (trail) {
    trail.style.left = tx + "px";
    trail.style.top = ty + "px";
  }

  requestAnimationFrame(tick);
}
tick();

// click shock (minik pulse)
document.addEventListener("click", () => {
  if (!cursor) return;
  cursor.animate(
    [
      { transform: "translate(-50%,-50%) scale(1)" },
      { transform: "translate(-50%,-50%) scale(1.9)" },
      { transform: "translate(-50%,-50%) scale(1)" }
    ],
    { duration: 260, easing: "ease-out" }
  );
});
