const timers = [];

function clearTimers() {
  while (timers.length) clearTimeout(timers.pop());
}

function runScene() {
  clearTimers();

  const bus = document.getElementById("bus");
  const bubble = document.getElementById("bubble");
  const character = document.getElementById("character");
  const mouth = document.getElementById("mouth");
  const phone = document.getElementById("phone");
  const eta = document.getElementById("eta");
  const etaBar = document.getElementById("eta-bar");
  const clock = document.getElementById("clock");
  const label = document.getElementById("step-label");

  // 0s - 6s: بداية الانتظار
  bus.classList.remove("arrive");
  character.classList.remove("hop");
  phone.classList.remove("show");
  mouth.textContent = "~";
  clock.textContent = "08:15";
  eta.textContent = "باقي 5 د";
  etaBar.style.width = "15%";
  bubble.textContent = "أوووف… هادي نص ساعة وأنا كنتسنى!";
  label.textContent = "00–06ث: الانتظار";

  // 6s - 13s: كيشوف الساعة ومقلق
  timers.push(setTimeout(() => {
    clock.textContent = "08:22";
    bubble.textContent = "غادي نتعطل على الخدمة… فين غابر هاد الطوبيس؟";
    label.textContent = "06–13ث: القلق";
  }, 6000));

  // 13s - 20s: كيتفكر التطبيق
  timers.push(setTimeout(() => {
    clock.textContent = "08:23";
    bubble.textContent = "بلاتي! صاحبي كان قال ليا على تطبيق TOUBISSI…";
    label.textContent = "13–20ث: التذكّر";
  }, 13000));

  // 20s - 27s: كيجبد التيليفون وكيفتح التطبيق
  timers.push(setTimeout(() => {
    phone.classList.add("show");
    eta.textContent = "باقي 3 د";
    etaBar.style.width = "50%";
    bubble.textContent = "آرا نشوف! آآه ها هو قريب، باقي ليه 3 دقايق!";
    label.textContent = "20–27ث: فتح TOUBISSI";
  }, 20000));

  // 27s - 34s: الطوبيس كيوصل
  timers.push(setTimeout(() => {
    clock.textContent = "08:26";
    eta.textContent = "وصل دابا!";
    etaBar.style.width = "100%";
    mouth.textContent = "◡";
    character.classList.add("hop");
    bubble.textContent = "واخا! ها هو الطوبيس جاي";
    bus.classList.add("arrive");
    label.textContent = "27–34ث: وصول الطوبيس";
  }, 27000));

  // 34s - 40s: الختام
  timers.push(setTimeout(() => {
    bubble.textContent = "TOUBISSI — المركوب بين يديك";
    label.textContent = "34–40ث: الختام";
  }, 34000));
}

window.addEventListener("DOMContentLoaded", () => {
  runScene();
  document.getElementById("replay").addEventListener("click", runScene);
});
