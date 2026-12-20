// Підсвічування клавіш при натисканні на фізичній клавіатурі
// та перемикачі Caps / Num / Scroll Lock.
const lastOut = document.getElementById("last");
const toggles = { CapsLock: "led-caps", NumLock: "led-num", ScrollLock: "led-scroll" };

function keysFor(code) {
  return document.querySelectorAll(`.key[data-code="${code}"]`);
}

function toggleLock(code) {
  const led = document.getElementById(toggles[code]);
  const on = led.classList.toggle("on");
  keysFor(code).forEach((k) => k.classList.toggle("locked", on));
}

document.addEventListener("keydown", (e) => {
  const keys = keysFor(e.code);
  if (!keys.length) return;
  e.preventDefault();
  keys.forEach((k) => k.classList.add("pressed"));
  lastOut.textContent = e.key === " " ? "Space" : e.key;
  if (toggles[e.code] && !e.repeat) toggleLock(e.code);
});

document.addEventListener("keyup", (e) => {
  keysFor(e.code).forEach((k) => k.classList.remove("pressed"));
});

// Клік мишкою
document.querySelectorAll(".key").forEach((key) => {
  key.addEventListener("click", () => {
    const code = key.dataset.code;
    lastOut.textContent = key.getAttribute("aria-label");
    if (toggles[code]) toggleLock(code);
  });
});

// Num Lock увімкнений за замовчуванням, як на справжній клавіатурі
toggleLock("NumLock");
