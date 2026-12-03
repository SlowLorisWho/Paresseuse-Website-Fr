//  const root = document.documentElement;


// const mouseX = 0
// const mouseY = 0

//  document.addEventListener("mousemove", (e) => {
//    root.style.setProperty("--mouse-x", `${e.clientX}px`);
//    root.style.setProperty("--mouse-y", `${e.clientY}px`);
//  });


document.documentElement.style.cursor = 'none';


const output = document.querySelector('.img-gallery ul');
const scrollBox = document.querySelector('#scroll-box ul');
let hideTimeout;

// Start hidden
output.classList.add('hide-markers');

// Reusable function to show markers and reset the 1-second hide timer
function showMarkers() {
  clearTimeout(hideTimeout);
  output.classList.remove('hide-markers');

  hideTimeout = setTimeout(() => {
    output.classList.add('hide-markers');
  }, 1000);
}

// 1. Trigger on mouse hover
// scrollBox.addEventListener('mouseenter', showMarkers);

// 2. Retrigger every time the user scrolls (works for wheel, touch, trackpad, & keys)
// scrollBox.addEventListener('scroll', showMarkers, { passive: true });

// 3. Keep your one-time prime calculation separate so it doesn't freeze every scroll
// scrollBox.addEventListener('wheel', wheelHandler, { 
//  passive: true, 
//  once: true 
// });

// function wheelHandler() {
//   function isPrime(n) {
//     if (n < 2) return false;
//     for (let c = 2; c <= Math.sqrt(n); ++c) {
//       if (n % c === 0) {
//         return false;
//       }
//     }
//     return true;
//   }

//   const quota = 1000000;
//   const primes = [];
//   const maximum = 1000000;

//   while (primes.length < quota) {
//     const candidate = Math.floor(Math.random() * (maximum + 1));
//     if (isPrime(candidate)) {
//       primes.push(candidate);
//     }
//   }

//   console.log(primes);
// }

const slides = document.querySelectorAll('.slide');
const totalSlides = scrollBox.children.length;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Find the 0-based index of the visible slide
      const index = Array.from(slides).indexOf(entry.target);

      // Add 1 if you want human-readable slide numbers (1, 2, 3...)
      const slideNumber = index + 1;

      console.log(`Active slide: ${slideNumber} of ${slides.length}`);


      document.querySelector('.slide-nob').innerHTML = `${slideNumber}/${totalSlides} <span class="material-symbols-outlined">photo_library</span>`;


    }
  });
}, {
  root: scrollBox,      // Watch visibility relative to the carousel container
  threshold: 0.5    // Fire when 50% of the slide is visible
});

// Start watching all slides
slides.forEach((slide) => observer.observe(slide));
