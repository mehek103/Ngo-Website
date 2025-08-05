document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("volunteerForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for volunteering with us!");
      form.reset();
    });
  }
});


document.addEventListener("DOMContentLoaded", function () {
  // Navbar background toggle on scroll
  window.addEventListener("scroll", function () {
    const nav = document.querySelector(".navbar");
    nav.classList.toggle("scrolled", window.scrollY > 50);
  });

  // Collapse navbar when a link is clicked (for mobile)
  const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
        toggle: false
      });
      bsCollapse.hide(); // Collapse the navbar
    });
  });
});
