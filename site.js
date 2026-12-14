document.getElementById("y").textContent = new Date().getFullYear();

const burger = document.querySelector(".burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});

// Project filters
const buttons = document.querySelectorAll(".filters button");
buttons.forEach(btn => btn.addEventListener("click", () => {
  buttons.forEach(b => b.setAttribute("aria-pressed", b === btn));
  const f = btn.dataset.f;
  document.querySelectorAll(".grid .proj").forEach(li => {
    li.hidden = f !== "all" && li.dataset.cat !== f;
  });
}));
