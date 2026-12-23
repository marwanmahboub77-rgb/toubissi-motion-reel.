function animateCount(el, target, duration = 1200) {
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(progress * target) + " خط";
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

window.addEventListener("DOMContentLoaded", () => {
  animateCount(document.getElementById("rabat-lines"), 34);
  animateCount(document.getElementById("sale-lines"), 28);

  setTimeout(() => {
    document.getElementById("bar-rabat").style.width = "76%";
    document.getElementById("bar-sale").style.width = "90%";
    document.getElementById("bar-toubissi").style.width = "26%";
  }, 600);

  const pills = document.querySelectorAll("#cities span");
  pills.forEach((pill, i) => {
    setTimeout(() => pill.classList.add("show"), 1600 + i * 300);
  });
});
