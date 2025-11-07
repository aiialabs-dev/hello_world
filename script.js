const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const particlesContainer = document.getElementById('particles');

const colors = ['#ffffff', '#ffd700', '#ff6b6b', '#4ecdc4', '#ffe66d'];
const texts = ['Hello World', 'Bonjour le Monde', 'Hola Mundo', 'Ciao Mondo', 'こんにちは世界'];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
    const currentText = texts[currentTextIndex];
    
    if (isDeleting) {
        title.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        typingSpeed = 50;
    } else {
        title.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && currentCharIndex === currentText.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % texts.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeWriter, typingSpeed);
}

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = color;
    particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 20000);
}

function initParticles() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => createParticle(), i * 200);
    }
    setInterval(createParticle, 300);
}

title.addEventListener('mouseenter', () => {
    title.style.textShadow = '0 4px 30px rgba(255, 255, 255, 0.6)';
});

title.addEventListener('mouseleave', () => {
    title.style.textShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
});

subtitle.addEventListener('click', () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    subtitle.style.color = randomColor;
    setTimeout(() => {
        subtitle.style.color = 'rgba(255, 255, 255, 0.9)';
    }, 1000);
});

setTimeout(() => {
    typeWriter();
}, 1000);

initParticles();

