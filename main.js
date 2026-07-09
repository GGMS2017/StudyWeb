// Slider Logic
const slidesContainer = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slide-btn.prev');
const nextBtn = document.querySelector('.slide-btn.next');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;
const totalSlides = slides.length;
let slideInterval;

function updateSlider() {
  slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlider();
}

function startSlideShow() {
  slideInterval = setInterval(nextSlide, 3000);
}

function stopSlideShow() {
  clearInterval(slideInterval);
}

// Event Listeners for Slider
if (slidesContainer) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    stopSlideShow();
    startSlideShow();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    stopSlideShow();
    startSlideShow();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      updateSlider();
      stopSlideShow();
      startSlideShow();
    });
  });

  slidesContainer.addEventListener('mouseenter', stopSlideShow);
  slidesContainer.addEventListener('mouseleave', startSlideShow);

  // Start initial slideshow
  startSlideShow();
}


// Timer Logic (Mock for Time Deal)
const timerElement = document.getElementById('time-deal-timer');

function updateTimer() {
  const now = new Date();
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);
  
  const diff = endOfDay - now;
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  if (timerElement) {
    timerElement.textContent = 
      `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
}

if (timerElement) {
  setInterval(updateTimer, 1000);
  updateTimer();
}

// Category Dropdown Toggle
const categoryBtn = document.querySelector('.all-category-btn');
const categoryDropdown = document.querySelector('.category-dropdown');

if (categoryBtn && categoryDropdown) {
  categoryBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    categoryDropdown.classList.toggle('active');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!categoryDropdown.contains(e.target) && !categoryBtn.contains(e.target)) {
      categoryDropdown.classList.remove('active');
    }
  });
}
