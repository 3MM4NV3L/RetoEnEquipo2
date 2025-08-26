document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll para links de navegación
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Manejo del menú móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // Animación de cards al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.feature-card, .benefit-item, .step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Manejo básico del formulario (placeholder)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por tu interés! En una implementación real, esto enviaría tus datos.');
            this.reset();
        });
    }
});

// Efecto parallax simple
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-content');
    
    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${scrolled * 0.4}px)`;
    });
});

async function loadBreweries() {
    try {
        const response = await fetch('/api/breweries');
        const breweries = await response.json();
        
        if (breweries.error) {
            throw new Error(breweries.error);
        }
        
        displayBreweries(breweries);
    } catch (error) {
        console.error('Error loading breweries:', error);
        showError('No pudimos cargar las cervecerías. Intenta nuevamente.');
    }
}

// Función para mostrar cervecerías en el HTML
function displayBreweries(breweries) {
    const breweriesContainer = document.getElementById('breweries-container');
    
    breweriesContainer.innerHTML = breweries.map(brewery => `
        <div class="brewery-card">
            <h3>${brewery.name}</h3>
            <p class="brewery-type">${brewery.brewery_type || 'Cervecería'}</p>
            <p class="brewery-location">📍 ${brewery.city}, ${brewery.state}</p>
            <p class="brewery-country">🇺🇸 ${brewery.country}</p>
            ${brewery.website_url ? `
                <a href="${brewery.website_url}" target="_blank" class="brewery-link">
                    🌐 Visitar sitio web
                </a>
            ` : ''}
        </div>
    `).join('');
}

// Función para mostrar errores
function showError(message) {
    const breweriesContainer = document.getElementById('breweries-container');
    breweriesContainer.innerHTML = `
        <div class="error-message">
            <p>${message}</p>
            <button onclick="loadBreweries()">Reintentar</button>
        </div>
    `;
}

// Cargar cervecerías cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    // ... (tu código existente)
    
    // Cargar cervecerías
    loadBreweries();
});