document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Página cargada - Inicializando todas las funcionalidades...');
    
    initAutoCarousel();
    
    initSmoothScroll();
    initAddToCart();
    initNewsletter();
    initProductCarousels();
    initMobileMenu();
    initAnimations();
});

function initAutoCarousel() {
    const heroCarousel = document.getElementById('heroCarousel');
    
    if (!heroCarousel) {
        console.error('❌ No se encontró el carrusel hero');
        return;
    }
    
    console.log('🔄 Inicializando carrusel automático...');
    
    setTimeout(() => {
        try {
            const existingInstance = bootstrap.Carousel.getInstance(heroCarousel);
            if (existingInstance) {
                existingInstance.dispose();
                console.log('♻️ Instancia anterior destruida');
            }
            
            const carousel = new bootstrap.Carousel(heroCarousel, {
                interval: 2000,     
                wrap: true,         
                pause: 'hover',      
                keyboard: true,      
                touch: true          
            });
            
            console.log('✅ Carrusel automático INICIALIZADO - Intervalo: 2000ms');
            
            carousel.cycle();
            
            console.log('🎯 Carrusel configurado para cambio automático cada 2 segundos');
            
        } catch (error) {
            console.error('💥 Error crítico inicializando carrusel:', error);
            emergencyCarouselFix();
        }
    }, 100);
}

function emergencyCarouselFix() {
    console.log('🆘 Ejecutando solución de emergencia para carrusel...');
    
    const heroCarousel = document.getElementById('heroCarousel');
    if (!heroCarousel) return;
    
    heroCarousel.setAttribute('data-bs-ride', 'carousel');
    heroCarousel.setAttribute('data-bs-interval', '4000');
    
    console.log('⚠️ Data attributes agregados manualmente');
}

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Ajustar para navbar fija
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                console.log(`📍 Navegando a: ${targetId}`);
            }
        });
    });
    
    console.log('✅ Scroll suave configurado');
}

function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.btn-outline-primary');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.card');
            const productName = card.querySelector('.card-title').textContent;
            const productPrice = card.querySelector('.text-primary').textContent;
            
            showAddToCartFeedback(this, productName, productPrice);
        });
    });
    
    console.log(`✅ ${addToCartButtons.length} botones de carrito configurados`);
}

function showAddToCartFeedback(button, productName, productPrice) {
    alert(`🛒 ¡${productName} añadido al carrito!\n💵 Precio: ${productPrice}`);
    
    const originalText = button.textContent;
    const originalClass = button.className;
    
    button.textContent = '✓ Añadido';
    button.classList.remove('btn-outline-primary');
    button.classList.add('btn-success');
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.className = originalClass;
        button.disabled = false;
    }, 2000);
}

function initNewsletter() {
    const newsletterBtn = document.querySelector('.newsletter .btn');
    const emailInput = document.querySelector('.newsletter input[type="email"]');
    
    if (newsletterBtn && emailInput) {
        newsletterBtn.addEventListener('click', function() {
            const email = emailInput.value.trim();
            
            if (isValidEmail(email)) {
                showNewsletterSuccess(emailInput);
            } else {
                showNewsletterError(emailInput);
            }
        });
        
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                newsletterBtn.click();
            }
        });
        
        console.log('✅ Newsletter configurado');
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNewsletterSuccess(input) {
    alert('🎉 ¡Gracias por suscribirte! Te hemos enviado un email de confirmación.');
    input.value = '';
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    
    setTimeout(() => {
        input.classList.remove('is-valid');
    }, 3000);
}

function showNewsletterError(input) {
    alert('❌ Por favor, introduce un email válido.');
    input.classList.add('is-invalid');
    input.focus();
}

function initProductCarousels() {
    const carousels = {
        'running': document.querySelector('.running-carousel .row'),
        'entrenamiento': document.querySelector('.entrenamiento-carousel .row'),
        'lifestyle': document.querySelector('.lifestyle-carousel .row'),
        'especial': document.querySelector('.especial-carousel .row')
    };
    
    let carouselsInitialized = 0;
    
    Object.keys(carousels).forEach(category => {
        if (carousels[category]) {
            setupCarouselNavigation(category, carousels[category]);
            setupCarouselDrag(carousels[category]);
            carouselsInitialized++;
        }
    });
    
    console.log(`✅ ${carouselsInitialized} carruseles de productos inicializados`);
}

function setupCarouselNavigation(category, carouselElement) {
    const prevBtn = document.querySelector(`.${category}-prev`);
    const nextBtn = document.querySelector(`.${category}-next`);
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => scrollCarousel(carouselElement, 'prev'));
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => scrollCarousel(carouselElement, 'next'));
    }
}

// 🖱️ SCROLL DE CARRUSEL
function scrollCarousel(carousel, direction) {
    if (!carousel) return;
    
    const scrollAmount = carousel.clientWidth * 0.8; 
    
    carousel.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
    });
}

// 👆 FUNCIONALIDAD DE ARRASTRE PARA CARRUSELES
function setupCarouselDrag(carousel) {
    if (!carousel) return;
    
    let isDown = false;
    let startX;
    let scrollLeft;
    
    // Eventos de mouse
    carousel.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
        carousel.style.cursor = 'grabbing';
        carousel.style.scrollBehavior = 'auto';
    });
    
    carousel.addEventListener('mouseleave', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
        carousel.style.scrollBehavior = 'smooth';
    });
    
    carousel.addEventListener('mouseup', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
        carousel.style.scrollBehavior = 'smooth';
    });
    
    carousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });
    
    // Eventos táctiles para móviles
    carousel.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });
    
    carousel.addEventListener('touchend', () => {
        isDown = false;
    });
    
    carousel.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });
}

// 📱 MENÚ MÓVIL MEJORADO
function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarNav = document.querySelector('#navbarNav');
    
    if (navbarToggler && navbarNav) {
        navbarToggler.addEventListener('click', function() {
            navbarNav.classList.toggle('show');
            console.log('📱 Menú móvil ' + (navbarNav.classList.contains('show') ? 'abierto' : 'cerrado'));
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = navbarNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarNav.classList.remove('show');
            });
        });
        
        console.log('✅ Menú móvil configurado');
    }
}

// ✨ ANIMACIONES AL HACER SCROLL
function initAnimations() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    console.log(`🎭 Animando elemento: ${entry.target.className}`);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observar tarjetas de producto
        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });
        
        console.log('✅ Animaciones al scroll configuradas');
    }
}

// 🎪 CONTADOR ANIMADO (10,000+ corredores)
function initCounterAnimation() {
    const confidenceSection = document.querySelector('#comunidad');
    
    if (confidenceSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(10000);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(confidenceSection);
    }
}

function animateCounter(target) {
    const counterElement = document.querySelector('.confidence-banner h4');
    if (!counterElement) return;
    
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            counterElement.textContent = '10,000+ corredores confían en Velocity';
            clearInterval(timer);
        } else {
            counterElement.textContent = Math.floor(current).toLocaleString() + '+ corredores confían en Velocity';
        }
    }, stepTime);
}

// 🚀 INICIALIZAR CONTADOR CUANDO LA PÁGINA ESTÉ LISTA
setTimeout(initCounterAnimation, 2000);

// 📊 CONSOLA DE DEBUG
console.log('🎯 Velocity Run - JavaScript completamente inicializado');
console.log('👉 El carrusel debería cambiar automáticamente cada 4 segundos');
console.log('👉 Si no funciona, verifica la consola para mensajes de error');

// 🛡️ MANEJO DE ERRORES GLOBAL
window.addEventListener('error', function(e) {
    console.error('💥 Error global capturado:', e.error);
});

// 🌟 INICIALIZACIÓN EXTRA SEGURA
window.addEventListener('load', function() {
    console.log('📦 Todos los recursos cargados - Verificando carrusel...');
    
    // Verificación final del carrusel
    setTimeout(() => {
        const heroCarousel = document.getElementById('heroCarousel');
        if (heroCarousel) {
            const instance = bootstrap.Carousel.getInstance(heroCarousel);
            if (instance && typeof instance.cycle === 'function') {
                console.log('✅ Carrusel verificado y funcionando correctamente');
            } else {
                console.warn('⚠️ Carrusel necesita reinicialización');
                initAutoCarousel();
            }
        }
    }, 500);
});
const carousel = new bootstrap.Carousel(heroCarousel, {
    interval: 2000,      // 4 segundos entre transiciones
    wrap: true,          // Volver al inicio
    pause: 'hover',      // Pausar al hacer hover
    keyboard: true,      // Navegación con teclado
    touch: true          // Deslizamiento táctil
});

carousel.cycle();