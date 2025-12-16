// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVBAR SCROLL EFFECT =====
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    
    // ===== HERO VIDEO AUTOPLAY =====
    const heroVideo = document.getElementById('heroVideo');
    
    // Ensure video autoplays
    heroVideo.play().catch(error => {
        console.log('Autoplay prevented:', error);
    });
    
    
    // ===== PLAY BUTTON - OPENS VIDEO MODAL =====
    const playBtn = document.getElementById('playBtn');
    const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
    const modalVideo = document.getElementById('modalVideo');
    
    playBtn.addEventListener('click', function() {
        // Pause hero video
        heroVideo.pause();
        
        // Open modal and play video
        videoModal.show();
        modalVideo.currentTime = 0; // Start from beginning
        modalVideo.play();
    });
    
    // When modal closes, pause video and resume hero video
    document.getElementById('videoModal').addEventListener('hidden.bs.modal', function() {
        modalVideo.pause();
        heroVideo.play();
    });
    
    
    // ===== MORE INFO BUTTON - OPENS INFO MODAL =====
    const moreInfoBtn = document.getElementById('moreInfoBtn');
    const infoModal = new bootstrap.Modal(document.getElementById('infoModal'));
    
    moreInfoBtn.addEventListener('click', function() {
        infoModal.show();
    });
    
    
    // ===== SLIDER FUNCTIONALITY =====
    const sliders = document.querySelectorAll('.row-slider');
    
    sliders.forEach(slider => {
        const sliderContent = slider.querySelector('.slider-content');
        const leftBtn = slider.querySelector('.slider-btn-left');
        const rightBtn = slider.querySelector('.slider-btn-right');
        
        // Calculate scroll amount (width of one movie card + gap)
        const scrollAmount = 310;
        
        // Right button click
        rightBtn.addEventListener('click', function() {
            sliderContent.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Left button click
        leftBtn.addEventListener('click', function() {
            sliderContent.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Optional: Hide/show buttons based on scroll position
        sliderContent.addEventListener('scroll', function() {
            // Hide left button if at start
            if (sliderContent.scrollLeft === 0) {
                leftBtn.style.opacity = '0';
                leftBtn.style.pointerEvents = 'none';
            } else {
                leftBtn.style.opacity = '1';
                leftBtn.style.pointerEvents = 'auto';
            }
            
            // Hide right button if at end
            if (sliderContent.scrollLeft >= sliderContent.scrollWidth - sliderContent.clientWidth - 10) {
                rightBtn.style.opacity = '0';
                rightBtn.style.pointerEvents = 'none';
            } else {
                rightBtn.style.opacity = '1';
                rightBtn.style.pointerEvents = 'auto';
            }
        });
        
        // Initial check for button visibility
        sliderContent.dispatchEvent(new Event('scroll'));
    });
    
    
    // ===== MOVIE CARD CLICK (Optional Enhancement) =====
    const movieCards = document.querySelectorAll('.movie-card');
    
    movieCards.forEach(card => {
        card.addEventListener('click', function() {
            // You can add functionality to show more info about the clicked movie
            // For now, we'll just open the info modal
            infoModal.show();
        });
    });
    
    
    // ===== PREVENT VIDEO DOWNLOAD (Optional) =====
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        video.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
    });
    
});


// ===== ADDITIONAL HELPER FUNCTIONS =====

// Function to mute/unmute hero video (optional feature)
function toggleMute() {
    const heroVideo = document.getElementById('heroVideo');
    heroVideo.muted = !heroVideo.muted;
}

// Function to add more movies dynamically (optional enhancement)
function addMovieCard(sliderContent, imageUrl, title) {
    const movieCard = document.createElement('div');
    movieCard.className = 'movie-card';
    movieCard.innerHTML = `<img src="${imageUrl}" alt="${title}">`;
    sliderContent.appendChild(movieCard);
}