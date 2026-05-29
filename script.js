// 1. Dynamic Greeting based on time of day
const greetingElement = document.getElementById('dynamic-greeting');
const currentHour = new Date().getHours();
let greetingText = "Welcome to my portfolio!";

if (currentHour < 12) {
    greetingText = "Good Morning! Welcome to my portfolio.";
} else if (currentHour < 18) {
    greetingText = "Good Afternoon! Welcome to my portfolio.";
} else {
    greetingText = "Good Evening! Welcome to my portfolio.";
}
greetingElement.textContent = greetingText;


// 2. Light / Dark Theme Switcher using DOM manipulation
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});


// 3. Interactive DOM Effect: Quick color change on name click
const nameHeader = document.getElementById('user-name');
nameHeader.addEventListener('click', () => {
    nameHeader.style.color = '#3498db';
    setTimeout(() => {
        nameHeader.style.color = '';
    }, 1000);
});


// =========================================================
// 4. Week 12: Hobby Gallery (Arrays & Loops Implementation)
// =========================================================

// Array holding web placeholders matching your uploaded South Korea photos
const hobbyImages = [
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80", // 1. Lotte World
    "https://images.unsplash.com/photo-1608976478334-a28a2a893db6?auto=format&fit=crop&w=600&q=80", // 2. Reclining Buddha
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", // 3. Ocean City Views
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80"  // 4. Haeundae Beach
];

// Start tracking index position at 0
let currentIndex = 0;

// Grab gallery DOM elements
const galleryImg = document.getElementById('gallery-img');
const nextBtn = document.getElementById('next-btn');

// Click Event Listener to seamlessly change images
nextBtn.addEventListener('click', () => {
    // Progress index forward
    currentIndex++;

    // Prevent out-of-bounds error: reset to index 0 when hitting array length
    if (currentIndex >= hobbyImages.length) {
        currentIndex = 0;
    }

    // Assign new array value to image node
    galleryImg.src = hobbyImages[currentIndex];

    // Log the event tracker activity cleanly to developer tools console
    console.log(`Gallery rotated safely to index: [${currentIndex}]`);
});