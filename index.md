

<!-- codigo original -->

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>taN@j3 | Arquitecto de Software</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <nav>
        <div class="logo">taN@j3</div>
        <ul>
            <li><a href="#proyectos">Proyectos</a></li>
            <li><a href="#sobre-mi">Sobre mí</a></li>
            <li><a href="#contacto">Contacto</a></li>
        </ul>
    </nav>

    <main>
        <section id="inicio" class="hero">
            <h1>Hola, soy <span class="accent">taN@j3</span></h1>
            <p class="tagline">Estudiante de Software | Enfoque en la Raíz Lógica</p>
            <div class="cta-container">
                <a href="#proyectos" class="btn-primary">Ver Proyectos</a>
                <a href="[https://linkedin.com/in/tu-perfil](https://linkedin.com/in/tu-perfil)" target="_blank" class="btn-secondary">LinkedIn</a>
            </div>
        </section>

        <section id="proyectos">
            <h2>Proyectos Destacados</h2>
            <div class="grid-proyectos">
                <article class="proyecto-card">
                    <div class="proyecto-content">
                        <span class="proyecto-categoria">Impacto Social | Headless CMS</span>
                        <h3>SignLearn</h3>
                        <p>Plataforma educativa inclusiva para personas sordas y oyentes. Construida con una arquitectura moderna para máximo rendimiento.</p>
                        <div class="tecnologias">
                            <span>Astro</span>
                            <span>WordPress</span>
                            <span>JavaScript</span>
                        </div>
                        <a href="#" class="btn-link">Ver detalles →</a>
                    </div>
                </article>

                <article class="proyecto-card">
                    <div class="proyecto-content">
                        <span class="proyecto-categoria">Lógica de Inventario</span>
                        <h3>Survival Vault</h3>
                        <p>Sistema de gestión crítica con control de vencimientos y persistencia de datos local (LocalStorage).</p>
                        <div class="tecnologias">
                            <span>HTML5</span>
                            <span>CSS3</span>
                            <span>JS Vanilla</span>
                        </div>
                        <a href="[https://github.com/tanaj-dev/survival-vault](https://github.com/tanaj-dev/survival-vault)" target="_blank" class="btn-link">Código en GitHub →</a>
                    </div>
                </article>
            </div>
        </section>

        <section id="sobre-mi" class="about-section">
            <div class="about-container">
                <div class="about-text">
                    <span class="accent-text">Mi Trayectoria</span>
                    <h2>De la precisión de la orfebrería a la arquitectura del software</h2>
                    <p>
                        Durante años, perfeccioné el arte de la orfebrería, donde aprendí que la excelencia reside en el detalle y la paciencia. Hoy, traslado esa misma disciplina al desarrollo de software.
                    </p>
                    <p>
                        Mi camino no ha sido lineal. He superado retos personales y físicos que me enseñaron la habilidad más importante en programación: **la persistencia absoluta**. No solo escribo código; diseño soluciones lógicas bajo la premisa de que no existen imposibles, solo problemas que aún no han sido desglosados correctamente.
                    </p>
                    <p>
                        Como estudiante de último año en el SENA, me enfoco en crear tecnología con impacto social, como **SignLearn**, uniendo mi capacidad de análisis con mi deseo de construir herramientas inclusivas y prósperas.
                    </p>
                </div>
                <div class="about-stats">
                    <div class="stat-card">
                        <h3>+15</h3>
                        <p>Años de Disciplina Laboral</p>
                    </div>
                    <div class="stat-card">
                        <h3>2026</h3>
                        <p>Finalización de Tecnología</p>
                    </div>
                    <div class="stat-card">
                        <h3>100%</h3>
                        <p>Enfoque en Soluciones</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="contacto" class="contact-section">
            <div class="contact-header">
                <span class="accent-text">¿Hablamos?</span>
                <h2>Contacto</h2>
                <p>Actualmente busco oportunidades para mi etapa práctica (pasantías). Si buscas a alguien con disciplina y enfoque en soluciones, escríbeme.</p>
            </div>

            <div class="contact-grid">
                <div class="contact-info">
                    <div class="info-item">
                        <span class="icon">📍</span>
                        <div>
                            <h4>Ubicación</h4>
                            <p>Soacha / Bogotá, Colombia</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <span class="icon">✉️</span>
                        <div>
                            <h4>Email</h4>
                            <p>tu-correo@ejemplo.com</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <span class="icon">🔗</span>
                        <div>
                            <h4>Redes</h4>
                            <p><a href="[https://linkedin.com/feed/](https://linkedin.com/feed/)" class="btn-link">LinkedIn</a></p>
                        </div>
                    </div>
                </div>

                <form id="my-form" action="[https://formspree.io/f/maqqdkjl](https://formspree.io/f/maqqdkjl)" method="POST" class="contact-form">
                    <input type="text" name="nombre" placeholder="Tu Nombre" required>
                    <input type="email" name="email" placeholder="Tu Correo" required>
                    <textarea name="mensaje" placeholder="¿En qué puedo ayudarte?" rows="5" required></textarea>
                    <button id="submit-btn" type="submit" class="btn-primary">Enviar Mensaje</button>
                    <p id="status"></p>
                </form>
            </div>
        </section>
    </main>

    <!-- <button id="terminal-toggle" class="terminal-btn">_</button> -->
    <button id="terminal-toggle" class="terminal-btn">> EJECUTAR CONSOLA_</button>

    <div id="terminal-overlay" class="hidden">
        <div class="terminal-window">
            <div class="terminal-header">
                <span>tanaj@dev: ~</span>
                <button id="close-terminal">X</button>
            </div>
            <div id="terminal-body">
                <p>> Sistema iniciado. Escribe 'ayuda' para ver comandos disponibles.</p>
                <div class="terminal-input-line">
                    <span class="prompt">tanaj@dev:~$</span>
                    <input type="text" id="terminal-input" autofocus autocomplete="off">
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>