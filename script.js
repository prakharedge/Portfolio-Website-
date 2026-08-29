document.addEventListener("DOMContentLoaded", () => {

  // ===== Hamburger Menu =====
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("menu");
  const overlay = document.getElementById("overlay");

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("active");
    overlay.classList.toggle("show");

    hamburger.textContent =
      menu.classList.contains("active") ? "✕" : "☰";
  });

  function closeMenu() {
    menu.classList.remove("active");
    overlay.classList.remove("show");
    hamburger.textContent = "☰";
  }

  overlay.addEventListener("click", closeMenu);

  document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // ===== Typing Animation =====
  const roles = [
    "AI & ML Student",
    "Python Developer",
    "Android Developer",
    "Founder of Zenix"
  ];

  const typing = document.getElementById("typing");

  let i = 0, j = 0, del = false;

  function type() {
    const word = roles[i];
    typing.textContent = word.substring(0, j);

    if (!del) {
      j++;
      if (j > word.length) {
        del = true;
        return setTimeout(type, 900);
      }
    } else {
      j--;
      if (j === 0) {
        del = false;
        i = (i + 1) % roles.length;
      }
    }

    setTimeout(type, del ? 50 : 90);
  }

  type();

});