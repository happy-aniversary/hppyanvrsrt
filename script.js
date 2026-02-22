document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Control del Inicio y Audio ---
    const startScreen = document.getElementById('start-screen');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');

    // Iniciamos la experiencia musical al tocar la "carta"
    startScreen.addEventListener('click', () => {

        // Configuramos para hacer un fade in del audio (mucho más premium que un golpe de sonido)
        bgMusic.volume = 0;
        const playPromise = bgMusic.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Fade In del volumen (de 0 a 0.5 suavemente)
                let vol = 0;
                const fadeInInterval = setInterval(() => {
                    if (vol < 0.5) {
                        vol += 0.05;
                        bgMusic.volume = vol;
                    } else {
                        clearInterval(fadeInInterval);
                    }
                }, 150);
            }).catch(error => {
                console.warn("Autoplay impedido. El navegador bloqueó el audio.", error);
            });
        }

        // Ocultamos la pantalla de inicio
        startScreen.classList.add('hidden');
        // Mostramos el contenido principal (hace trigger de la transición css)
        mainContent.classList.remove('hidden');

        // Removemos el nodo del DOM tras currir la animación para optimización visual
        setTimeout(() => {
            startScreen.style.display = 'none';
        }, 1500);
    });


    // --- 2. Sistema de Partículas (Corazones Flotantes) ---
    const particlesContainer = document.getElementById('particles');
    // Generar menos partículas en pantallas pequeñas para optimizar rendimiento móvil
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 15 : 25;

    // Crear partículas iniciales
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Propiedades aleatorias para crear un flujo orgánico
        const size = Math.random() * 25 + 10; // Entre 10px y 35px
        const left = Math.random() * 100; // 0% - 100% (ancho)
        const duration = Math.random() * 15 + 12; // 12s a 27s (movimiento lento y elegante)
        const delay = Math.random() * 10; // Retraso de aparición

        // Aplicamos estilos generados dinámicamente
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}vw`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(particle);

        // Ciclo de vida infinito: remover al final de la animación y crear una nueva
        setTimeout(() => {
            particle.remove();
            createParticle();
        }, (duration + delay) * 1000);
    }


    // --- 3. Animaciones Reveal al hacer scroll ---
    const revealElements = document.querySelectorAll('.reveal');

    // Configuración del Intersection Observer
    const revealOptions = {
        root: null, // viewport
        threshold: 0.15, // Un 15% del elemento debe estar visible
        rootMargin: "0px 0px -50px 0px" // Dispara un poco antes de que toque el fondo exacto
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Añade la clase 'active' que dispara la transición CSS
                entry.target.classList.add('active');

                // (Opcional) Si quieres que la animación ocurra una sola vez, descomenta la siguiente línea:
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });


    // --- 4. Control Inteligente de Audio (Bajar música si reproduce videos) ---
    // Removed: Videos are now set as silent, looping GIFs.

});
