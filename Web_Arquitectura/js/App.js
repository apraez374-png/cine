// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        // Oculta la pantalla de carga
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
        // Inicializa la aplicación después de que la página y los recursos carguen
        initializeApp();
    }, 3000);
});

/**
 * Función principal que inicializa todos los componentes de la aplicación.
 * Coordina la carga de películas, carrusel, efectos visuales y sistema de recomendaciones.
 */
function initializeApp() {
    // Carga las películas si la función existe
    if (typeof loadMovies === 'function') {
        loadMovies();
    }
    
    // Inicializa el carrusel de la página principal
    if (typeof showSlide === 'function') {
        showSlide(0);
    }
    
    // Inicializa los efectos visuales y de seguimiento de los iconos sociales
    initializeSocialIcons();
    
    // Inicializa el sistema de recomendaciones basadas en el horario
    if (typeof initializeTimeProfiles === 'function') {
        initializeTimeProfiles();
    }

    console.log('CINEVERSE inicializado correctamente con perfiles inteligentes');
}

// --- Navegación de Vistas ---

/**
 * Controla la navegación entre las diferentes vistas de la aplicación
 * @param {string} view - Identificador de la vista a mostrar ('home', 'movies', 'novedades', 'mylist', 'plans')
 */
function showView(view) {
    // Oculta todas las vistas principales
    const views = ['homeView', 'moviesView', 'novedadesView', 'mylistView', 'plansView'];
    views.forEach(viewId => {
        const element = document.getElementById(viewId);
        if (element) {
            element.classList.add('hidden');
        }
    });

    // Oculta o muestra el carrusel según la vista
    const heroCarousel = document.getElementById('heroCarousel');
    if (heroCarousel) {
        heroCarousel.style.display = (view === 'home') ? 'block' : 'none';
    }
    
    // Si la vista es "Mi Lista", llamamos a la función para que la renderice
    if (view === 'mylist' && typeof renderMyList === 'function') {
        renderMyList();
    }

    // Muestra la vista seleccionada
    const selectedView = document.getElementById(view + 'View');
    if (selectedView) {
        selectedView.classList.remove('hidden');
    }
}

// --- Búsqueda ---

/**
 * Activa/desactiva la barra de búsqueda y enfoca el input
 */
function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    if (searchBar) {
        searchBar.classList.toggle('active');
        
        // Enfoca el input de búsqueda cuando se activa
        if (searchBar.classList.contains('active')) {
            const searchInput = searchBar.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
    }
}

// --- Menú Lateral (Side Menu) ---

/**
 * Abre/cierra el menú lateral móvil con animaciones
 */
function toggleSideMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('sideMenuOverlay');
    
    if (sideMenu && overlay) {
        sideMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        
        // Evita el scroll del body cuando el menú está abierto
        document.body.style.overflow = sideMenu.classList.contains('active') ? 'hidden' : 'auto';
    }
}

/**
 * Navega a una vista específica desde el menú lateral y cierra el menú
 * @param {string} view - Vista destino
 */
function navigateFromMenu(view) {
    showView(view);
    toggleSideMenu();
}

// Cierra el menú lateral con la tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const sideMenu = document.getElementById('sideMenu');
        if (sideMenu && sideMenu.classList.contains('active')) {
            toggleSideMenu();
        }
    }
});

// --- Gestión de Sesión ---

/**
 * Cierra la sesión del usuario con confirmación
 */
function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        alert('Sesión cerrada exitosamente');
        toggleSideMenu();
        // Aquí puedes agregar lógica adicional, como redirigir al login.
    }
}

// --- Efectos de Iconos Sociales y Analíticas ---

/**
 * Inicializa efectos visuales y tracking para los iconos de redes sociales
 */
function initializeSocialIcons() {
    const socialIcons = document.querySelectorAll('.social-icon');
    
    // Efecto de entrada animada escalonada
    socialIcons.forEach((icon, index) => {
        icon.style.opacity = '0';
        icon.style.transform = 'translateY(30px)';
        setTimeout(() => {
            icon.style.transition = 'all 0.5s ease';
            icon.style.opacity = '1';
            icon.style.transform = 'translateY(0)';
        }, 100 * index);
    });
    
    // Efecto "ripple" al hacer clic y tracking analítico
    socialIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            icon.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
            
            // Simulación de tracking para analíticas
            const platform = icon.getAttribute('title');
            console.log(`🔗 Usuario hizo clic en: ${platform}`);
        });
    });
}

// --- Sistema de Perfiles Inteligentes por Horario ---

/**
 * Determina el perfil de tiempo actual basado en la hora del día
 * @returns {string} - 'morning', 'afternoon', o 'evening'
 */
function getCurrentTimeProfile() {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    return 'evening';
}

/**
 * Filtra y devuelve contenido recomendado según el perfil de tiempo actual
 * Utiliza géneros y ratings apropiados para cada momento del día
 * @returns {Array} - Array de hasta 8 películas recomendadas
 */
function getRecommendedContentByTime() {
    const profile = getCurrentTimeProfile();
    let recommendedMovies = [];
    
    // Asumiendo que 'movies' es una variable global disponible
    if (typeof movies === 'undefined') {
        console.error("La variable 'movies' no está definida.");
        return [];
    }

    // Lógica de recomendación basada en el perfil horario
    switch(profile) {
        case 'morning':
            // Contenido ligero y energizante para empezar el día
            recommendedMovies = movies.filter(m => ['Comedy', 'Animation', 'Musical'].includes(m.genre) || m.rating <= 4.2);
            break;
        case 'afternoon':
            // Contenido popular y de alta calidad para la tarde
            recommendedMovies = movies.filter(m => m.rating >= 4.3).sort((a, b) => b.rating - a.rating);
            break;
        case 'evening':
            // Contenido intenso y dramático para la noche
            recommendedMovies = movies.filter(m => ['Thriller', 'Drama', 'Sci-Fi', 'Horror'].includes(m.genre) || m.rating >= 4.4);
            break;
    }
    
    return recommendedMovies.slice(0, 8); // Limita los resultados a 8 películas
}

/**
 * Actualiza dinámicamente el DOM con las recomendaciones basadas en la hora
 * Modifica el título de la sección y el contenido según el perfil horario
 */
function updateTimeBasedRecommendations() {
    const recommendedContainer = document.getElementById('recommended');
    if (recommendedContainer) {
        const timeBasedMovies = getRecommendedContentByTime();
        // Asumiendo que createMovieCard es una función global que devuelve el HTML de una tarjeta
        if (typeof createMovieCard === 'function') {
            recommendedContainer.innerHTML = timeBasedMovies.map(createMovieCard).join('');
        }
        
        // Actualiza el título de la sección según el horario
        const profile = getCurrentTimeProfile();
        const sectionTitle = document.querySelector('#homeView .content-section:nth-child(3) .section-title');
        if (sectionTitle) {
            const timeLabels = {
                'morning': '🍳 Recomendadas para Empezar el Día',
                'afternoon': '☀️ Éxitos Populares para la Tarde', 
                'evening': '🌙 Thrillers y Dramas para la Noche'
            };
            sectionTitle.textContent = timeLabels[profile];
        }
    }
}

/**
 * Inicia el sistema de perfiles por horario
 * Actualiza las recomendaciones inmediatamente y programa actualizaciones periódicas
 */
function initializeTimeProfiles() {
    updateTimeBasedRecommendations();
    // Programa una actualización automática cada hora
    setInterval(updateTimeBasedRecommendations, 60 * 60 * 1000);
    console.log('Sistema de perfiles por horario activado.');
}

// --- Exposición de Funciones Globales ---

// Expone funciones al objeto global (window) para acceso desde el HTML
window.showView = showView;
window.toggleSearch = toggleSearch;
window.toggleSideMenu = toggleSideMenu;
window.navigateFromMenu = navigateFromMenu;
window.logout = logout;
window.initializeSocialIcons = initializeSocialIcons;
window.initializeTimeProfiles = initializeTimeProfiles;
window.updateTimeBasedRecommendations = updateTimeBasedRecommendations;