// Toggle Mobile Menu
const menu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

menu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Handle Navigation Clicks
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default scroll

        const target = e.target.getAttribute('href');

        if (target === '#about') {
            document.getElementById('dynamicContent').innerText =
                "Ftech is your destination where you can find all your business solutions in one place.";
        } else if (target === '#contact') {
            document.getElementById('dynamicContent').innerText =
                "support@ftech.co.za";
        } else {
            document.getElementById('dynamicContent').innerText = "";
        }

        navLinks.classList.remove('active'); // Close menu after click
    });
});

// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    
    const inputs = this.querySelectorAll('input');
    let isValid = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") isValid = false;
    });

    if (!isValid) {
        feedback.innerText = "Please fill in all fields.";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "Message sent successfully!";
        feedback.style.color = "green";
        this.reset();
        navLinks.classList.remove('active');
    }
});
