document.addEventListener('DOMContentLoaded', () => {
    initMoneyRain();
    initScrollAnimations();
});

function initMoneyRain() {
    const hero = document.querySelector('.hero');
    const canvas = document.createElement('canvas');
    canvas.classList.add('money-rain-canvas');
    hero.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = hero.offsetWidth;
    let height = hero.offsetHeight;

    canvas.width = width;
    canvas.height = height;

    const particles = [];
    const particleCount = 40; // Low count for elegance, not chaotic

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height - height; // Start above
            this.speed = Math.random() * 1.5 + 0.5; // Slow fall
            this.size = Math.random() * 15 + 10;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 2;
            this.type = Math.random() > 0.5 ? 'bill' : 'coin';
        }

        update() {
            this.y += this.speed;
            this.rotation += this.rotationSpeed;

            if (this.y > height) {
                this.y = -50;
                this.x = Math.random() * width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);

            if (this.type === 'bill') {
                // Swiss Franc-ish style (Vertical/Modern)
                ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; // Very subtle white/glass
                ctx.beginPath();
                ctx.roundRect(-this.size / 2, -this.size, this.size, this.size * 2, 2);
                ctx.fill();
                
                // Fine detail
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.lineWidth = 1;
                ctx.stroke();
            } else {
                // Coin
                ctx.fillStyle = 'rgba(213, 43, 30, 0.1)'; // Subtle Swiss Red tint
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        width = hero.offsetWidth;
        height = hero.offsetHeight;
        canvas.width = width;
        canvas.height = height;
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section, .module-card, .testimonial-card').forEach(el => {
        el.classList.add('fade-in-section');
        observer.observe(el);
    });
}
