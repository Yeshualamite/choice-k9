// Rotating headline animation
(function() {
  const rotatingTexts = document.querySelectorAll('.rotating-text');
  const wrapper = document.querySelector('.rotating-text-wrapper');
  
  if (rotatingTexts.length === 0 || !wrapper) return;
  
  let currentIndex = 0;
  
  // Set initial width based on first active text
  function updateWrapperWidth() {
    const activeText = rotatingTexts[currentIndex];
    if (activeText) {
      wrapper.style.width = activeText.offsetWidth + 'px';
      wrapper.style.display = 'inline-block';
    }
  }
  
  function rotateText() {
    // Remove active class from current text
    rotatingTexts[currentIndex].classList.remove('active');
    
    // Move to next text
    currentIndex = (currentIndex + 1) % rotatingTexts.length;
    
    // Add active class to next text
    rotatingTexts[currentIndex].classList.add('active');
    
    // Update wrapper width
    updateWrapperWidth();
  }
  
  // Initialize width, then re-measure once web fonts load and on resize/zoom
  updateWrapperWidth();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateWrapperWidth);
  }
  window.addEventListener('load', updateWrapperWidth);
  window.addEventListener('resize', updateWrapperWidth);
  
  // Rotate every 3 seconds
  setInterval(rotateText, 3000);
})();
