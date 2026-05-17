

<!-- codigo original -->

/* 1. Lógica del Formulario de Contacto (Formspree) */
const form = document.getElementById("my-form");
const status = document.getElementById("status");

async function handleSubmit(event) {
    event.preventDefault(); // Evitamos que la página se recargue
    
    const data = new FormData(event.target); // Capturamos los datos del formulario
    
    // Enviamos los datos a Formspree usando 'fetch'
    fetch(event.target.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            status.innerHTML = "¡Gracias! Tu mensaje ha sido enviado.";
            status.style.color = "#50C878"; // Verde esmeralda
            form.reset(); // Limpiamos el formulario
        } else {
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                } else {
                    status.innerHTML = "Ups! Hubo un problema al enviar.";
                }
                status.style.color = "red";
            });
        }
    }).catch(error => {
        status.innerHTML = "Ups! Hubo un problema de conexión.";
        status.style.color = "red";
    });
}

form.addEventListener("submit", handleSubmit);

/* 2. Control de Apertura y Cierre de la Terminal */
const terminalBtn = document.getElementById('terminal-toggle');
const overlay = document.getElementById('terminal-overlay');
const closeBtn = document.getElementById('close-terminal');

terminalBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    // Enfocamos el input automáticamente al abrir
    document.getElementById('terminal-input').focus(); 
});

closeBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
});

/* 3. Lógica de Comandos de la Terminal */
const input = document.getElementById('terminal-input');
const terminalBody = document.getElementById('terminal-body');

input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = input.value.toLowerCase().trim();
        const line = document.createElement('p');
        line.innerHTML = `<span class="prompt">tanaj@dev:~$</span> ${command}`;
        terminalBody.insertBefore(line, input.parentElement);

        // Lógica de comandos
        const response = document.createElement('p');
        response.style.color = "#ffffff"; // Blanco para distinguir la respuesta

        if (command === 'ayuda') {
            response.innerHTML = "> Comandos: 'proyectos', 'stack', 'clear', 'cv'";
        } else if (command === 'proyectos') {
            response.innerHTML = "> Mostrando: SignLearn (Astro+WP), Survival Vault (JS Vanilla).";
        } else if (command === 'stack') {
            response.innerHTML = "> JavaScript, HTML5, CSS3, Astro, WordPress, Linux (WSL).";
        } else if (command === 'clear') {
            // Borra todo menos el input
            terminalBody.querySelectorAll('p').forEach(p => p.remove());
            response.innerHTML = "> Consola limpia. Escribe 'ayuda'.";
        } else if (command === 'cv') {
            response.innerHTML = "> [SISTEMA] Descargando CV... (Función en desarrollo)";
        } else {
            response.innerHTML = `> Comando '${command}' no reconocido. Prueba con 'ayuda'.`;
        }

        terminalBody.insertBefore(response, input.parentElement);
        input.value = ""; // Limpia el input
        terminalBody.scrollTop = terminalBody.scrollHeight; // Auto-scroll hacia abajo
    }
});