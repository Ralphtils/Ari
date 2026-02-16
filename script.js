// script.js

document.addEventListener('DOMContentLoaded', () => {
    initCanvas();
    initCounter();
    initMessageReveal();
    initQuestionButtons();
    initScrollAnimations();
});

// ===== CANVAS CŒURS SUBTILS =====
function initCanvas() {
    const canvas = document.getElementById('heartsCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let hearts = [];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initHearts();
    }
    
    function initHearts() {
        hearts = [];
        const numberOfHearts = Math.floor((width * height) / 15000);
        
        for (let i = 0; i < numberOfHearts; i++) {
            hearts.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 15 + 5,
                speedY: Math.random() * 0.2 + 0.1,
                speedX: (Math.random() - 0.5) * 0.1,
                opacity: Math.random() * 0.2 + 0.1,
                rotation: Math.random() * Math.PI * 2,
                phase: Math.random() * Math.PI * 2
            });
        }
    }
    
    function drawHeart(x, y, size, opacity, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.scale(size / 15, size / 15);
        
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.bezierCurveTo(-2, -2, -6, 0, 0, 5);
        ctx.bezierCurveTo(6, 0, 2, -2, 0, 2);
        
        ctx.fillStyle = `rgba(212, 165, 165, ${opacity})`;
        ctx.fill();
        ctx.restore();
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        hearts.forEach(heart => {
            heart.y += heart.speedY;
            heart.x += Math.sin(Date.now() * 0.001 + heart.phase) * 0.02;
            heart.rotation += 0.001;
            
            if (heart.y > height + heart.size) {
                heart.y = -heart.size;
                heart.x = Math.random() * width;
            }
            
            drawHeart(heart.x, heart.y, heart.size, heart.opacity, heart.rotation);
        });
        
        requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resize);
    resize();
    animate();
}

// ===== COMPTEUR =====
function initCounter() {
    const counterElement = document.getElementById('daysCounter');
    if (!counterElement) return;
    
    const startDate = new Date(2025, 1, 15); // 15 Février 2025
    startDate.setHours(0, 0, 0, 0);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const diffTime = today - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const targetCount = diffDays > 0 ? diffDays : 0;
    
    // Animation du compteur
    let currentCount = 0;
    const duration = 2000; // 2 secondes
    const steps = 50;
    const increment = targetCount / steps;
    let step = 0;
    
    const interval = setInterval(() => {
        if (step < steps) {
            currentCount += increment;
            counterElement.textContent = Math.round(currentCount);
            step++;
        } else {
            counterElement.textContent = targetCount;
            clearInterval(interval);
        }
    }, duration / steps);
}

// ===== MESSAGE RÉVÉLATION =====
function initMessageReveal() {
    const revealBtn = document.getElementById('revealBtn');
    const secretMessage = document.getElementById('secretMessage');
    
    if (!revealBtn || !secretMessage) return;
    
    revealBtn.addEventListener('click', () => {
        secretMessage.classList.toggle('show');
        
        if (secretMessage.classList.contains('show')) {
            revealBtn.querySelector('.btn-text').textContent = 'Cacher le message';
        } else {
            revealBtn.querySelector('.btn-text').textContent = 'Lire mon message';
        }
    });
}

// ===== BOUTONS QUESTION =====
function initQuestionButtons() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const responseDiv = document.getElementById('responseMessage');
    
    // Bouton Oui
    if (yesBtn) {
        yesBtn.addEventListener('click', () => {
            responseDiv.textContent = 'Moi aussi, je t\'aime ❤️';
            responseDiv.classList.add('show');
            
            // Animation du bouton
            yesBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                yesBtn.style.transform = 'scale(1)';
            }, 200);
        });
    }
    
    // Bouton Non qui s'enfuit
    if (noBtn) {
        // Version desktop
        noBtn.addEventListener('mouseenter', () => {
            if (window.innerWidth > 768) {
                moveNoButton();
            }
        });
        
        // Version mobile
        noBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            moveNoButton();
        });
        
        // Empêcher le clic
        noBtn.addEventListener('click', (e) => {
            e.preventDefault();
            moveNoButton();
        });
    }
    
    function moveNoButton() {
        const container = document.querySelector('.buttons-group');
        const containerRect = container.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        
        const maxX = containerRect.width - btnRect.width;
        const maxY = containerRect.height - btnRect.height;
        
        const newX = Math.max(0, Math.min(maxX, Math.random() * maxX));
        const newY = Math.max(0, Math.min(maxY, Math.random() * maxY));
        
        noBtn.style.position = 'relative';
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        
        // Ajouter une petite animation
        noBtn.style.transition = 'all 0.2s ease';
        setTimeout(() => {
            noBtn.style.transition = '';
        }, 200);
    }
}

// ===== ANIMATIONS AU SCROLL =====
function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(section);
    });
    
    // Animation des éléments de la timeline au scroll
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animation = 'none';
        
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = `slideInRight 0.6s forwards ${index * 0.2}s`;
                }
            });
        }, { threshold: 0.5 });
        
        itemObserver.observe(item);
    });
}

// ===== NAVIGATION ACTIVE =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== EFFET DE SCROLL DOUX POUR LES LIENS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});