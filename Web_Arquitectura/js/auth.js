/**
 * Sistema de Modal de Autenticación
 * Gera el modal de login/registro con toggle entre modos
 */

// Variable global para controlar el modo de autenticación (login/register)
let authMode = 'login';

/**
 * Abre el modal de autenticación
 * @param {string} type - Tipo de modal a abrir (actualmente solo 'auth')
 */
function openModal(type) {
    if (type === 'auth') {
        const authModal = document.getElementById('authModal');
        if (authModal) {
            authModal.classList.add('active');
            // Restablece el formulario al abrir el modal
            const authForm = document.getElementById('authForm');
            if (authForm) {
                authForm.reset();
            }
        }
    }
}

/**
 * Cierra el modal de autenticación
 * @param {string} type - Tipo de modal a cerrar (actualmente solo 'auth')
 */
function closeModal(type) {
    if (type === 'auth') {
        const authModal = document.getElementById('authModal');
        if (authModal) {
            authModal.classList.remove('active');
        }
    }
}

/**
 * Alterna entre modos de autenticación (login/registro)
 * Actualiza la interfaz según el modo seleccionado
 */
function toggleAuthMode() {
    // Cambia el modo entre login y register
    authMode = authMode === 'login' ? 'register' : 'login';
    
    // Actualiza la interfaz según el modo
    if (authMode === 'login') {
        // Configuración para modo Login
        document.getElementById('authTitle').textContent = 'Iniciar Sesión';
        document.getElementById('authBtn').textContent = 'Ingresar';
        document.getElementById('authSwitch').innerHTML = 
            '¿No tienes cuenta? <a class="form-link" onclick="toggleAuthMode()">Regístrate</a>';
    } else {
        // Configuración para modo Registro
        document.getElementById('authTitle').textContent = 'Registrarse';
        document.getElementById('authBtn').textContent = 'Crear Cuenta';
        document.getElementById('authSwitch').innerHTML = 
            '¿Ya tienes cuenta? <a class="form-link" onclick="toggleAuthMode()">Inicia sesión</a>';
    }
    
    // Limpia el formulario al cambiar de modo
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.reset();
    }
}

/**
 * Maneja el envío del formulario de autenticación
 * @param {Event} e - Evento de submit del formulario
 */
function handleAuthSubmit(e) {
    e.preventDefault();
    
    // Simula autenticación exitosa (en producción aquí iría la llamada a la API)
    if (authMode === 'login') {
        alert('🎬 ¡Inicio de sesión exitoso! Bienvenido a CINEVERSE');
        // Aquí iría la lógica real de autenticación
        // Ej: authenticateUser(email, password);
    } else {
        alert('✅ ¡Cuenta creada exitosamente! Ya puedes disfrutar de CINEVERSE');
        // Aquí iría la lógica real de registro
        // Ej: registerUser(email, password, userData);
    }
    
    // Cierra el modal después del éxito
    closeModal('auth');
    
    // Opcional: Recargar la página o actualizar el estado del usuario
    // updateUserStatus();
}

/**
 * Cierra el modal al hacer clic fuera del contenido
 */
function setupModalCloseOnOverlay() {
    const authModal = document.getElementById('authModal');
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) {
                closeModal('auth');
            }
        });
    }
}

/**
 * Agrega funcionalidad de cierre con tecla ESC
 */
function setupModalCloseOnEscape() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const authModal = document.getElementById('authModal');
            if (authModal && authModal.classList.contains('active')) {
                closeModal('auth');
            }
        }
    });
}

/**
 * Inicializa todos los event listeners del modal de autenticación
 */
function initializeAuthModal() {
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', handleAuthSubmit);
    }
    
    setupModalCloseOnOverlay();
    setupModalCloseOnEscape();
    
    console.log('Modal de autenticación inicializado correctamente');
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeAuthModal();
});

// --- Funciones Adicionales para Extender la Funcionalidad ---

/**
 * Valida los campos del formulario de autenticación
 * @returns {boolean} - True si la validación es exitosa
 */
function validateAuthForm() {
    const emailInput = document.querySelector('#authForm input[type="email"]');
    const passwordInput = document.querySelector('#authForm input[type="password"]');
    
    if (!emailInput || !passwordInput) {
        console.error('No se encontraron los campos del formulario');
        return false;
    }
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('❌ Por favor, ingresa un email válido');
        emailInput.focus();
        return false;
    }
    
    // Validación de contraseña
    if (password.length < 6) {
        alert('🔒 La contraseña debe tener al menos 6 caracteres');
        passwordInput.focus();
        return false;
    }
    
    // Validación adicional para registro
    if (authMode === 'register') {
        // Aquí se pueden agregar más validaciones para el registro
        console.log('Validaciones adicionales para registro pasaron');
    }
    
    return true;
}

/**
 * Simula el proceso de autenticación con el backend
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña del usuario
 */
function authenticateUser(email, password) {
    // En una implementación real, aquí iría una llamada fetch a la API
    console.log('Autenticando usuario:', { email, password });
    
    // Simulación de llamada a API
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, user: { name: 'Usuario', email: email } });
        }, 1000);
    });
}

/**
 * Simula el proceso de registro de usuario
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña del usuario
 */
function registerUser(email, password) {
    // En una implementación real, aquí iría una llamada fetch a la API
    console.log('Registrando usuario:', { email, password });
    
    // Simulación de llamada a API
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, message: 'Usuario registrado exitosamente' });
        }, 1000);
    });
}

// --- Exposición de Funciones Globales ---

// Hace las funciones disponibles globalmente para acceso desde HTML
window.openModal = openModal;
window.closeModal = closeModal;
window.toggleAuthMode = toggleAuthMode;
window.validateAuthForm = validateAuthForm;