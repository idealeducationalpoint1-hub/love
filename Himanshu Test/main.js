// ==========================================
// State Management
// ==========================================
let currentScreen = 1;
let musicPlaying = false;

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initMusicControl();
    initMeterAnimation();
    setupScreenAnimations();
});

// ==========================================
// Particle System
// ==========================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    const emojis = ['💖', '💕', '💗', '💓', '💝', '✨', '⭐', '🌟', '💫', '🌸', '🦋', '🌺'];

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, emojis);
    }
}

function createParticle(container, emojis) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(particle);
}

// ==========================================
// Music Control
// ==========================================
function initMusicControl() {
    const musicControl = document.getElementById('musicControl');
    const bgMusic = document.getElementById('bgMusic');

    musicControl.addEventListener('click', () => {
        if (musicPlaying) {
            bgMusic.pause();
            musicControl.classList.remove('playing');
            musicPlaying = false;
        } else {
            bgMusic.play().catch(err => {
                console.log('Music playback prevented:', err);
            });
            musicControl.classList.add('playing');
            musicPlaying = true;
        }
    });
}

// ==========================================
// Screen Navigation
// ==========================================
function nextScreen(screenNumber) {
    if (screenNumber > 7) return;

    // Hide current screen
    const currentScreenElement = document.getElementById(`screen${currentScreen}`);
    if (currentScreenElement) currentScreenElement.classList.remove('active');

    // Show next screen
    setTimeout(() => {
        currentScreen = screenNumber;
        const nextScreenElement = document.getElementById(`screen${screenNumber}`);
        if (nextScreenElement) {
            nextScreenElement.classList.add('active');

            // Trigger specific animations for certain screens
            if (screenNumber === 4) {
                startMeterAnimation();
            } else if (screenNumber === 6) {
                createConfetti();
            }
        }
    }, 300);
}

// ==========================================
// Cuteness Meter Animation
// ==========================================
function initMeterAnimation() {
    // This will be triggered when screen 4 becomes active
}

function startMeterAnimation() {
    const meterFill = document.getElementById('meterFill');
    const meterResult = document.getElementById('meterResult');

    // Animate meter fill to 100%
    setTimeout(() => {
        meterFill.style.width = '100%';
    }, 500);

    // Show result after animation
    setTimeout(() => {
        meterResult.classList.add('show');
    }, 2500);
}

// ==========================================
// Question Screen - Yes/No Buttons
// ==========================================
function handleYes() {
    // Create heart explosion effect
    createHeartExplosion();

    // Move to final screen
    setTimeout(() => {
        nextScreen(6);
    }, 1000);
}

function handleNo() {
    // The button will move away on hover, making it hard to click
    // But if somehow clicked, show a gentle message
    const noBtn = document.getElementById('noBtn');
    noBtn.innerHTML = '<span>Think again 💕</span>';

    setTimeout(() => {
        noBtn.innerHTML = '<span>No</span>';
    }, 2000);
}

function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 40;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

// ==========================================
// Heart Explosion Effect
// ==========================================
function createHeartExplosion() {
    const hearts = ['💖', '💕', '💗', '💓', '💝'];
    const explosionCount = 20;

    for (let i = 0; i < explosionCount; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '10000';

        document.body.appendChild(heart);

        const angle = (Math.PI * 2 * i) / explosionCount;
        const velocity = Math.random() * 200 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        heart.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => heart.remove();
    }
}

// ==========================================
// Confetti Effect
// ==========================================
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b9d', '#c44569', '#ffa07a', '#b565d8', '#8b5cf6', '#ff758c'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

            // Random shapes
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            }

            confettiContainer.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// ==========================================
// Screen Animations Setup
// ==========================================
function setupScreenAnimations() {
    // Add intersection observer for scroll-based animations if needed
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// ==========================================
// Floating Hearts for Screen 1
// ==========================================
function createFloatingHearts() {
    const container = document.querySelector('#screen1 .floating-hearts');
    if (!container) return;

    const heartCount = 15;
    const hearts = ['💖', '💕', '💗'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'particle';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.position = 'absolute';
        heart.style.animation = `floatUp ${Math.random() * 3 + 3}s ease-in infinite`;
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.opacity = '0.6';

        container.appendChild(heart);
    }
}

// Add CSS for floatUp animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.6;
        }
        90% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize floating hearts when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createFloatingHearts);
} else {
    createFloatingHearts();
}

// ==========================================
// Keyboard Navigation
// ==========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentScreen < 7) {
        nextScreen(currentScreen + 1);
    }
});

// ==========================================
// Prevent Context Menu (Optional)
// ==========================================
document.addEventListener('contextmenu', (e) => {
    // Uncomment to prevent right-click
    // e.preventDefault();
});

// ==========================================
// Touch Support for Mobile
// ==========================================
let touchStartY = 0;
let touchEndY = 0;
let touchStartX = 0;
let touchStartTime = 0;

document.addEventListener('touchstart', (e) => {
    // Don't interfere with button touches
    if (e.target.closest('button')) return;

    touchStartY = e.changedTouches[0].screenY;
    touchStartX = e.changedTouches[0].screenX;
    touchStartTime = Date.now();
});

document.addEventListener('touchend', (e) => {
    // Don't interfere with button touches
    if (e.target.closest('button')) return;

    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 80; // Increased for more deliberate swipes
    const maxSwipeTime = 500; // Maximum time for a swipe gesture
    const diff = touchStartY - touchEndY;
    const swipeTime = Date.now() - touchStartTime;

    // Only register as swipe if it's quick enough and primarily vertical
    if (Math.abs(diff) > swipeThreshold && swipeTime < maxSwipeTime) {
        if (diff > 0 && currentScreen < 7) {
            // Swipe up - next screen
            nextScreen(currentScreen + 1);
        }
    }
}

// Improved "No" button behavior for mobile
function moveNoButton() {
    const noBtn = document.getElementById('noBtn');

    // Check if it's a touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice) {
        // On mobile, make the button smaller and move it
        const maxX = window.innerWidth - 120;
        const maxY = window.innerHeight - 80;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.transition = 'all 0.3s ease';
        noBtn.style.transform = 'scale(0.9)';
    } else {
        // Desktop behavior
        const maxX = window.innerWidth - noBtn.offsetWidth - 40;
        const maxY = window.innerHeight - noBtn.offsetHeight - 40;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.transition = 'all 0.3s ease';
    }
}

// ==========================================
// Auto-start Music (with user gesture fallback)
// ==========================================
function attemptAutoPlay() {
    const bgMusic = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');

    bgMusic.play().then(() => {
        musicPlaying = true;
        musicControl.classList.add('playing');
    }).catch(err => {
        console.log('Auto-play prevented. User interaction required.');
        // Show a gentle prompt to enable music
        musicControl.style.animation = 'pulse 1s ease 3';
    });
}

// Try to play music on first user interaction
let hasInteracted = false;
['click', 'touchstart', 'keydown'].forEach(event => {
    document.addEventListener(event, () => {
        if (!hasInteracted) {
            hasInteracted = true;
            attemptAutoPlay();
        }
    }, { once: true });
});
