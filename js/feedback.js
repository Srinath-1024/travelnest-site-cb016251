//FAQ Accordion and Feedback Form Logic

document.addEventListener('DOMContentLoaded', () => {

    // --- FAQ Accordion ---
    document.querySelectorAll('.accordion-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + 'px';
        });
    });

    // --- Feedback Form with Validation ---
    const form = document.getElementById('feedback-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('fb-name').value.trim();
        const email = document.getElementById('fb-email').value.trim();
        const message = document.getElementById('fb-message').value.trim();

        // Clear previous errors
        document.getElementById('name-error').textContent = '';
        document.getElementById('email-error').textContent = '';
        document.getElementById('message-error').textContent = '';

        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            document.getElementById('name-error').textContent = 'Name must be at least 2 characters.';
            isValid = false;
        }
        if (!emailRegex.test(email)) {
            document.getElementById('email-error').textContent = 'Please enter a valid email address.';
            isValid = false;
        }
        if (message.length < 10) {
            document.getElementById('message-error').textContent = 'Message must be at least 10 characters.';
            isValid = false;
        }

        if (isValid) {
            const feedbackData = { name, email, message, date: new Date().toISOString() };
            const all = storageHandler.get('feedbacks') || [];
            all.push(feedbackData);
            storageHandler.save('feedbacks', all);

            document.getElementById('fb-success-msg').classList.remove('hidden');
            form.reset();
            alert(`Thank you ${name}! Your message has been received.`);
        }
    });
});
