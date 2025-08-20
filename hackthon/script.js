
const words = ["Science Exhibition", "Coding Competition", "Workshops"];
let i = 0, j = 0, currentWord = "", isDeleting = false;

function type() {
  currentWord = words[i];
  const typingElement = document.getElementById("typing");
  if (typingElement) {
    typingElement.textContent = currentWord.substring(0, j);
  }

  if (!isDeleting && j++ === currentWord.length) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else if (isDeleting && j-- === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    setTimeout(type, 200);
  } else {
    setTimeout(type, isDeleting ? 100 : 200);
  }
}
type();




 let currentSlide = 0;

  function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;

    const offset = -currentSlide * 100;
    document.querySelector('.slides').style.transform = `translateX(${offset}%)`;
  }

  function moveSlide(step) {
    showSlide(currentSlide + step);
  }

  
  showSlide(currentSlide);