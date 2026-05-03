const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const confirmBtn = document.getElementById("confirmModal");

// Open Modal
openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Close Modal (X button)
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close Modal (click outside)
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Confirm Action
confirmBtn.addEventListener("click", () => {
  modal.style.display = "none";
});