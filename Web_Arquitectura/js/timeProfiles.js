// Sistema de Perfiles Inteligentes por Horario
class TimeProfileManager {
    constructor() {
        /**
         * CONFIGURACIÓN DE PERFILES POR HORARIO:
         * Define tres perfiles principales con sus criterios de filtrado
         * - morning (6:00 - 11:59): Contenido ligero y energizante
         * - afternoon (12:00 - 17:59): Lo más popular y mejor valorado  
         * - evening (18:00 - 5:59): Dramas intensos y thrillers
         */
        this.profiles = {
            morning: {
                name: 'Mañana',
                icon: '🍳',
                hours: [6, 7, 8, 9, 10, 11],
                description: 'Contenido ligero y energizante',
                filters: {
                    genres: ['Comedy', 'Animation', 'Musical'],
                    maxRating: 4.2,
                    minYear: 2010
                }
            },
            afternoon: {
                name: 'Tarde', 
                icon: '☀️',
                hours: [12, 13, 14, 15, 16, 17],
                description: 'Lo más popular del momento',
                filters: {
                    minRating: 4.3,
                    sortBy: 'rating'
                }
            },
            evening: {
                name: 'Noche',
                icon: '🌙',
                hours: [18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5],
                description: 'Dramas intensos y thrillers',
                filters: {
                    genres: ['Thriller', 'Drama', 'Sci-Fi', 'Horror'],
                    minRating: 4.0
                }
            }
        };
        
        this.currentProfile = null;
    }
    
    /**
     * Determina el perfil actual basado en la hora del sistema
     * @returns {string} Nombre del perfil activo ('morning', 'afternoon', 'evening')
     */
    getCurrentProfile() {
        const hour = new Date().getHours();
        
        for (const [profileName, profile] of Object.entries(this.profiles)) {
            if (profile.hours.includes(hour)) {
                return profileName;
            }
        }
        
        return 'evening'; // Perfil por defecto si no hay coincidencia
    }
    
    /**
     * Obtiene los datos completos de un perfil específico
     * @param {string} profileName - Nombre del perfil a obtener
     * @returns {Object} Configuración completa del perfil
     */
    getProfileData(profileName) {
        return this.profiles[profileName] || this.profiles.evening;
    }
    
    /**
     * Filtra y ordena películas según los criterios del perfil
     * @param {Array} movies - Lista completa de películas
     * @param {string} profileName - Perfil a aplicar
     * @returns {Array} Lista filtrada de hasta 8 películas
     */
    filterMoviesForProfile(movies, profileName) {
        const profile = this.getProfileData(profileName);
        let filteredMovies = [...movies];
        
        // Aplicar filtros de género
        if (profile.filters.genres) {
            filteredMovies = filteredMovies.filter(movie => 
                profile.filters.genres.includes(movie.genre)
            );
        }
        
        // Aplicar filtro de rating mínimo
        if (profile.filters.minRating) {
            filteredMovies = filteredMovies.filter(movie => 
                movie.rating >= profile.filters.minRating
            );
        }
        
        // Aplicar filtro de rating máximo  
        if (profile.filters.maxRating) {
            filteredMovies = filteredMovies.filter(movie =>
                movie.rating <= profile.filters.maxRating
            );
        }
        
        // Aplicar filtro de año mínimo
        if (profile.filters.minYear) {
            filteredMovies = filteredMovies.filter(movie =>
                movie.year >= profile.filters.minYear
            );
        }
        
        // Ordenar si es necesario
        if (profile.filters.sortBy === 'rating') {
            filteredMovies.sort((a, b) => b.rating - a.rating);
        }
        
        return filteredMovies.slice(0, 8); // Limitar a 8 resultados
    }
    
    /**
     * Actualiza todos los elementos de la UI relacionados con el perfil
     */
    updateUI() {
        const currentProfileName = this.getCurrentProfile();
        const profile = this.getProfileData(currentProfileName);
        
        // Actualizar badge en el header si existe
        this.updateProfileBadge(profile);
        
        // Actualizar sección de recomendaciones
        this.updateRecommendationsSection(profile);
    }
    
    /**
     * Crea o actualiza el badge del perfil en el header
     * @param {Object} profile - Datos del perfil activo
     */
    updateProfileBadge(profile) {
        let badge = document.getElementById('timeProfileBadge');
        
        if (!badge) {
            badge = document.createElement('div');
            badge.id = 'timeProfileBadge';
            badge.className = 'time-profile-badge';
            
            const headerActions = document.querySelector('.header-actions');
            if (headerActions) {
                headerActions.parentNode.insertBefore(badge, headerActions);
            }
        }
        
        badge.innerHTML = `
            <span class="time-profile-icon">${profile.icon}</span>
            <span>Modo ${profile.name}</span>
        `;
    }
    
    /**
     * Actualiza el título y contenido de la sección de recomendaciones
     * @param {Object} profile - Datos del perfil activo
     */
    updateRecommendationsSection(profile) {
        const sectionTitle = document.querySelector('#homeView .content-section:nth-child(3) .section-title');
        if (sectionTitle) {
            sectionTitle.textContent = `${profile.icon} ${profile.description}`;
        }
    }
}

// Inicializar el gestor de perfiles como instancia global
const timeProfileManager = new TimeProfileManager();

/**
 * FUNCIÓN PRINCIPAL DE INICIALIZACIÓN:
 * - Filtra películas según el perfil horario actual
 * - Actualiza la sección de recomendaciones
 * - Aplica cambios en la UI
 */
function initializeTimeProfiles() {
    // Actualizar recomendaciones basadas en horario
    const recommendedMovies = timeProfileManager.filterMoviesForProfile(
        movies, 
        timeProfileManager.getCurrentProfile()
    );
    
    const recommendedContainer = document.getElementById('recommended');
    if (recommendedContainer) {
        recommendedContainer.innerHTML = recommendedMovies.map(createMovieCard).join('');
    }
    
    // Actualizar UI con badge y títulos
    timeProfileManager.updateUI();
    
    console.log('Perfiles inteligentes por horario activados');
}

// Actualizar automáticamente cada hora para reflejar cambios de perfil
setInterval(initializeTimeProfiles, 60 * 60 * 1000);

// Hacer disponible globalmente para integración con otros módulos
window.timeProfileManager = timeProfileManager;
window.initializeTimeProfiles = initializeTimeProfiles;