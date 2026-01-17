// EmailJS init
(function () {
    emailjs.init('J_HWUwrnhDQ21LtPv');
})();

// EmailJS config (DECLARADAS UNA SOLA VEZ)
const serviceID = 'default_service';
const templateID = 'template_w7xbfkm';

// ==========================
// Mobile Menu Toggle
// ==========================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ==========================
// Hero Slider
// ==========================
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (nextBtn && prevBtn && slides.length) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    setInterval(nextSlide, 5000);
}

// ==========================
// Smooth Scroll
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================
// Contact Form (EmailJS)
// ==========================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        formStatus.textContent = 'Enviando mensaje...';
        formStatus.style.color = '#666';

        emailjs.sendForm(serviceID, templateID, contactForm)
            .then(() => {
                formStatus.textContent = 'Mensaje enviado correctamente. Gracias por contactarnos.';
                formStatus.style.color = 'green';
                contactForm.reset();
            })
            .catch((error) => {
                console.error(error);
                formStatus.textContent = 'Error al enviar el mensaje. Intenta más tarde.';
                formStatus.style.color = 'red';
            });
    });
}

// ==========================
// Botones de productos
// ==========================
document.querySelectorAll('.btn-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        alert(`"${productName}" agregado al carrito`);
    });
});

// ==========================
// Carrito de compras
// ==========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartCount = document.getElementById('cartCount');

function updateCartCount() {
    cartCount.textContent = cart.length;
}

updateCartCount();

document.querySelectorAll('.btn-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();

        const productCard = button.closest('.product-card');

        const product = {
            name: productCard.querySelector('h3').textContent,
            price: productCard.querySelector('.price')?.textContent || 'Consultar',
            category: productCard.querySelector('.category')?.textContent || ''
        };

        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();

        // Feedback visual
        button.textContent = 'Agregado ✔';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = 'Agregar al carrito';
            button.disabled = false;
        }, 1500);
    });
});

//MOSTRAR ALGO EN EL CARRITO
document.getElementById('cartIcon').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('El carrito está vacío');
        return;
    }

    const items = cart.map(item => `• ${item.name}`).join('\n');
    alert(`Productos en el carrito:\n\n${items}`);
});


document.querySelectorAll('.btn-info').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productCard = button.closest('.product-card');
        if (productCard) {
            alert(`Para más información sobre "${productCard.querySelector('h3').textContent}", contáctenos.`);
        }
    });
});

// ==========================
// Animación al hacer scroll
// ==========================
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.product-card, .category-card, .stat-card, .support-card')
    .forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
