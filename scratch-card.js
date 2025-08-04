// Scratch Card Functionality
class ScratchCard {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.isScratching = false;
        this.scratchPercentage = 0;
        this.revealThreshold = 30; // Percentage to auto-reveal
        this.messageData = null;
        this.scratchStarted = false;
        
        this.init();
    }

    init() {
        // Set up the scratch card when the screen becomes active
        const scratchScreen = document.getElementById('scratch-card-screen');
        if (scratchScreen) {
            // Use MutationObserver to detect when screen becomes active
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        if (scratchScreen.classList.contains('active') && window.stillLiftApp && window.stillLiftApp.currentContext) {
                            console.log('Scratch card screen activated!');
                            setTimeout(() => this.prepareScratchCard(), 100);
                        }
                    }
                });
            });
            observer.observe(scratchScreen, { attributes: true });
        }
    }

    prepareScratchCard() {
        if (!window.stillLiftApp) return;
        
        // Get random message for current mood/context
        const messages = window.stillLiftApp.messages[window.stillLiftApp.currentMood][window.stillLiftApp.currentContext];
        this.messageData = messages[Math.floor(Math.random() * messages.length)];
        
        // Update scratch card content
        document.getElementById('scratch-title').textContent = this.messageData.title;
        document.getElementById('scratch-message').textContent = this.messageData.message;
        
        // Setup canvas
        this.setupCanvas();
        
        // Reset state
        this.scratchPercentage = 0;
        this.scratchStarted = false;
        const overlay = document.getElementById('scratch-overlay');
        overlay.classList.remove('revealed');
        overlay.style.opacity = '1';
    }

    setupCanvas() {
        this.canvas = document.getElementById('scratch-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        const container = document.querySelector('.scratch-card-container');
        
        // Set canvas size
        const rect = container.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        
        // Fill canvas with scratchable layer
        this.ctx.fillStyle = 'rgba(139, 157, 195, 1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Set up compositing for erasing
        this.ctx.globalCompositeOperation = 'destination-out';
        this.ctx.lineWidth = 25;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        
        this.bindScratchEvents();
    }

    bindScratchEvents() {
        // Click to auto-scratch
        this.canvas.addEventListener('click', (e) => {
            console.log('Canvas clicked - auto scratching!');
            this.autoScratch();
        });
        
        // Mouse events for manual scratching
        this.canvas.addEventListener('mousedown', (e) => this.startScratching(e));
        this.canvas.addEventListener('mousemove', (e) => this.scratch(e));
        this.canvas.addEventListener('mouseup', () => this.stopScratching());
        this.canvas.addEventListener('mouseleave', () => this.stopScratching());
        
        // Touch events
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startScratching(e.touches[0]);
        });
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.scratch(e.touches[0]);
        });
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.stopScratching();
        });
        
        // Auto-scratch on first tap/click (for mobile)
        this.canvas.addEventListener('click', (e) => {
            if (!this.scratchStarted) {
                this.autoScratch();
            }
        });
    }

    startScratching(e) {
        this.isScratching = true;
        this.scratchStarted = true;
        this.canvas.classList.add('scratching');
        document.getElementById('scratch-overlay').classList.add('scratching');
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.beginPath();
        this.ctx.arc(x, y, 12, 0, 2 * Math.PI);
        this.ctx.fill();
        
        this.createScratchParticles(x, y);
        this.updateScratchPercentage();
    }

    scratch(e) {
        if (!this.isScratching) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.arc(x, y, 12, 0, 2 * Math.PI);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        
        this.createScratchParticles(x, y);
        this.updateScratchPercentage();
    }

    stopScratching() {
        this.isScratching = false;
        this.canvas.classList.remove('scratching');
        document.getElementById('scratch-overlay').classList.remove('scratching');
        this.ctx.beginPath();
    }

    autoScratch() {
        // Create a revelation animation
        const steps = 30;
        let currentStep = 0;
        
        const animate = () => {
            const progress = currentStep / steps;
            const centerX = this.canvas.width / 2;
            const centerY = this.canvas.height / 2;
            const maxRadius = Math.max(this.canvas.width, this.canvas.height) / 2;
            const currentRadius = maxRadius * progress;
            
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, currentRadius, 0, 2 * Math.PI);
            this.ctx.fill();
            
            this.createScratchParticles(
                centerX + (Math.random() - 0.5) * currentRadius * 0.5,
                centerY + (Math.random() - 0.5) * currentRadius * 0.5
            );
            
            currentStep++;
            
            if (currentStep <= steps) {
                setTimeout(animate, 50);
            } else {
                this.revealCard();
            }
        };
        
        animate();
    }

    createScratchParticles(x, y) {
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.className = 'scratch-particle';
            particle.style.left = (x + (Math.random() - 0.5) * 20) + 'px';
            particle.style.top = (y + (Math.random() - 0.5) * 20) + 'px';
            
            document.querySelector('.scratch-card-container').appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    updateScratchPercentage() {
        // Simple approximation - count transparent pixels
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const pixels = imageData.data;
        let transparent = 0;
        
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] < 128) transparent++;
        }
        
        this.scratchPercentage = (transparent / (pixels.length / 4)) * 100;
        
        if (this.scratchPercentage > this.revealThreshold) {
            this.revealCard();
        }
    }

    autoScratch() {
        if (this.isRevealed) return;
        
        console.log('Auto-scratching...');
        
        // Create animated scratch effect
        let progress = 0;
        const animate = () => {
            progress += 0.15;
            
            // Draw random scratch lines
            for (let i = 0; i < 8; i++) {
                const x = Math.random() * this.canvas.width;
                const y = Math.random() * this.canvas.height;
                const radius = 20 + Math.random() * 30;
                
                this.ctx.beginPath();
                this.ctx.arc(x, y, radius, 0, Math.PI * 2);
                this.ctx.fill();
            }
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.revealCard();
            }
        };
        
        animate();
    }

    revealCard() {
        const overlay = document.getElementById('scratch-overlay');
        overlay.classList.add('revealed');
        
        // Hide canvas
        this.canvas.style.display = 'none';
        
        // Show micro-tips after a delay
        setTimeout(() => {
            this.showMicroTips();
        }, 500);
        
        // Speak the message if audio is enabled
        if (window.stillLiftApp && window.stillLiftApp.audioEnabled) {
            window.stillLiftApp.speakText(`${this.messageData.title}. ${this.messageData.message}`);
        }
    }

    showMicroTips() {
        if (!window.stillLiftApp) return;
        
        const tips = window.stillLiftApp.microTips[window.stillLiftApp.currentMood];
        const scratchContent = document.getElementById('scratch-content');
        
        // Create tips container
        const tipsContainer = document.createElement('div');
        tipsContainer.className = 'micro-tips';
        tipsContainer.style.marginTop = 'var(--spacing-md)';
        
        // Show 1-2 random tips
        const shuffledTips = [...tips].sort(() => Math.random() - 0.5).slice(0, 2);
        shuffledTips.forEach(tip => {
            const tipElement = document.createElement('div');
            tipElement.className = 'micro-tip';
            tipElement.style.fontSize = '0.8rem';
            tipElement.style.padding = 'var(--spacing-xs)';
            tipElement.style.background = 'rgba(255, 255, 255, 0.3)';
            tipElement.style.borderRadius = '8px';
            tipElement.style.marginBottom = 'var(--spacing-xs)';
            tipElement.textContent = tip;
            tipsContainer.appendChild(tipElement);
        });
        
        scratchContent.appendChild(tipsContainer);
        
        // Add "Get Another" button
        const buttonContainer = document.createElement('div');
        buttonContainer.style.marginTop = 'var(--spacing-md)';
        
        const anotherButton = document.createElement('button');
        anotherButton.className = 'action-btn primary glass-btn';
        anotherButton.style.fontSize = '0.85rem';
        anotherButton.style.padding = 'var(--spacing-xs) var(--spacing-sm)';
        anotherButton.textContent = 'Get Another';
        anotherButton.addEventListener('click', () => {
            window.stillLiftApp.showScreen('context-screen');
        });
        
        buttonContainer.appendChild(anotherButton);
        scratchContent.appendChild(buttonContainer);
    }
}

// Initialize scratch card functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for the main app to initialize
    setTimeout(() => {
        if (document.getElementById('scratch-canvas')) {
            new ScratchCard();
        }
    }, 100);
});