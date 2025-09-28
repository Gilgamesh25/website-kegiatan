// Main JavaScript for KLG News Website - Tailwind CSS Optimized

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Three.js background
    initThreeJS();
    
    // Initialize photo gallery
    initPhotoGallery();
    
    // Initialize video gallery
    initVideoGallery();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize animations
    initAnimations();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize search
    initSearch();
});

// Three.js Background Animation - Mobile Optimized
function initThreeJS() {
    const canvas = document.getElementById('threejs-canvas');
    if (!canvas) return;

    // Check if device is mobile
    const isMobile = window.innerWidth <= 768;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        alpha: true,
        antialias: !isMobile, // Disable antialiasing on mobile for performance
        powerPreference: isMobile ? "low-power" : "high-performance"
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0.1);
    
    // Mobile performance optimizations
    if (isMobile) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit pixel ratio on mobile
    }

    // Create particles - reduce count on mobile
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = isMobile ? 300 : 1000; // Reduce particles on mobile
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 200;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: isMobile ? 0.01 : 0.005, // Larger particles on mobile for visibility
        color: 0xffffff,
        transparent: true,
        opacity: isMobile ? 0.6 : 0.8 // Reduce opacity on mobile
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Create floating shapes - reduce count on mobile
    const shapes = [];
    const shapesCount = isMobile ? 8 : 20; // Reduce shapes on mobile
    
    for (let i = 0; i < shapesCount; i++) {
        const geometry = new THREE.BoxGeometry(
            Math.random() * 2 + 1,
            Math.random() * 2 + 1,
            Math.random() * 2 + 1
        );
        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color().setHSL(Math.random(), 0.7, 0.5),
            transparent: true,
            opacity: isMobile ? 0.05 : 0.1 // Reduce opacity on mobile
        });
        const mesh = new THREE.Mesh(geometry, material);
        
        mesh.position.set(
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100
        );
        
        mesh.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        
        scene.add(mesh);
        shapes.push(mesh);
    }

    camera.position.z = 50;

    // Animation loop with mobile optimizations
    let lastTime = 0;
    const targetFPS = isMobile ? 30 : 60; // Lower FPS on mobile
    const frameInterval = 1000 / targetFPS;
    
    function animate(currentTime) {
        requestAnimationFrame(animate);
        
        // Throttle animation on mobile
        if (isMobile && currentTime - lastTime < frameInterval) {
            return;
        }
        lastTime = currentTime;
        
        // Rotate particles - slower on mobile
        const rotationSpeed = isMobile ? 0.0005 : 0.001;
        particlesMesh.rotation.x += rotationSpeed;
        particlesMesh.rotation.y += rotationSpeed * 2;
        
        // Rotate shapes - slower on mobile
        const shapeSpeed = isMobile ? 0.002 : 0.005;
        shapes.forEach(shape => {
            shape.rotation.x += shapeSpeed;
            shape.rotation.y += shapeSpeed * 2;
            if (!isMobile) { // Skip complex animation on mobile
                shape.position.y += Math.sin(Date.now() * 0.001 + shape.position.x) * 0.01;
            }
        });
        
        renderer.render(scene, camera);
    }
    
    animate();

    // Handle window resize with debouncing
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            
            // Update mobile detection
            const newIsMobile = window.innerWidth <= 768;
            if (newIsMobile !== isMobile) {
                // Reload page if mobile/desktop switch
                location.reload();
            }
        }, 250);
    });
    
    // Pause animation when page is not visible (mobile battery optimization)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause Three.js animation
            renderer.setAnimationLoop(null);
        } else {
            // Resume Three.js animation
            renderer.setAnimationLoop(animate);
        }
    });
}

// Photo Gallery Functions - Tailwind CSS Optimized
function initPhotoGallery() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const photoItems = document.querySelectorAll('.photo-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button with Tailwind classes
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-gradient-to-r', 'from-primary-500', 'to-purple-600', 'text-white', 'shadow-lg');
                btn.classList.add('bg-white', 'text-primary-600', 'border-2', 'border-primary-200', 'hover:border-primary-500');
            });
            
            this.classList.remove('bg-white', 'text-primary-600', 'border-2', 'border-primary-200', 'hover:border-primary-500');
            this.classList.add('active', 'bg-gradient-to-r', 'from-primary-500', 'to-purple-600', 'text-white', 'shadow-lg');
            
            // Filter photos with animation
            photoItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.classList.add('animate-fade-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('animate-fade-in');
                }
            });
        });
    });

    // Photo modal functionality - Custom implementation for Tailwind
    const photoModal = document.getElementById('photoModal');
    if (photoModal) {
        // Handle photo modal opening
        document.addEventListener('click', function(e) {
            if (e.target.closest('[data-bs-target="#photoModal"]')) {
                e.preventDefault();
                const button = e.target.closest('[data-bs-target="#photoModal"]');
                const photo = button.getAttribute('data-photo');
                const title = button.getAttribute('data-title');
                const description = button.getAttribute('data-description');
                
                const modalTitle = photoModal.querySelector('#photoModalTitle');
                const modalImage = photoModal.querySelector('#photoModalImage');
                const modalDescription = photoModal.querySelector('#photoModalDescription');
                
                modalTitle.textContent = title;
                modalImage.src = photo;
                modalImage.alt = title;
                modalDescription.textContent = description;
                
                // Show modal
                photoModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                
                // Mobile optimization: preload image
                if (window.innerWidth <= 768) {
                    const img = new Image();
                    img.src = photo;
                    img.onload = function() {
                        modalImage.style.opacity = '1';
                    };
                    modalImage.style.opacity = '0.5';
                }
            }
        });
        
        // Handle modal closing
        photoModal.addEventListener('click', function(e) {
            if (e.target === this || e.target.closest('[onclick="closePhotoModal()"]')) {
                photoModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !photoModal.classList.contains('hidden')) {
                photoModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// Video Gallery Functions - Tailwind CSS Optimized
function initVideoGallery() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const videoItems = document.querySelectorAll('.video-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button with Tailwind classes
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-gradient-to-r', 'from-primary-500', 'to-purple-600', 'text-white', 'shadow-lg');
                btn.classList.add('bg-white', 'text-primary-600', 'border-2', 'border-primary-200', 'hover:border-primary-500');
            });
            
            this.classList.remove('bg-white', 'text-primary-600', 'border-2', 'border-primary-200', 'hover:border-primary-500');
            this.classList.add('active', 'bg-gradient-to-r', 'from-primary-500', 'to-purple-600', 'text-white', 'shadow-lg');
            
            // Filter videos with animation
            videoItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.classList.add('animate-fade-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('animate-fade-in');
                }
            });
        });
    });

    // Video modal functionality - Custom implementation for Tailwind
    const videoModal = document.getElementById('videoModal');
    if (videoModal) {
        // Handle video modal opening
        document.addEventListener('click', function(e) {
            if (e.target.closest('[data-bs-target="#videoModal"]')) {
                e.preventDefault();
                const button = e.target.closest('[data-bs-target="#videoModal"]');
                const videoId = button.getAttribute('data-video-id');
                const title = button.getAttribute('data-title');
                const description = button.getAttribute('data-description');
                
                const modalTitle = videoModal.querySelector('#videoModalTitle');
                const videoPlayer = videoModal.querySelector('#videoPlayer');
                const modalDescription = videoModal.querySelector('#videoModalDescription');
                
                modalTitle.textContent = title;
                modalDescription.textContent = description;
                
                // Create video embed based on source
                let embedHTML = '';
                if (videoId.includes('youtube') || videoId.length === 11) {
                    // YouTube video
                    embedHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" 
                        frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; 
                        gyroscope; picture-in-picture" allowfullscreen class="w-full h-full"></iframe>`;
                } else if (videoId.includes('instagram')) {
                    // Instagram video (placeholder)
                    embedHTML = `<div class="flex items-center justify-center h-full bg-gradient-to-r from-pink-500 to-purple-500 text-white">
                        <div class="text-center">
                            <i class="fab fa-instagram text-6xl mb-4"></i>
                            <p class="text-xl font-semibold">Instagram Video</p>
                            <p class="text-sm opacity-80">Video akan ditampilkan di sini</p>
                        </div>
                    </div>`;
                } else if (videoId.includes('live')) {
                    // Live streaming (placeholder)
                    embedHTML = `<div class="flex items-center justify-center h-full bg-red-600 text-white">
                        <div class="text-center">
                            <i class="fas fa-broadcast-tower text-6xl mb-4 animate-pulse"></i>
                            <p class="text-xl font-semibold">Live Streaming</p>
                            <p class="text-sm opacity-80">Stream akan ditampilkan di sini</p>
                        </div>
                    </div>`;
                }
                
                videoPlayer.innerHTML = embedHTML;
                
                // Show modal
                videoModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
        
        // Handle modal closing
        videoModal.addEventListener('click', function(e) {
            if (e.target === this || e.target.closest('[onclick="closeVideoModal()"]')) {
                videoModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                
                // Clear video content
                const videoPlayer = videoModal.querySelector('#videoPlayer');
                videoPlayer.innerHTML = '';
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !videoModal.classList.contains('hidden')) {
                videoModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                
                // Clear video content
                const videoPlayer = videoModal.querySelector('#videoPlayer');
                videoPlayer.innerHTML = '';
            }
        });
    }
}

// Mobile Menu Functions
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}

// Smooth Scrolling - Mobile Optimized
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    const isMobile = window.innerWidth <= 768;
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = isMobile ? 60 : 80; // Smaller navbar on mobile
                const offsetTop = targetElement.offsetTop - navbarHeight;
                
                // Use different scrolling behavior for mobile
                if (isMobile) {
                    // Use requestAnimationFrame for smoother mobile scrolling
                    const startPosition = window.pageYOffset;
                    const distance = offsetTop - startPosition;
                    const duration = 500; // Shorter duration on mobile
                    let start = null;
                    
                    function step(timestamp) {
                        if (!start) start = timestamp;
                        const progress = timestamp - start;
                        const percentage = Math.min(progress / duration, 1);
                        
                        // Easing function for mobile
                        const ease = percentage * (2 - percentage);
                        window.scrollTo(0, startPosition + distance * ease);
                        
                        if (progress < duration) {
                            requestAnimationFrame(step);
                        }
                    }
                    
                    requestAnimationFrame(step);
                } else {
                    // Use native smooth scrolling for desktop
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Animations - Mobile Optimized
function initAnimations() {
    const isMobile = window.innerWidth <= 768;
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: isMobile ? 0.05 : 0.1, // Lower threshold on mobile
        rootMargin: isMobile ? '0px 0px -20px 0px' : '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.card, .news-card, .photo-card, .video-card, .group');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Add hover effects to cards (desktop only)
    if (!isMobile) {
        const cards = document.querySelectorAll('.card, .group');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }
    
    // Mobile touch effects
    if (isMobile) {
        const cards = document.querySelectorAll('.card, .group');
        cards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }
}

// Search functionality
function initSearch() {
    const searchInput = document.querySelector('#searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            const searchTerm = this.value.toLowerCase();
            const searchableElements = document.querySelectorAll('.card, .group');
            
            searchableElements.forEach(element => {
                const text = element.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    element.style.display = 'block';
                    element.classList.add('animate-fade-in');
                } else {
                    element.style.display = 'none';
                    element.classList.remove('animate-fade-in');
                }
            });
        }, 300));
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Loading states
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add click ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);