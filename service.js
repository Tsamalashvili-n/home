document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const header = document.getElementById("site-header");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");

  // Dark Mode
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem("theme", nextTheme);
    });
  }

  // Burger menu
  if (burger && header) {
    burger.addEventListener("click", () => {
      header.classList.toggle("open");
    });

    if (menu) {
      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          header.classList.remove("open");
        });
      });
    }

    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) {
        header.classList.remove("open");
      }
    });
  }
});