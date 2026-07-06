const text = [
"EXTC Engineering Student",
"Web Developer", 
"Java Programmer",
"Python Learner",
"IoT Enthusiast",
"Problem Solver",
"Tech Explorer"
];

let i = 0;

// Fix the selector to match the actual HTML structure
const titleElement = document.querySelector(".content h3") || document.querySelector("section h3");

// Add smooth transition effect
function updateText() {
if (titleElement) {
titleElement.style.opacity = '0';
setTimeout(() => {
titleElement.textContent = text[i];
titleElement.style.opacity = '1';
i++;
if(i >= text.length){
i = 0;
}
}, 300);
}
}

// Initialize the animation when page loads
document.addEventListener('DOMContentLoaded', function() {
if (titleElement) {
titleElement.style.transition = 'opacity 0.3s ease-in-out';
setInterval(updateText, 2500);
}
});

// Smooth scrolling for navigation links (enhanced)
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const targetId = this.getAttribute('href');
const targetSection = document.querySelector(targetId);
if (targetSection) {
targetSection.scrollIntoView({
behavior: 'smooth',
block: 'start'
});
}
});
});

// Add active navigation highlighting
window.addEventListener('scroll', function() {
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

let current = '';
sections.forEach(section => {
const sectionTop = section.offsetTop;
const sectionHeight = section.clientHeight;
if (scrollY >= (sectionTop - 200)) {
current = section.getAttribute('id');
}
});

navLinks.forEach(link => {
link.classList.remove('active');
if (link.getAttribute('href') === '#' + current) {
link.classList.add('active');
}
});
});