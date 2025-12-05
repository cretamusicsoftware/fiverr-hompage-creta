// Select header and menu control buttons
const header = document.querySelector("header");
const hamburgerBtn = document.querySelector("#hamburger-btn");
const closeMenuBtn = document.querySelector("#close-menu-btn");

// Toggle mobile menu when hamburger button is clicked
hamburgerBtn.addEventListener("click", () =>
  header.classList.toggle("show-mobile-menu")
);

// Close mobile menu when close button is clicked
closeMenuBtn.addEventListener("click", () => hamburgerBtn.click());
