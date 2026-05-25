
class TypingAnimation {
    constructor(elementId, text, speed = 100, loopDelay = 2000) {
        this.element = document.getElementById(elementId);
        this.text = text;
        this.speed = speed;
        this.loopDelay = loopDelay;
        this.index = 0;
        this.cursor = document.querySelector('.cursor');
        this.isTyping = false;
        this.timeoutId = null;
    }

    start() {
        this.isTyping = true;
        this.type();
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            
            // Vary speed slightly for more natural feel
            const randomDelay = this.speed + Math.random() * 50;
            this.timeoutId = setTimeout(() => this.type(), randomDelay);
        } else {
            // Animation complete, show cursor and schedule restart
            this.cursor.classList.remove('hidden');
            this.isTyping = false;
            this.scheduleReset();
        }
    }

    scheduleReset() {
        // Wait for loopDelay milliseconds before restarting
        this.timeoutId = setTimeout(() => {
            this.reset();
        }, this.loopDelay);
    }

    reset() {
        this.element.textContent = '';
        this.index = 0;
        this.cursor.classList.add('hidden');
        this.start();
    }

    stop() {
        // Cancel any pending timeouts
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
        this.isTyping = false;
    }
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const typing = new TypingAnimation('typing-text', 'HELLO WORLD', 120, 2000);
    typing.start();

    // Click to manually restart the animation
    document.querySelector('.monitor-screen').addEventListener('click', () => {
        typing.stop();
        typing.reset();
    });
});
