//Global logic for all pages

// LocalStorage helper
const storageHandler = {
    save: (key, data) => localStorage.setItem(key, JSON.stringify(data)),
    get: (key) => JSON.parse(localStorage.getItem(key)),
    remove: (key) => localStorage.removeItem(key)
};

document.addEventListener('DOMContentLoaded', () => {

    // Mobile hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    const checkReveal = () => {
        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', checkReveal);
    checkReveal();

    // Destination of the Day 
    const dodCard = document.getElementById('dod-card');
    if (dodCard) {
        const dod = destinationsData[new Date().getDay() % destinationsData.length];
        document.getElementById('dod-img').src = dod.image;
        document.getElementById('dod-title').textContent = `${dod.name}, ${dod.country}`;
        document.getElementById('dod-desc').textContent = dod.description;
    }

    // Rotating travel quotes 
    const heroQuote = document.getElementById('hero-quote');
    if (heroQuote) {
        const quotes = [
            '"The world is a book and those who do not travel read only one page." - St. Augustine',
            '"Not all those who wander are lost." - J.R.R. Tolkien',
            '"Life is either a daring adventure or nothing at all." - Helen Keller',
            '"Take only memories, leave only footprints." - Chief Seattle'
        ];
        let index = 0;
        heroQuote.style.transition = 'opacity 0.5s ease-in-out';
        setInterval(() => {
            heroQuote.style.opacity = 0;
            setTimeout(() => {
                index = (index + 1) % quotes.length;
                heroQuote.textContent = quotes[index];
                heroQuote.style.opacity = 1;
            }, 500);
        }, 5000);
    }

    // Newsletter subscription 
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletter-email').value;
            storageHandler.save('newsletterEmail', email);
            const msg = document.getElementById('newsletter-msg');
            msg.textContent = 'Subscribed successfully!';
            msg.className = 'form-msg text-success';
            newsletterForm.reset();
        });
    }
});
