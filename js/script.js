const navbar = document.querySelector('.custom-navbar');
const backToTop = document.getElementById('backToTop');
const counters = document.querySelectorAll('.counter');
const reveals = document.querySelectorAll('.reveal-up');
const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}

const addScrollClass = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
};

window.addEventListener('scroll', () => {
    addScrollClass();

    if (backToTop) {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, { threshold: 0.16 });

reveals.forEach((element) => observer.observe(element));

const animateCounter = (counter) => {
    const target = Number(counter.dataset.target || 0);
    const duration = 1400;
    const startTime = performance.now();

    const update = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(target * eased);
        counter.textContent = value.toString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.textContent = target.toString();
        }
    };

    requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

addScrollClass();
