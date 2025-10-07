console.log("Website loaded successfully!");
// Wait for the page to load
window.addEventListener('DOMContentLoaded', () => {

  const header = document.querySelector('h1');
  header.classList.add('animate'); // triggers CSS animation

 const paragraphs = document.querySelectorAll('p');
  paragraphs.forEach(p => p.classList.add('animate')); // <-- paste here

});
