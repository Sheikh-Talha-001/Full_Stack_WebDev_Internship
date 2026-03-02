document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Form Validation Logic
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            // Get form fields
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            // Error spans
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const messageError = document.getElementById('message-error');
            const successMsg = document.getElementById('form-success');

            // Reset errors
            nameInput.classList.remove('error');
            emailInput.classList.remove('error');
            messageInput.classList.remove('error');
            nameError.textContent = '';
            emailError.textContent = '';
            messageError.textContent = '';
            successMsg.textContent = '';

            // Validate Name
            if (nameInput.value.trim() === '') {
                nameInput.classList.add('error');
                nameError.textContent = 'Name is required.';
                isValid = false;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                emailInput.classList.add('error');
                emailError.textContent = 'Email is required.';
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.classList.add('error');
                emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                messageInput.classList.add('error');
                messageError.textContent = 'Message cannot be empty.';
                isValid = false;
            }

            // If valid, send data to backend
            if (isValid) {
                successMsg.textContent = 'Sending...';
                successMsg.style.color = 'var(--text-main)';

                fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        message: messageInput.value.trim()
                    }),
                })
                    .then(response => response.json())
                    .then(data => {
                        if (data.error) {
                            successMsg.textContent = data.error;
                            successMsg.style.color = 'var(--error-color)';
                        } else {
                            successMsg.textContent = data.message || 'Thank you! Your message has been sent.';
                            successMsg.style.color = 'var(--success-color)';
                            contactForm.reset();
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        successMsg.textContent = 'An error occurred while sending your message. Please try again later.';
                        successMsg.style.color = 'var(--error-color)';
                    });
            }
        });
    }
});
