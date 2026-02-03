// Inicializar EmailJS
(function() {
    emailjs.init("0Su86khUdC40jUfNk"); // Public Key
})();

// Smooth scrolling para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Cerrar el menú móvil si está abierto
            const navMenu = document.querySelector('.nav-menu');
            const menuToggle = document.querySelector('.menu-toggle');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
});

// Menu hamburguesa para móviles
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Cerrar menú al cambiar tamaño de ventana
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Proceso - Tabs interactivos
const processSteps = document.querySelectorAll('.step');

processSteps.forEach((step, index) => {
    step.querySelector('.step-btn').addEventListener('click', () => {
        // Remover la clase active de todos los pasos
        processSteps.forEach(s => s.classList.remove('active'));
        
        // Agregar la clase active al paso clickeado
        step.classList.add('active');
    });
});

// Botones de "SOLICITAR REUNIÓN" y CTAs principales
const allCTAButtons = document.querySelectorAll('.btn-reunion, .btn-primary, .btn-secondary, .hero-cta .btn-primary');
allCTAButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Si es un botón "Ver plano" o "Ver proyectos", no hacer scroll
        if (button.textContent.includes('VER PLANO')) {
            e.preventDefault();
            alert('Esta funcionalidad estará disponible próximamente.');
            return;
        }
        
        // Si es "Descubre tu modelo ideal", ir a modelos
        if (button.textContent.includes('Descubre tu modelo ideal')) {
            e.preventDefault();
            const modelosSection = document.querySelector('#modelos');
            if (modelosSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = modelosSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            return;
        }

         // Si es "ver proyectos", ir a proyectos realizados
         if (button.textContent.includes('Ver proyectos')) {
            e.preventDefault();
            const modelosSection = document.querySelector('#proyectos');
            if (modelosSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = modelosSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            return;
        }
        
        // Para todos los demás botones, ir al formulario de contacto
        e.preventDefault();
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = contactForm.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Validación del formulario con EmailJS - CORREGIDO
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const nombre = contactForm.querySelector('input[name="nombre"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const telefono = contactForm.querySelector('input[name="telefono"]').value.trim();
        const mensaje = contactForm.querySelector('textarea[name="mensaje"]').value.trim();
        const termsCheckbox = contactForm.querySelector('#terms');
        
        // Validaciones básicas
        if (!nombre || !email || !telefono || !mensaje) {
            alert('Por favor, completa todos los campos');
            return;
        }
        
        if (!termsCheckbox || !termsCheckbox.checked) {
            alert('Debes aceptar los términos y condiciones');
            return;
        }
        
        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, ingresa un email válido');
            return;
        }
        
        // Cambiar texto del botón mientras se envía
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'ENVIANDO...';
        submitBtn.disabled = true;
        
        // Preparar parámetros para EmailJS - NOMBRES CORREGIDOS
        const templateParams = {
            from_name: nombre,      // Cambiado de from_name
            nombre: nombre,         // Variable adicional que usa tu template
            email: email,           // Cambiado de from_email a email
            telefono: telefono,     // Cambiado de phone a telefono
            mensaje: mensaje        // Cambiado de message a mensaje
        };
        
        console.log('Enviando datos:', templateParams); // Para debug
        
        // Enviar email con EmailJS
        emailjs.send('service_5wmo253', 'template_sw7xtzj', templateParams)
            .then((response) => {
                console.log('SUCCESS!', response.status, response.text);
                alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            })
            .catch((error) => {
                console.error('FAILED...', error);
                alert('Hubo un error al enviar el mensaje. Por favor, intenta nuevamente o contáctanos por WhatsApp.');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Animación de contador para las estadísticas
const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 segundos
    const increment = target / (duration / 16); // 60 FPS
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            if (target >= 1000) {
                element.textContent = Math.floor(current).toLocaleString();
            } else {
                element.textContent = Math.floor(current) + '+';
            }
            requestAnimationFrame(updateCounter);
        } else {
            if (target >= 1000) {
                element.textContent = target.toLocaleString();
            } else {
                element.textContent = target + '+';
            }
        }
    };
    
    updateCounter();
};

// Observer para las estadísticas
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statNumbers = document.querySelectorAll('.stat-card h2[data-target]');
statNumbers.forEach(stat => statsObserver.observe(stat));

// Animación fade-in para las secciones
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a las secciones
const sections = document.querySelectorAll('section:not(.hero)');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});

// Efecto parallax suave en hero
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero && scrolled < hero.offsetHeight) {
                hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Modal para galería de imágenes
const createImageModal = (imgSrc) => {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalImg = document.createElement('img');
    modalImg.src = imgSrc;
    modalImg.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
        box-shadow: 0 10px 50px rgba(0,0,0,0.5);
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="ri-close-line"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        font-size: 2rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.3s;
    `;
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.1)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
    });
    
    modal.appendChild(modalImg);
    modal.appendChild(closeBtn);
    document.body.appendChild(modal);
    
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    };
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === closeBtn || e.target.parentElement === closeBtn) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    });
};

// Agregar CSS para las animaciones del modal
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners para todas las imágenes de galería
const allGalleryImages = document.querySelectorAll('.model-gallery img, .gallery-item img');
allGalleryImages.forEach(img => {
    img.addEventListener('click', () => {
        createImageModal(img.src);
    });
});

// Animación para las tarjetas de modelo al hacer hover
const modelCards = document.querySelectorAll('.model-category');
modelCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Animación para las tarjetas de testimonios
const testimonialCards = document.querySelectorAll('.testimonial-card');
testimonialCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
});

const testimonialsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

testimonialCards.forEach(card => testimonialsObserver.observe(card));

// WhatsApp: botón flotante y botones "SOLICITAR REUNIÓN"
const whatsappBtns = document.querySelectorAll('.whatsapp-float, .btn-reunion, .btn-whatsapp');
whatsappBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const message = encodeURIComponent('Hola, me gustaría recibir más información sobre las casas ALDA.');
        const phoneNumber = '5493425929579';
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    });
});

// Inicialización: Asegurar que el primer paso del proceso esté activo
if (processSteps.length > 0 && !document.querySelector('.step.active')) {
    processSteps[0].classList.add('active');
}

// console.log('🏠 ALDA Construcciones - Website cargado correctamente');
// console.log('📱 Todas las funcionalidades interactivas están activas');
// console.log('✉️ EmailJS configurado y listo');