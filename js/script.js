
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
  menu.classList.toggle("active");
});


const btn = document.getElementById("startBtn");

btn.addEventListener("click", function () {
  Toastify({
    text: "Thanks for your interest! We will contact you soon.",
    duration: 3000,
    gravity: "top",
    position: "center",
    close: true,
    backgroundColor: "#f87171",
    stopOnFocus: true,
  }).showToast();
});
