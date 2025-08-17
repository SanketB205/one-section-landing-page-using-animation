        // Simple typing animation
        const words = ["Cosmos", "Future", "Digital", "Unknown"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingText = document.querySelector('.typing-text');
        
        function type() {
            const currentWord = words[wordIndex];
            const currentChar = currentWord.substring(0, charIndex);
            typingText.textContent = currentChar;
            
            if (!isDeleting && charIndex < currentWord.length) {
                charIndex++;
                setTimeout(type, 150);
            } else if (isDeleting && charIndex > 0) {
                charIndex--;
                setTimeout(type, 100);
            } else {
                isDeleting = !isDeleting;
                wordIndex = (!isDeleting) ? (wordIndex + 1) % words.length : wordIndex;
                setTimeout(type, 1200);
            }
        }
        
        // Start the typing effect
        document.addEventListener('DOMContentLoaded', type);
 