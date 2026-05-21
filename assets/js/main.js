// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// Toggle menu
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    mobileMenu.classList.toggle("hidden");
  });

  // Prevent menu clicks from closing itself
  mobileMenu.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Click outside → close
  document.addEventListener("click", () => {
    if (!mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.add("hidden");
    }
  });
}


/* --------------------------
   DARK MODE (saved)
--------------------------- */

// Apply saved theme when page loads
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}

// Toggle dark mode
function toggleDarkMode() {
  const html = document.documentElement;

  html.classList.toggle("dark");

  // Save preference
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}


/* --------------------------
   RTL / LTR toggle
--------------------------- */

function toggleDirection() {
  const html = document.documentElement;

  if (html.getAttribute("dir") === "rtl") {
    html.setAttribute("dir", "ltr");
  } else {
    html.setAttribute("dir", "rtl");
  }
}


