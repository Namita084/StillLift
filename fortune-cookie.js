// Fortune Cookie Functionality
class FortuneCookie {
    constructor() {
        this.messageData = null;
        this.isOpened = false;
        this.cookieWrapper = null;
        this.fortuneSlip = null;
        this.tapHint = null;
        
        this.init();
    }

    init() {
        // Set up the fortune cookie when the screen becomes active
        const fortuneScreen = document.getElementById('fortune-cookie-screen');
        if (fortuneScreen) {
            // Use MutationObserver to detect when screen becomes active
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        if (fortuneScreen.classList.contains('active') && window.stillLiftApp && window.stillLiftApp.currentContext) {
                            this.prepareFortuneCookie();
                        }
                    }
                });
            });
            observer.observe(fortuneScreen, { attributes: true });
        }
    }

    prepareFortuneCookie() {
        if (!window.stillLiftApp) return;
        
        // Get random message for current mood/context
        const messages = window.stillLiftApp.messages[window.stillLiftApp.currentMood][window.stillLiftApp.currentContext];
        this.messageData = messages[Math.floor(Math.random() * messages.length)];
        
        // Update fortune content
        document.getElementById('fortune-title').textContent = this.messageData.title;
        document.getElementById('fortune-message').textContent = this.messageData.message;
        
        // Get elements
        this.cookieWrapper = document.getElementById('cookie-wrapper');
        this.fortuneSlip = document.getElementById('fortune-slip');
        this.tapHint = document.getElementById('tap-hint');
        
        // Reset state
        this.isOpened = false;
        this.cookieWrapper.classList.remove('cracking', 'opened');
        this.fortuneSlip.classList.remove('revealed');
        this.tapHint.classList.remove('hidden');
        
        // Bind events
        this.bindEvents();
    }

    bindEvents() {
        if (!this.cookieWrapper) return;
        
        // Remove existing listeners
        this.cookieWrapper.replaceWith(this.cookieWrapper.cloneNode(true));
        this.cookieWrapper = document.getElementById('cookie-wrapper');
        
        // Click/touch to open cookie
        this.cookieWrapper.addEventListener('click', () => {
            console.log('Fortune cookie clicked!');
            this.openCookie();
        });
        this.cookieWrapper.addEventListener('touchstart', (e) => {
            e.preventDefault();
            console.log('Fortune cookie touched!');
            this.openCookie();
        });
        
        // Add bounce animation
        this.addBounceAnimation();
    }
    
    addBounceAnimation() {
        if (!this.cookieWrapper) return;
        
        // Add subtle bounce every 3 seconds
        setInterval(() => {
            if (!this.isOpened) {
                this.cookieWrapper.style.animation = 'cookieBounce 0.6s ease-in-out';
                setTimeout(() => {
                    this.cookieWrapper.style.animation = '';
                }, 600);
            }
        }, 3000);
    }

    openCookie() {
        if (this.isOpened) return;
        
        this.isOpened = true;
        
        // Hide hint
        this.tapHint.classList.add('hidden');
        
        // Start cracking animation
        this.cookieWrapper.classList.add('cracking');
        
        // Create crack particles
        this.createCrackParticles();
        
        // Play crack sound (if audio enabled)
        if (window.stillLiftApp && window.stillLiftApp.audioEnabled) {
            // Could add a soft crack sound here
        }
        
        // After crack animation, open cookie
        setTimeout(() => {
            this.cookieWrapper.classList.remove('cracking');
            this.cookieWrapper.classList.add('opened');
            
            // Show fortune slip after cookie opens
            setTimeout(() => {
                this.revealFortune();
            }, 400);
            
        }, 500);
    }

    createCrackParticles() {
        const container = document.querySelector('.fortune-cookie-container');
        const centerX = container.offsetWidth / 2;
        const centerY = container.offsetHeight / 2;
        
        // Create particles around the crack
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'fortune-particle';
            
            const angle = (i / 8) * 2 * Math.PI;
            const distance = 30 + Math.random() * 20;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            container.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }
    }

    revealFortune() {
        // Show fortune slip with animation
        this.fortuneSlip.classList.add('revealed');
        
        // Create sparkle particles
        this.createSparkleParticles();
        
        // Speak the fortune if audio is enabled
        if (window.stillLiftApp && window.stillLiftApp.audioEnabled) {
            setTimeout(() => {
                window.stillLiftApp.speakText(`Your fortune: ${this.messageData.title}. ${this.messageData.message}`);
            }, 800);
        }
        
        // Show micro-tips and action buttons after a delay
        setTimeout(() => {
            this.addFortuneActions();
        }, 1200);
    }

    createSparkleParticles() {
        const container = document.querySelector('.fortune-cookie-container');
        const centerX = container.offsetWidth / 2;
        const centerY = container.offsetHeight / 2;
        
        // Create sparkle particles
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'fortune-particle sparkle';
            
            const angle = (i / 12) * 2 * Math.PI;
            const distance = 40 + Math.random() * 30;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            container.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 1500);
        }
    }

    addFortuneActions() {
        if (!window.stillLiftApp) return;
        
        const slipContent = document.querySelector('.slip-content');
        
        // Add micro-tips
        const tips = window.stillLiftApp.microTips[window.stillLiftApp.currentMood];
        const tipsContainer = document.createElement('div');
        tipsContainer.className = 'micro-tips';
        tipsContainer.style.marginTop = 'var(--spacing-md)';
        tipsContainer.style.borderTop = '1px solid var(--glass-border)';
        tipsContainer.style.paddingTop = 'var(--spacing-sm)';
        
        // Show 1-2 random tips
        const shuffledTips = [...tips].sort(() => Math.random() - 0.5).slice(0, 2);
        shuffledTips.forEach(tip => {
            const tipElement = document.createElement('div');
            tipElement.className = 'micro-tip';
            tipElement.style.fontSize = '0.75rem';
            tipElement.style.padding = 'var(--spacing-xs)';
            tipElement.style.background = 'rgba(114, 160, 193, 0.1)';
            tipElement.style.borderRadius = '6px';
            tipElement.style.marginBottom = 'var(--spacing-xs)';
            tipElement.style.borderLeft = '3px solid var(--primary-blue)';
            tipElement.textContent = tip;
            tipsContainer.appendChild(tipElement);
        });
        
        slipContent.appendChild(tipsContainer);
        
        // Add action buttons
        const buttonContainer = document.createElement('div');
        buttonContainer.style.marginTop = 'var(--spacing-md)';
        buttonContainer.style.display = 'flex';
        buttonContainer.style.gap = 'var(--spacing-sm)';
        buttonContainer.style.justifyContent = 'center';
        
        const anotherButton = document.createElement('button');
        anotherButton.className = 'action-btn primary glass-btn';
        anotherButton.style.fontSize = '0.8rem';
        anotherButton.style.padding = 'var(--spacing-xs) var(--spacing-sm)';
        anotherButton.style.minHeight = '36px';
        anotherButton.textContent = 'Another Fortune';
        anotherButton.addEventListener('click', () => {
            window.stillLiftApp.showScreen('context-screen');
        });
        
        const shareButton = document.createElement('button');
        shareButton.className = 'action-btn secondary glass-btn';
        shareButton.style.fontSize = '0.8rem';
        shareButton.style.padding = 'var(--spacing-xs) var(--spacing-sm)';
        shareButton.style.minHeight = '36px';
        shareButton.textContent = 'Share';
        shareButton.addEventListener('click', () => {
            this.shareFortune();
        });
        
        buttonContainer.appendChild(anotherButton);
        buttonContainer.appendChild(shareButton);
        slipContent.appendChild(buttonContainer);
        
        // Re-animate the fortune slip to accommodate new content
        this.fortuneSlip.style.transform = 'translate(-50%, -50%) scale(1.05) rotateZ(0deg)';
        setTimeout(() => {
            this.fortuneSlip.style.transform = 'translate(-50%, -50%) scale(1) rotateZ(0deg)';
        }, 200);
    }

    shareFortune() {
        if (navigator.share) {
            navigator.share({
                title: 'My StillLift Fortune',
                text: `${this.messageData.title}: ${this.messageData.message}`,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            const text = `${this.messageData.title}: ${this.messageData.message} - StillLift`;
            navigator.clipboard.writeText(text).then(() => {
                // Show a brief feedback
                const shareButton = event.target;
                const originalText = shareButton.textContent;
                shareButton.textContent = 'Copied!';
                setTimeout(() => {
                    shareButton.textContent = originalText;
                }, 1500);
            });
        }
    }

    // Create floating wisdom particles for ambiance
    createAmbientParticles() {
        const container = document.querySelector('.fortune-cookie-container');
        
        setInterval(() => {
            if (!this.isOpened) {
                const particle = document.createElement('div');
                particle.textContent = '✨';
                particle.style.position = 'absolute';
                particle.style.fontSize = '0.8rem';
                particle.style.opacity = '0.6';
                particle.style.pointerEvents = 'none';
                particle.style.left = Math.random() * container.offsetWidth + 'px';
                particle.style.top = container.offsetHeight + 'px';
                particle.style.animation = 'float-up 4s linear forwards';
                
                container.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, 4000);
            }
        }, 3000);
    }
}

// Add float-up animation for ambient particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float-up {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.6;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize fortune cookie functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for the main app to initialize
    setTimeout(() => {
        if (document.getElementById('cookie-wrapper')) {
            const fortuneCookie = new FortuneCookie();
            fortuneCookie.createAmbientParticles();
        }
    }, 100);
});