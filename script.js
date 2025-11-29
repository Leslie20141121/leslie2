// 等待页面加载完成
window.addEventListener('DOMContentLoaded', () => {
    // 初始化Vanta.js飞鸟效果
    initVantaEffect();

    // 添加平滑滚动
    addSmoothScroll();

    // 添加卡片鼠标跟踪效果
    addCardMouseTracking();
});

// 初始化Vanta.js飞鸟动画背景
function initVantaEffect() {
    try {
        VANTA.BIRDS({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            backgroundColor: 0x0a0a0f,
            color1: 0x667eea,
            color2: 0x764ba2,
            colorMode: "lerp",
            birdSize: 1.2,
            wingSpan: 25.00,
            speedLimit: 5.00,
            separation: 50.00,
            alignment: 50.00,
            cohesion: 50.00,
            quantity: 3.00
        });
        console.log('Vanta.js效果已加载');
    } catch (error) {
        console.error('Vanta.js加载失败:', error);
    }
}

// 平滑滚动功能
function addSmoothScroll() {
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
}

// 为项目卡片添加鼠标跟踪发光效果
function addCardMouseTracking() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        const glow = card.querySelector('.card-glow');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (glow) {
                glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(102, 126, 234, 0.4) 0%, transparent 50%)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            if (glow) {
                glow.style.background = 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)';
            }
        });
    });
}

// 添加滚动动画效果
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有section元素
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// 头像点击彩蛋效果
const avatar = document.getElementById('avatar');
if (avatar) {
    let clickCount = 0;
    avatar.addEventListener('click', () => {
        clickCount++;
        avatar.style.transform = `rotate(${clickCount * 360}deg) scale(1.2)`;

        setTimeout(() => {
            avatar.style.transform = 'rotate(0deg) scale(1)';
        }, 500);

        // 5次点击后显示彩蛋
        if (clickCount === 5) {
            showEasterEgg();
            clickCount = 0;
        }
    });
}

// 彩蛋效果
function showEasterEgg() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe'];
    const duration = 2000;
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createParticle(colors[Math.floor(Math.random() * colors.length)]);
    }
}

function createParticle(color) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '10px';
    particle.style.height = '10px';
    particle.style.backgroundColor = color;
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.boxShadow = `0 0 10px ${color}`;

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;

    particle.style.left = startX + 'px';
    particle.style.top = startY + 'px';

    document.body.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 3 + Math.random() * 5;
    const lifetime = 1000 + Math.random() * 1000;

    let x = startX;
    let y = startY;
    let opacity = 1;
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;

        if (elapsed > lifetime) {
            particle.remove();
            return;
        }

        x += Math.cos(angle) * velocity;
        y += Math.sin(angle) * velocity;
        opacity = 1 - (elapsed / lifetime);

        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.opacity = opacity;

        requestAnimationFrame(animate);
    }

    animate();
}

console.log('%c🎨 Leslie的AI作品集', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%c💡 提示：点击头像5次有惊喜哦！', 'font-size: 14px; color: #4facfe;');
