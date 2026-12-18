// Modern Interactive Gallery with Swipe Support
// Automatically loads images from assets/gallery/images.json

document.addEventListener('DOMContentLoaded', function() {
    const galleryGrid = document.getElementById('gallery-grid');
    const noImagesMessage = document.getElementById('no-images');
    let currentImageIndex = 0;
    let galleryImages = [];
    
    // Load images from JSON file
    async function loadGalleryImages() {
        try {
            const response = await fetch('assets/gallery/images.json');
            const data = await response.json();
            galleryImages = data.images;
            
            if (galleryImages.length === 0) {
                noImagesMessage.style.display = 'block';
                return;
            }
            
            displayGalleryImages();
        } catch (error) {
            console.error('Error loading gallery images:', error);
            noImagesMessage.style.display = 'block';
        }
    }
    
    // Display images in grid
    function displayGalleryImages() {
        galleryImages.forEach((imageName, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.index = index;
            
            const img = document.createElement('img');
            img.src = `assets/gallery/${imageName}`;
            img.alt = `Gallery image ${index + 1}`;
            img.loading = 'lazy';
            
            img.onerror = function() {
                console.warn(`Failed to load image: ${imageName}`);
                galleryItem.style.display = 'none';
            };
            
            galleryItem.appendChild(img);
            galleryGrid.appendChild(galleryItem);
            
            // Click to open lightbox
            galleryItem.addEventListener('click', () => openLightbox(index));
        });
    }
    
    // Open lightbox modal
    function openLightbox(index) {
        currentImageIndex = index;
        
        // Create modal overlay
        const modal = document.createElement('div');
        modal.className = 'gallery-lightbox';
        modal.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="Close">&times;</button>
                <button class="lightbox-prev" aria-label="Previous image">&#10094;</button>
                <button class="lightbox-next" aria-label="Next image">&#10095;</button>
                <img src="" alt="" class="lightbox-image">
                <div class="lightbox-counter"></div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Get elements
        const lightboxImage = modal.querySelector('.lightbox-image');
        const lightboxCounter = modal.querySelector('.lightbox-counter');
        const closeBtn = modal.querySelector('.lightbox-close');
        const prevBtn = modal.querySelector('.lightbox-prev');
        const nextBtn = modal.querySelector('.lightbox-next');
        
        // Update image
        function updateLightboxImage() {
            lightboxImage.src = `assets/gallery/${galleryImages[currentImageIndex]}`;
            lightboxImage.alt = `Gallery image ${currentImageIndex + 1}`;
            lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
        }
        
        updateLightboxImage();
        
        // Navigation functions
        function showNext() {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            updateLightboxImage();
        }
        
        function showPrev() {
            currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
            updateLightboxImage();
        }
        
        function closeLightbox() {
            document.body.removeChild(modal);
            document.body.style.overflow = '';
        }
        
        // Event listeners
        closeBtn.addEventListener('click', closeLightbox);
        nextBtn.addEventListener('click', showNext);
        prevBtn.addEventListener('click', showPrev);
        
        // Click outside image to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        function handleKeyboard(e) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        }
        document.addEventListener('keydown', handleKeyboard);
        
        // Touch/Swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        lightboxImage.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        lightboxImage.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - show next
                    showNext();
                } else {
                    // Swipe right - show previous
                    showPrev();
                }
            }
        }
        
        // Cleanup on close
        const originalClose = closeLightbox;
        closeLightbox = function() {
            document.removeEventListener('keydown', handleKeyboard);
            originalClose();
        };
    }
    
    // Initialize gallery
    loadGalleryImages();
});
