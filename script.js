const TOTAL_SEC = 40;
let timers = [];
let typeTimer = null;
let tickInterval = null;

function clearAll() {
  timers.forEach((t) => clearTimeout(t));
  timers = [];
  clearInterval(typeTimer);
  clearInterval(tickInterval);
}

function beep(freq = 520, duration = 0.08) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

function typeText(el, text, speed = 35) {
  clearInterval(typeTimer);
  el.textContent = "";
  let i = 0;
  typeTimer = setInterval(() => {
    el.textContent += text[i] || "";
    i += 1;
    if (i >= text.length) clearInterval(typeTimer);
  }, speed);
}

function runScene() {
  clearAll();

  const bus = document.getElementById("bus");
  const bubble = document.getElementById("bubble");
  const character = document.getElementById("character");
  const mouth = document.getElementById("mouth-path");
  const phone = document.getElementById("phone");
  const eta = document.getElementById("eta");
  const etaBar = document.getElementById("eta-bar");
  const clock = document.getElementById("clock");
  const label = document.getElementById("step-label");
  const progress = document.getElementById("progress");
  const endCard = document.getElementById("end-card");

  // Reset
  bus.classList.remove("arrive", "moving");
  character.classList.remove("hop", "check-phone");
  phone.classList.remove("show");
  endCard.classList.remove("show");
  mouth.setAttribute("d", "M98 92 Q109 84 120 92");
  clock.textContent = "08:15";
  eta.textContent = "باقي 5 د";
  etaBar.style.width = "15%";
  progress.style.width = "0%";

  let sec = 0;
  tickInterval = setInterval(() => {
    sec += 1;
    progress.style.width = `${Math.min((sec / TOTAL_SEC) * 100, 100)}%`;
    if (sec >= TOTAL_SEC) clearInterval(tickInterval);
  }, 1000);

  // 0s - 6s
  typeText(bubble, "أوووف… هادي نص ساعة وأنا كنتسنى!");
  label.textContent = "00–06ث: الانتظار";

  // 6s - 13s
  timers.push(setTimeout(() => {
    clock.textContent = "08:22";
    beep(420, 0.07);
    typeText(bubble, "غادي نتعطل على الخدمة… فين غابر هاد الطوبيس؟");
    label.textContent = "06–13ث: القلق";
  }, 6000));

  // 13s - 20s
  timers.push(setTimeout(() => {
    clock.textContent = "08:23";
    beep(540, 0.07);
    typeText(bubble, "بلاتي! صاحبي كان قال ليا على تطبيق TOUBISSI…");
    label.textContent = "13–20ث: التذكّر";
  }, 13000));

  // 20s - 27s
  timers.push(setTimeout(() => {
    character.classList.add("check-phone");
    phone.classList.add("show");
    eta.textContent = "باقي 3 د";
    etaBar.style.width = "50%";
    beep(660, 0.09);
    typeText(bubble, "آرا نشوف! آآه ها هو قريب، باقي ليه 3 دقايق!");
    label.textContent = "20–27ث: فتح TOUBISSI";
  }, 20000));

  // 27s - 34s
  timers.push(setTimeout(() => {
    clock.textContent = "08:26";
    eta.textContent = "وصل دابا!";
    etaBar.style.width = "100%";
    mouth.setAttribute("d", "M96 86 Q109 100 122 86");
    character.classList.add("hop");
    bus.classList.add("arrive", "moving");
    beep(880, 0.14);
    typeText(bubble, "واخا! ها هو الطوبيس جاي");
    label.textContent = "27–34ث: وصول الطوبيس";
    timers.push(setTimeout(() => bus.classList.remove("moving"), 3800));
  }, 27000));

  // 34s - 40s
  timers.push(setTimeout(() => {
    endCard.classList.add("show");
    beep(740, 0.12);
    label.textContent = "34–40ث: الختام";
  }, 34000));
}

window.addEventListener("DOMContentLoaded", () => {
  runScene();
  document.getElementById("replay").addEventListener("click", runScene);
  document.getElementById("hide-ui").addEventListener("click", () => {
    document.getElementById("controls").classList.add("hidden");
  });
});
