// StillLift Mental Health Platform
class StillLift {
    constructor() {
        this.currentMood = null;
        this.currentContext = null;
        this.currentMessageIndex = 0;
        this.audioEnabled = false;
        this.screenlessMode = false;
        this.speechSynthesis = window.speechSynthesis;
        this.currentUtterance = null;
        
        this.messages = {
            good: {
                safe: [
                    {
                        title: "Gratitude Practice",
                        message: "Take a moment to appreciate this feeling. You're doing well, and that's worth celebrating. Consider writing down one thing that made today special."
                    },
                    {
                        title: "Share Your Light",
                        message: "Your positive energy is contagious! Share a smile with someone today - it might be exactly what they need."
                    },
                    {
                        title: "Set Intentions",
                        message: "This is a great time to set a small, achievable goal for tomorrow. What would make you feel even better?"
                    },
                    {
                        title: "Spread Kindness",
                        message: "Your good mood is a gift. Consider doing something kind for someone else - it will amplify your own joy."
                    }
                ],
                moving: [
                    {
                        title: "Flow with Movement",
                        message: "Keep that positive energy flowing! As you move, notice the rhythm of your steps and let it ground you."
                    },
                    {
                        title: "Connect with Others",
                        message: "Your good mood is perfect for connecting with others. Consider reaching out to a friend or family member."
                    },
                    {
                        title: "Explore Something New",
                        message: "Use this energy to explore something new on your route today - maybe a different path or a new coffee shop."
                    },
                    {
                        title: "Creative Thinking",
                        message: "Your positive state is ideal for creative thinking. What ideas or solutions come to mind as you move?"
                    }
                ]
            },
            okay: {
                safe: [
                    {
                        title: "Embrace the Moment",
                        message: "It's perfectly normal to feel okay. Sometimes 'okay' is exactly where we need to be. Take a few deep breaths and acknowledge this moment."
                    },
                    {
                        title: "Small Improvements",
                        message: "Being okay is a stable foundation. What small thing could you do right now to feel a bit better?"
                    },
                    {
                        title: "Your Power",
                        message: "This neutral state is actually quite powerful. You have the energy to make choices that could improve your day."
                    },
                    {
                        title: "Find Gratitude",
                        message: "Okay is a good place to be. Consider what you're grateful for right now, even if it's something simple."
                    }
                ],
                moving: [
                    {
                        title: "Mindful Movement",
                        message: "Okay is a perfectly valid feeling. As you move, let the rhythm of your steps help you find your center."
                    },
                    {
                        title: "Notice Beauty",
                        message: "This neutral energy is great for observation. Notice something beautiful or interesting on your journey."
                    },
                    {
                        title: "Meditative Walking",
                        message: "Being okay while moving can be meditative. Focus on your breathing and the sensation of movement."
                    },
                    {
                        title: "Plan for Joy",
                        message: "Use this stable state to plan something small that might bring you joy later today."
                    }
                ]
            },
            bad: {
                safe: [
                    {
                        title: "Be Gentle",
                        message: "I see you're having a tough time. That's okay - difficult feelings are part of being human. You don't have to figure everything out right now."
                    },
                    {
                        title: "Self-Compassion",
                        message: "It's okay to not be okay. Take a moment to be gentle with yourself. What would feel comforting right now?"
                    },
                    {
                        title: "You're Not Alone",
                        message: "You're not alone in feeling this way. Consider reaching out to someone you trust, even if it's just to say you're having a rough day."
                    },
                    {
                        title: "This Too Shall Pass",
                        message: "This feeling won't last forever. For now, try to be as kind to yourself as you would be to a friend who's struggling."
                    }
                ],
                moving: [
                    {
                        title: "One Step at a Time",
                        message: "I understand this is hard. Sometimes movement can help shift our energy. Focus on putting one foot in front of the other."
                    },
                    {
                        title: "Notice the Good",
                        message: "You're doing the best you can right now. As you move, try to notice one thing that's not terrible - maybe the air on your skin or the sound of your footsteps."
                    },
                    {
                        title: "Be Patient",
                        message: "It's okay to feel this way while moving. Don't push yourself too hard. What would feel most supportive right now?"
                    },
                    {
                        title: "Temporary Feelings",
                        message: "This difficult moment is temporary. Keep moving if it helps, or find a quiet place to pause if you need to."
                    }
                ]
            },
            awful: {
                safe: [
                    {
                        title: "Reach Out",
                        message: "I'm so sorry you're feeling this way. You don't have to go through this alone. Is there someone you can call right now?"
                    },
                    {
                        title: "Your Feelings Matter",
                        message: "This is really hard, and your feelings are valid. Try to be extra gentle with yourself today. You're doing the best you can."
                    },
                    {
                        title: "Just Breathe",
                        message: "When things feel this overwhelming, sometimes the best thing is to just breathe. Take slow, deep breaths and know that this moment will pass."
                    },
                    {
                        title: "You Deserve Support",
                        message: "You're not alone, even if it feels that way. Consider reaching out to a crisis helpline or someone you trust. You deserve support."
                    }
                ],
                moving: [
                    {
                        title: "Find Safety",
                        message: "I know this is incredibly difficult. If you're safe to do so, try to find a quiet place to sit and breathe for a moment."
                    },
                    {
                        title: "Be Kind to Yourself",
                        message: "You're going through something really hard. Don't feel pressured to keep moving if you need to stop and rest."
                    },
                    {
                        title: "One Moment at a Time",
                        message: "This feeling is overwhelming, but it won't last forever. Focus on getting through the next few minutes, one step at a time."
                    },
                    {
                        title: "You're Not Alone",
                        message: "You're not alone in this pain. Consider calling a friend, family member, or crisis helpline. You deserve to be heard and supported."
                    }
                ]
            }
        };

        this.microTips = {
            good: [
                "Practice gratitude by naming three things you appreciate right now",
                "Share your positive energy with someone who might need it",
                "Take a moment to savor this feeling and remember it for harder times"
            ],
            okay: [
                "Try a simple stretching routine to boost your energy",
                "Listen to a favorite song or podcast",
                "Do one small thing that usually brings you joy"
            ],
            bad: [
                "Take five deep breaths, counting to four on inhale and six on exhale",
                "Try the 5-4-3-2-1 grounding technique: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste",
                "Reach out to someone you trust - you don't have to go through this alone"
            ],
            awful: [
                "If you're in crisis, call 988 immediately - you're not alone",
                "Try to find a quiet, safe space to sit and breathe",
                "Remember that this feeling is temporary, even if it doesn't feel that way"
            ]
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.loadUserPreferences();
        this.setupAccessibility();
    }

    bindEvents() {
        // Mood selection
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectMood(e.target.closest('.mood-btn').dataset.mood));
        });

        // Context selection
        document.querySelectorAll('.context-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectContext(e.target.closest('.context-btn').dataset.context));
        });

        // Card selection
        document.querySelectorAll('.tarot-card').forEach(card => {
            card.addEventListener('click', (e) => this.selectCard(e.target.closest('.tarot-card').dataset.card));
        });

        // Navigation
        const backToMood = document.getElementById('back-to-mood');
        if (backToMood) {
            backToMood.addEventListener('click', () => this.showScreen('landing-screen'));
        }
        
        const backToContext = document.getElementById('back-to-context');
        if (backToContext) {
            backToContext.addEventListener('click', () => this.showScreen('context-screen'));
        }
        
        const startOver = document.getElementById('start-over');
        if (startOver) {
            startOver.addEventListener('click', () => this.resetApp());
        }
        
        const giveMeAnother = document.getElementById('give-me-another');
        if (giveMeAnother) {
            giveMeAnother.addEventListener('click', () => this.showNextMessage());
        }

        // Audio controls
        const audioPlay = document.getElementById('audio-play');
        if (audioPlay) {
            audioPlay.addEventListener('click', () => this.playCurrentMessage());
        }

        // Accessibility controls
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
        
        const readAloudToggle = document.getElementById('read-aloud-toggle');
        if (readAloudToggle) {
            readAloudToggle.addEventListener('click', () => this.toggleReadAloud());
        }
        
        const screenlessToggle = document.getElementById('screenless-toggle');
        if (screenlessToggle) {
            screenlessToggle.addEventListener('click', () => this.toggleScreenless());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    selectMood(mood) {
        this.currentMood = mood;
        this.currentMessageIndex = 0;
        this.showScreen('context-screen');
        this.speakText(`You selected ${mood}. Where are you right now?`);
    }

    selectContext(context) {
        this.currentContext = context;
        
        // Check which experience screen is available
        if (document.getElementById('card-selection-screen')) {
            this.prepareCards();
            this.showScreen('card-selection-screen');
            this.speakText(`You're in a ${context} place. Choose a card that calls to you.`);
        } else if (document.getElementById('scratch-card-screen')) {
            this.showScreen('scratch-card-screen');
            this.speakText(`You're in a ${context} place. Scratch to reveal your guidance.`);
        } else if (document.getElementById('fortune-cookie-screen')) {
            this.showScreen('fortune-cookie-screen');
            this.speakText(`You're in a ${context} place. Tap to open your wellness fortune.`);
        } else {
            // Fallback to direct message
            this.showMessage();
        }
    }

    prepareCards() {
        const messages = this.messages[this.currentMood][this.currentContext];
        // Shuffle and select 3 random messages for the cards
        const shuffledMessages = [...messages].sort(() => Math.random() - 0.5).slice(0, 3);
        
        shuffledMessages.forEach((messageData, index) => {
            const cardContent = document.getElementById(`card-content-${index}`);
            cardContent.innerHTML = `
                <h4>${messageData.title}</h4>
                <p>${messageData.message.substring(0, 100)}...</p>
            `;
        });
        
        this.cardMessages = shuffledMessages;
    }

    selectCard(cardIndex) {
        const selectedCard = document.querySelector(`.tarot-card[data-card="${cardIndex}"]`);
        
        // Add zoom and flip effects
        selectedCard.classList.add('flipped', 'zoomed');
        
        // Fade out other cards with calming effect
        document.querySelectorAll('.tarot-card').forEach((card, index) => {
            if (index !== parseInt(cardIndex)) {
                card.classList.add('faded-out');
            }
        });
        
        // Wait for flip animation, then show message with calming delay
        setTimeout(() => {
            this.currentSelectedMessage = this.cardMessages[cardIndex];
            this.showScreen('message-screen');
        }, 1200);
    }

    showMessage() {
        // Use selected card message if available, otherwise use current message index
        const messageData = this.currentSelectedMessage || this.messages[this.currentMood][this.currentContext][this.currentMessageIndex];
        const tips = this.microTips[this.currentMood];

        document.getElementById('message-title').textContent = messageData.title;
        document.getElementById('message-text').textContent = messageData.message;
        
        const tipsContainer = document.getElementById('micro-tips');
        tipsContainer.innerHTML = '';
        
        // Show 1-3 random tips
        const shuffledTips = [...tips].sort(() => Math.random() - 0.5).slice(0, Math.min(3, tips.length));
        shuffledTips.forEach(tip => {
            const tipElement = document.createElement('div');
            tipElement.className = 'micro-tip';
            tipElement.textContent = tip;
            tipsContainer.appendChild(tipElement);
        });

        this.showScreen('message-screen');
        
        if (this.audioEnabled) {
            this.speakText(`${messageData.title}. ${messageData.message}`);
        }
    }

    playCurrentMessage() {
        const title = document.getElementById('message-title').textContent;
        const message = document.getElementById('message-text').textContent;
        this.speakText(`${title}. ${message}`);
    }

    showNextMessage() {
        const messages = this.messages[this.currentMood][this.currentContext];
        this.currentMessageIndex = (this.currentMessageIndex + 1) % messages.length;
        this.showMessage();
    }

    showScreen(screenId) {
        const currentScreen = document.querySelector('.screen.active');
        const newScreen = document.getElementById(screenId);
        
        if (currentScreen) {
            currentScreen.classList.add('sliding-out');
            setTimeout(() => {
                currentScreen.classList.remove('active', 'sliding-out');
            }, 800);
        }
        
        setTimeout(() => {
            newScreen.classList.add('active');
        }, 400);
    }

    resetApp() {
        this.currentMood = null;
        this.currentContext = null;
        this.currentMessageIndex = 0;
        this.currentSelectedMessage = null;
        
        // Reset all cards
        document.querySelectorAll('.tarot-card').forEach(card => {
            card.classList.remove('flipped');
        });
        
        this.showScreen('landing-screen');
        this.stopSpeaking();
        this.speakText('How are you feeling today?');
    }

    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('theme-toggle');
        const isDark = body.classList.contains('dark-mode');
        
        if (isDark) {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeToggle.classList.remove('active');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            themeToggle.classList.add('active');
            localStorage.setItem('theme', 'dark');
        }
    }

    toggleReadAloud() {
        this.audioEnabled = !this.audioEnabled;
        const toggle = document.getElementById('read-aloud-toggle');
        toggle.classList.toggle('active', this.audioEnabled);
        
        localStorage.setItem('audio', this.audioEnabled ? 'enabled' : 'disabled');
        this.speakText(this.audioEnabled ? 'Read aloud enabled' : 'Read aloud disabled');
    }

    toggleScreenless() {
        this.screenlessMode = !this.screenlessMode;
        const body = document.body;
        
        if (this.screenlessMode) {
            body.classList.add('screenless-mode');
            body.classList.remove('normal-mode');
            localStorage.setItem('screenless', 'enabled');
            this.speakText('Screenless mode enabled. All content will be read aloud.');
        } else {
            body.classList.add('normal-mode');
            body.classList.remove('screenless-mode');
            localStorage.setItem('screenless', 'disabled');
            this.speakText('Normal mode enabled.');
        }
    }

    speakText(text) {
        if (!this.audioEnabled && !this.screenlessMode) return;
        
        this.stopSpeaking();
        
        this.currentUtterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance.rate = 0.9;
        this.currentUtterance.pitch = 1;
        this.currentUtterance.volume = 0.8;
        
        // Try to use a calming voice if available
        const voices = this.speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.name.includes('Samantha') || 
            voice.name.includes('Google UK English Female') ||
            voice.name.includes('Microsoft Zira')
        );
        
        if (preferredVoice) {
            this.currentUtterance.voice = preferredVoice;
        }
        
        this.speechSynthesis.speak(this.currentUtterance);
    }

    stopSpeaking() {
        if (this.currentUtterance) {
            this.speechSynthesis.cancel();
            this.currentUtterance = null;
        }
    }

    loadUserPreferences() {
        // Load theme preference
        const savedTheme = localStorage.getItem('theme');
        const themeToggle = document.getElementById('theme-toggle');
        if (savedTheme === 'dark') {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            themeToggle.classList.add('active');
        }

        // Load audio preference
        const savedAudio = localStorage.getItem('audio');
        if (savedAudio === 'enabled') {
            this.audioEnabled = true;
            document.body.classList.add('audio-enabled');
            document.body.classList.remove('audio-disabled');
        } else {
            document.body.classList.add('audio-disabled');
            document.body.classList.remove('audio-enabled');
        }

        // Load screenless preference
        const savedScreenless = localStorage.getItem('screenless');
        if (savedScreenless === 'enabled') {
            this.screenlessMode = true;
            document.body.classList.add('screenless-mode');
            document.body.classList.remove('normal-mode');
        } else {
            document.body.classList.add('normal-mode');
            document.body.classList.remove('screenless-mode');
        }
    }

    setupAccessibility() {
        // Add ARIA labels and roles
        document.querySelectorAll('.mood-btn').forEach((btn, index) => {
            btn.setAttribute('role', 'button');
            btn.setAttribute('tabindex', '0');
            btn.setAttribute('aria-label', `Select mood: ${btn.dataset.mood}`);
        });

        document.querySelectorAll('.context-btn').forEach((btn, index) => {
            btn.setAttribute('role', 'button');
            btn.setAttribute('tabindex', '0');
            btn.setAttribute('aria-label', `Select context: ${btn.dataset.context}`);
        });

        // Add skip link for screen readers
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        document.querySelector('main').id = 'main-content';

        // Handle voice loading
        if (this.speechSynthesis.onvoiceschanged !== undefined) {
            this.speechSynthesis.onvoiceschanged = () => {
                // Voices are now loaded
            };
        }
    }

    handleKeyboard(e) {
        // Escape key to go back or reset
        if (e.key === 'Escape') {
            if (document.getElementById('context-screen').classList.contains('active')) {
                this.showScreen('landing-screen');
            } else if (document.getElementById('message-screen').classList.contains('active')) {
                this.showScreen('context-screen');
            }
        }

        // Space/Enter for buttons
        if (e.key === ' ' || e.key === 'Enter') {
            if (e.target.classList.contains('mood-btn')) {
                e.preventDefault();
                this.selectMood(e.target.dataset.mood);
            } else if (e.target.classList.contains('context-btn')) {
                e.preventDefault();
                this.selectContext(e.target.dataset.context);
            }
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StillLift();
});

// Handle page visibility changes for audio
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Stop speaking when page is hidden
        if (window.stillLiftApp) {
            window.stillLiftApp.stopSpeaking();
        }
    }
});

// Handle beforeunload to clean up audio
window.addEventListener('beforeunload', () => {
    if (window.stillLiftApp) {
        window.stillLiftApp.stopSpeaking();
    }
}); 