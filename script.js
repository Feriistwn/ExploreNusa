// Simple image slider
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const sliderWrapper = document.querySelector(".slider-wrapper");
const totalSlides = slides.length;

document.querySelector(".next").addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % totalSlides;
  updateSlider();
});

document.querySelector(".prev").addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
  updateSlider();
});

function updateSlider() {
  const offset = -slideIndex * 100;
  sliderWrapper.style.transform = `translateX(${offset}%)`;
}
