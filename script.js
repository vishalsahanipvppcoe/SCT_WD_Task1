// Navbar Scroll Effect

window.addEventListener("scroll", function(){

  const navbar = document.getElementById("navbar");

  navbar.classList.toggle("scrolled", window.scrollY > 50);

});


// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});