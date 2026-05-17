

<!-- codigo original -->

/* 1. Variables: El cerebro de nuestros colores */
:root {
    --bg-dark: #0f172a;       /* Gris azulado muy oscuro */
    --bg-card: #1e293b;       /* Un tono más claro para las tarjetas */
    --accent: #50C878;        /* Verde Esmeralda */
    --text-main: #f8fafc;     /* Blanco suave para no cansar la vista */
    --text-dim: #94a3b8;      /* Gris para textos secundarios */
    --font-main: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* 2. Reset: Limpiamos los márgenes por defecto */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: var(--bg-dark);
    color: var(--text-main);
    font-family: var(--font-main);
    line-height: 1.6;
    overflow-x: hidden;
}

/* 3. Navegación */
nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 10%;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(10px); /* Efecto de vidrio esmerilado */
    position: sticky;
    top: 0;
    z-index: 100;
}

.logo {
    font-size: 1.5rem;
    font-weight: bold;
    color: var(--accent);
    letter-spacing: 2px;
}

nav ul {
    display: flex;
    list-style: none;
}

nav ul li {
    margin-left: 2rem;
}

nav a {
    text-decoration: none;
    color: var(--text-main);
    font-weight: 500;
    transition: 0.3s;
}

nav a:hover {
    color: var(--accent);
}

/* 4. Hero Section: El impacto inicial */
.hero {
    height: 80vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 10%;
}

.hero h1 {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.accent {
    color: var(--accent);
    text-shadow: 0 0 15px rgba(80, 200, 120, 0.3);
}

.tagline {
    font-size: 1.5rem;
    color: var(--text-dim);
    max-width: 600px;
    margin-bottom: 2rem;
}

/* 5. Botones */
.btn-primary, .btn-secondary {
    padding: 0.8rem 2rem;
    border-radius: 5px;
    text-decoration: none;
    font-weight: bold;
    margin: 0 0.5rem;
    transition: 0.3s;
    display: inline-block;
}

.btn-primary {
    background-color: var(--accent);
    color: var(--bg-dark);
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(80, 200, 120, 0.4);
}

.btn-secondary {
    border: 2px solid var(--accent);
    color: var(--accent);
}

.btn-secondary:hover {
    background-color: var(--accent);
    color: var(--bg-dark);
}

/* 6. Sección de Proyectos */
#proyectos {
    padding: 5rem 10%;
}

#proyectos h2 {
    font-size: 2.5rem;
    margin-bottom: 3rem;
    text-align: center;
}

.grid-proyectos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.proyecto-card {
    background-color: var(--bg-card);
    border: 1px solid rgba(80, 200, 120, 0.1);
    border-radius: 15px;
    overflow: hidden;
    transition: 0.4s;
}

.proyecto-card:hover {
    transform: translateY(-10px);
    border-color: var(--accent);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.proyecto-content {
    padding: 2rem;
}

.proyecto-categoria {
    color: var(--accent);
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: bold;
}

.proyecto-card h3 {
    margin: 1rem 0;
    font-size: 1.5rem;
}

.proyecto-card p {
    color: var(--text-dim);
    font-size: 0.95rem;
    margin-bottom: 1.5rem;
}

.tecnologias {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

.tecnologias span {
    background: rgba(80, 200, 120, 0.1);
    color: var(--accent);
    padding: 0.2rem 0.8rem;
    border-radius: 20px;
    font-size: 0.75rem;
    border: 1px solid rgba(80, 200, 120, 0.3);
}

.btn-link {
    color: var(--accent);
    text-decoration: none;
    font-weight: bold;
    font-size: 0.9rem;
}

/* 7. Ajustes para Tablets (768px o menos) */
@media (max-width: 768px) {
    .hero h1 {
        font-size: 2.8rem; /* Reducimos el tamaño */
        line-height: 1.1;  /* Juntamos un poco las líneas */
    }
    
    .tagline {
        font-size: 1.2rem;
    }
}

/* 8. Ajustes para Celulares (480px o menos) */
@media (max-width: 480px) {
    .hero h1 {
        font-size: 2.2rem; /* Más pequeño para que quepa Alfred Vázquez */
        letter-spacing: -1px;
    }

    .cta-container {
        display: flex;
        flex-direction: column; /* Botones uno sobre otro */
        gap: 1rem;              /* Espacio entre botones pegados */
        width: 100%;
        max-width: 250px;
    }

    .btn-primary, .btn-secondary {
        margin: 0; /* Quitamos márgenes laterales para que centren bien */
        text-align: center;
    }

    nav {
        padding: 1rem 5%;
    }

    .logo {
        font-size: 1.2rem;
    }
}

/* 9. Sección Sobre Mí */
.about-section {
    padding: 8rem 10%;
    background-color: var(--bg-dark);
}

.about-container {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 4rem;
    align-items: center;
}

.accent-text {
    color: var(--accent);
    text-transform: uppercase;
    font-weight: bold;
    letter-spacing: 2px;
    font-size: 0.9rem;
}

.about-text h2 {
    font-size: 2.5rem;
    margin: 1rem 0 2rem 0;
}

.about-text p {
    color: var(--text-dim);
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
    line-height: 1.8;
}

.about-stats {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
}

.stat-card {
    background: var(--bg-card);
    padding: 2rem;
    border-radius: 10px;
    border-left: 4px solid var(--accent);
    text-align: center;
    transition: 0.3s;
}

.stat-card:hover {
    transform: translateX(10px);
}

.stat-card h3 {
    font-size: 2.5rem;
    color: var(--accent);
}

.stat-card p {
    color: var(--text-main);
    font-weight: 500;
}

/* Ajuste Responsive para Sobre Mí */
@media (max-width: 900px) {
    .about-container {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .stat-card:hover {
        transform: translateY(-10px);
    }
}

/* 10. Sección Contacto */
.contact-section {
    padding: 5rem 10%;
    background-color: var(--bg-card); /* Un poco más claro para resaltar */
}

.contact-header {
    text-align: center;
    margin-bottom: 4rem;
}

.contact-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 4rem;
}

.info-item {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 2rem;
    background: var(--bg-dark);
    padding: 1.5rem;
    border-radius: 10px;
}

.info-item .icon {
    font-size: 1.5rem;
}

.info-item h4 {
    color: var(--accent);
}

.contact-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.contact-form input, .contact-form textarea {
    background: var(--bg-dark);
    border: 1px solid rgba(80, 200, 120, 0.2);
    padding: 1rem;
    color: var(--text-main);
    border-radius: 5px;
    font-family: inherit;
}

.contact-form input:focus, .contact-form textarea:focus {
    outline: none;
    border-color: var(--accent);
}

/* Ajuste móvil para contacto */
@media (max-width: 768px) {
    .contact-grid {
        grid-template-columns: 1fr;
    }
}

/* Ajuste para que 'Sobre mí' no se rompa */
@media (max-width: 600px) {
    .about-text h2 {
        font-size: 1.8rem; /* Letra un poco más pequeña en móvil */
    }
    
    nav ul {
        display: none; /* Por ahora ocultamos el menú en móvil para que no estorbe */
    }
    /* Más adelante podemos hacer un menú de hamburguesa, pero para el MVP, 
       es mejor que el logo sea el que mande al inicio */
}

.terminal-btn {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: var(--bg-dark);
    color: var(--accent);
    border: 2px solid var(--accent);
    width: 60px;
    height: 60px;
    border-radius: 12px; /* Un poco más cuadrado, tipo tecla de teclado */
    font-family: 'Courier New', monospace;
    font-weight: bold;
    font-size: 1.8rem;
    cursor: pointer;
    z-index: 1000;
    transition: 0.3s;
    box-shadow: 0 0 15px rgba(80, 200, 120, 0.2);
    display: flex;
    justify-content: center;
    align-items: center;
}

.terminal-btn:hover {
    background: var(--accent);
    color: var(--bg-dark);
    box-shadow: 0 0 25px rgba(80, 200, 120, 0.6);
    transform: scale(1.1);
}

/* Efecto de pulso sutil */
.terminal-btn::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 12px;
    border: 2px solid var(--accent);
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    100% { transform: scale(1.5); opacity: 0; }
}

#terminal-overlay {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 2000;
}

.hidden { display: none !important; }

.terminal-window {
    width: 80%;
    max-width: 600px;
    background: #1a1a1a;
    border: 1px solid var(--accent);
    box-shadow: 0 0 20px rgba(80, 200, 120, 0.4);
    font-family: 'Courier New', Courier, monospace;
}

.terminal-header {
    background: var(--accent);
    color: var(--bg-dark);
    padding: 5px 10px;
    display: flex;
    justify-content: space-between;
}

#terminal-body {
    padding: 20px;
    color: var(--accent);
}

.terminal-input-line {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}

#terminal-input {
    background: transparent;
    border: none;
    color: var(--accent);
    font-family: 'Courier New', monospace;
    font-size: 1rem;
    outline: none;
    width: 100%;
}

.prompt { color: var(--accent); font-weight: bold; }

.cursor { animation: blink 1s infinite; }
@keyframes blink { 50% { opacity: 0; } }