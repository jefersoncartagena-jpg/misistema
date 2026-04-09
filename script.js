const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// LÓGICA DE REGISTRO
const formRegistro = document.getElementById('registroForm');
if (formRegistro) {
    formRegistro.addEventListener('submit', function(event) {
        event.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const password = document.getElementById('password').value.trim();

        if (nombre === '' || correo === '' || password === '') {
            mostrarMensaje('mensajeRegistro', 'Error: Todos los campos son obligatorios.', '#f8d7da', '#721c24');
            return;
        }
        if (!formatoCorreo.test(correo)) {
            mostrarMensaje('mensajeRegistro', 'Error: Formato de correo inválido.', '#fff3cd', '#856404');
            return;
        }

        mostrarMensaje('mensajeRegistro', '¡Registro exitoso! Redirigiendo...', '#d4edda', '#155724');
        // Simula redirección al login tras registrarse
        setTimeout(() => { window.location.href = "login.html"; }, 2000);
    });
}

// LÓGICA DE LOGIN
const formLogin = document.getElementById('loginForm');
if (formLogin) {
    formLogin.addEventListener('submit', function(event) {
        event.preventDefault();
        const correo = document.getElementById('correoLogin').value.trim();
        const password = document.getElementById('passwordLogin').value.trim();

        if (correo === '' || password === '') {
            mostrarMensaje('mensajeLogin', 'Error: Complete sus credenciales.', '#f8d7da', '#721c24');
            return;
        }

        // SIMULACIÓN DE ÉXITO: Redirige a la nueva página Dashboard
        mostrarMensaje('mensajeLogin', 'Acceso correcto. Entrando...', '#cce5ff', '#004085');
        setTimeout(() => { 
            window.location.href = "dashboard.html"; 
        }, 1500);
    });
}

// FUNCIÓN PARA MODIFICAR EL CSSOM (Estilos dinámicos)
function mostrarMensaje(idCaja, texto, colorFondo, colorTexto) {
    const cajaMensaje = document.getElementById(idCaja);
    cajaMensaje.textContent = texto;
    cajaMensaje.style.display = 'block';
    cajaMensaje.style.backgroundColor = colorFondo;
    cajaMensaje.style.color = colorTexto;
    cajaMensaje.style.padding = '12px';
    cajaMensaje.style.borderRadius = '8px';
    cajaMensaje.style.border = `1px solid ${colorTexto}`;
}