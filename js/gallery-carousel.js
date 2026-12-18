/**
 * Gallery Carousel for Training Community Section
 * Loads images from gallery and displays them in a carousel
 */

document.addEventListener('DOMContentLoaded', async function() {
    const carouselContainer = document.querySelector('[data-gallery-carousel]');
    if (!carouselContainer) return;

    let currentIndex = 0;
    let galleryImages = [];
    let autoplayInterval = null;

    // Load images from carousel-specific folder
    async function loadGalleryImages() {
        try {
            const response = await fetch('assets/carousel/images.json');
            const data = await response.json();
            
            // Validate images and get working ones
            const validatedImages = await validateImages(data.images);
            galleryImages = validatedImages.slice(0, 10); // Get first 10 working images
            
            if (galleryImages.length > 0) {
                initializeCarousel();
            }
        } catch (error) {
            console.error('Error loading carousel images:', error);
        }
    }

    // Validate that images can be loaded
    async function validateImages(imageList) {
        const validImages = [];
        
        for (const imageName of imageList) {
            if (validImages.length >= 10) break; // Stop once we have 10 valid images
            
            const isValid = await checkImageExists(`assets/carousel/${imageName}`);
            if (isValid) {
                validImages.push(imageName);
            }
        }
        
        return validImages;
    }

    // Check if an image can be loaded
    function checkImageExists(imagePath) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = imagePath;
            
            // Timeout after 3 seconds
            setTimeout(() => resolve(false), 3000);
        });
    }

    // Initialize carousel
    function initializeCarousel() {
        const carouselHTML = `
            <div class="carousel-wrapper">
                <button class="carousel-btn carousel-prev" aria-label="Previous images">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <div class="carousel-track-container">
                    <div class="carousel-track"></div>
                </div>
                <button class="carousel-btn carousel-next" aria-label="Next images">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
            <div class="carousel-dots"></div>
        `;
        
        carouselContainer.innerHTML = carouselHTML;
        
        const track = carouselContainer.querySelector('.carousel-track');
        const dotsContainer = carouselContainer.querySelector('.carousel-dots');
        const trackContainer = carouselContainer.querySelector('.carousel-track-container');

        // Helper to size all slide links to the container width
        function sizeSlides() {
            const w = trackContainer.offsetWidth;
            track.querySelectorAll('.carousel-slide-link').forEach(link => {
                link.style.width = w + 'px';
            });
        }
        
        // Create image slides
        galleryImages.forEach((imageName, index) => {
            const link = document.createElement('a');
            link.href = 'gallery.html';
            link.className = 'carousel-slide-link';
            link.setAttribute('aria-label', `View full gallery`);

            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            
            const imagePath = `assets/carousel/${imageName}`;
            
            // Create background image element (stretched and blurred)
            const bgImg = document.createElement('div');
            bgImg.className = 'carousel-slide-bg';
            bgImg.style.backgroundImage = `url('${imagePath}')`;
            slide.appendChild(bgImg);
            
            // Create foreground image (sharp, centered)
            const img = document.createElement('img');
            img.src = imagePath;
            img.alt = `Training community photo ${index + 1}`;
            img.className = 'carousel-slide-img';
            
            // Handle image load errors
            img.onerror = () => {
                console.warn(`Failed to load image: ${imageName}`);
                link.style.display = 'none';
            };
            
            slide.appendChild(img);
            link.appendChild(slide);
            track.appendChild(link);
            
            // Create dot indicator
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Go to image ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        
        // Set up navigation
        const prevBtn = carouselContainer.querySelector('.carousel-prev');
        const nextBtn = carouselContainer.querySelector('.carousel-next');
        
        prevBtn.addEventListener('click', () => {
            stopAutoplay();
            previousSlide();
        });
        
        nextBtn.addEventListener('click', () => {
            stopAutoplay();
            nextSlide();
        });
        
        // Size slides to container width, then update position
        sizeSlides();
        updateCarousel();
        
        // Start autoplay
        startAutoplay();
        
        // Pause autoplay on hover
        carouselContainer.addEventListener('mouseenter', stopAutoplay);
        carouselContainer.addEventListener('mouseleave', startAutoplay);

        // Re-calculate on resize
        window.addEventListener('resize', () => { sizeSlides(); updateCarousel(); });
    }

    function updateCarousel() {
        const track = carouselContainer.querySelector('.carousel-track');
        const container = carouselContainer.querySelector('.carousel-track-container');
        const dots = carouselContainer.querySelectorAll('.carousel-dot');
        
        // Use pixel offset of the container to correctly position slides
        const slideWidth = container.offsetWidth;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        updateCarousel();
    }

    function previousSlide() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        updateCarousel();
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        stopAutoplay();
    }

    function startAutoplay() {
        stopAutoplay();
        autoplayInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }

    // Initialize
    await loadGalleryImages();
});
