// Small progressive enhancement: update the footer year and close the mobile menu after navigation.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const menu = document.getElementById("navbarContent");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
