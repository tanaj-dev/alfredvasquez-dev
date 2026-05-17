/* ============================================================
   1. LANGUAGE SWITCHER
   ============================================================ */
const langSwitch = document.getElementById('lang-switch');
const langFlag   = document.getElementById('lang-flag');
const langLabel  = document.getElementById('lang-label');

let currentLang = localStorage.getItem('lang') || 'es';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  // Swap all data-es / data-en text nodes
  document.querySelectorAll('[data-es][data-en]').forEach(el => {
    el.textContent = lang === 'es' ? el.dataset.es : el.dataset.en;
  });

  // Swap placeholders
  document.querySelectorAll('[data-placeholder-es][data-placeholder-en]').forEach(el => {
    el.placeholder = lang === 'es' ? el.dataset.placeholderEs : el.dataset.placeholderEn;
  });

  // Update button to show the OTHER language (what you'll switch TO)
  const flagEN = document.getElementById('flag-en');
  const flagES = document.getElementById('flag-es');
  if (lang === 'es') {
    if (flagEN) flagEN.style.display = 'block';
    if (flagES) flagES.style.display = 'none';
    langLabel.textContent = 'EN';
  } else {
    if (flagEN) flagEN.style.display = 'none';
    if (flagES) flagES.style.display = 'block';
    langLabel.textContent = 'ES';
  }

  // Update terminal boot message
  const bootMsg = document.querySelector('#terminal-body p');
  if (bootMsg) {
    bootMsg.textContent = lang === 'es'
      ? '> Sistema iniciado. Escribe \'ayuda\' para ver comandos disponibles.'
      : '> System started. Type \'help\' to see available commands.';
  }

  // Update html lang attribute
  document.documentElement.lang = lang;
}

if (langSwitch) {
  langSwitch.addEventListener('click', () => {
    applyLanguage(currentLang === 'es' ? 'en' : 'es');
  });
}

// Apply saved language on load
applyLanguage(currentLang);


/* ============================================================
   2. CONTACT FORM
   ============================================================ */
const form   = document.getElementById('my-form');
const status = document.getElementById('status');

if (form && status) {
  async function handleSubmit(event) {
    event.preventDefault();
    const data   = new FormData(event.target);
    const button = event.target.querySelector('button');
    const originalButtonText = button.innerHTML;
    button.innerHTML = currentLang === 'es' ? 'Enviando...' : 'Sending...';
    button.disabled  = true;

    fetch(event.target.action, {
      method: form.method,
      body: data,
      headers: { Accept: 'application/json' },
    })
      .then(response => {
        button.disabled = false;
        button.innerHTML = originalButtonText;
        if (response.ok) {
          status.innerHTML  = currentLang === 'es' ? '¡Gracias! Tu mensaje ha sido enviado.' : 'Thanks! Your message has been sent.';
          status.style.color = '#50C878';
          form.reset();
        } else {
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              status.innerHTML = data['errors'].map(e => e['message']).join(', ');
            } else {
              status.innerHTML = currentLang === 'es' ? 'Ups! Hubo un problema al enviar.' : 'Oops! There was a problem sending.';
            }
            status.style.color = '#ff4444';
          });
        }
      })
      .catch(() => {
        button.disabled  = false;
        button.innerHTML = originalButtonText;
        status.innerHTML = currentLang === 'es' ? 'Ups! Hubo un problema de conexión.' : 'Oops! Connection problem.';
        status.style.color = '#ff4444';
      });
  }
  form.addEventListener('submit', handleSubmit);
}


/* ============================================================
   3. TERMINAL — CONTROL
   ============================================================ */
const terminalBtn  = document.getElementById('terminal-toggle');
const overlay      = document.getElementById('terminal-overlay');
const closeBtn     = document.getElementById('close-terminal');
const input        = document.getElementById('terminal-input');
const terminalBody = document.getElementById('terminal-body');

if (terminalBtn && overlay && closeBtn) {
  terminalBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    if (input) input.focus();
  });
  closeBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
  });
}


/* ============================================================
   4. TERMINAL — COMMANDS (bilingual)
   ============================================================ */
if (input && terminalBody) {
  input.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;

    const command = input.value.toLowerCase().trim();
    const lang    = currentLang;

    const line = document.createElement('p');
    line.innerHTML = `<span class="prompt">tanaj@dev:~$</span> ${command}`;
    terminalBody.insertBefore(line, input.parentElement);

    const response = document.createElement('p');
    response.style.color = '#ffffff';

    const cmds = {
      es: {
        help:     'ayuda',
        projects: 'proyectos',
        sl:       'signlearn',
        sv:       'survival',
        stack:    'stack',
        quit:     ['salir', 'exit'],
        clear:    'clear',
        cv:       'cv',
      },
      en: {
        help:     'help',
        projects: 'projects',
        sl:       'signlearn',
        sv:       'survival',
        stack:    'stack',
        quit:     ['quit', 'exit'],
        clear:    'clear',
        cv:       'cv',
      },
    };

    const c = cmds[lang];

    if (command === c.help) {
      response.innerHTML = lang === 'es'
        ? `> Comandos: '${c.projects}', '${c.stack}', 'clear', 'cv', '${c.quit[0]}'`
        : `> Commands: '${c.projects}', '${c.stack}', 'clear', 'cv', '${c.quit[0]}'`;

    } else if (command === c.projects) {
      response.innerHTML = lang === 'es'
        ? `📂 Proyectos destacados:<br>1. <strong>signlearn</strong> (Plataforma LSC Inclusiva)<br>2. <strong>survival</strong> (Gestor Crítico)<br><br>👉 Escribe el nombre para ver el desglose técnico.`
        : `📂 Featured projects:<br>1. <strong>signlearn</strong> (Inclusive LSC Platform)<br>2. <strong>survival</strong> (Critical Manager)<br><br>👉 Type the project name for the technical breakdown.`;

    } else if (command === c.sl) {
      response.innerHTML = lang === 'es'
        ? `<strong>[SignLearn — Spec-Driven Development]</strong><br>
           • <strong>Metodología:</strong> SDD — specs técnicas por fases antes de cualquier implementación.<br>
           • <strong>Stack:</strong> Node.js · MongoDB · JavaScript.<br>
           • <strong>Arquitectura:</strong> Patrones Repository, Use Case y Mapper + DDD.<br>
           • <strong>Proceso:</strong> Múltiples agentes de IA especializados bajo supervisión técnica activa.<br>
           • <strong>Impacto:</strong> Plataforma inclusiva para Lengua de Señas Colombiana.`
        : `<strong>[SignLearn — Spec-Driven Development]</strong><br>
           • <strong>Methodology:</strong> SDD — technical specs per phase before any implementation.<br>
           • <strong>Stack:</strong> Node.js · MongoDB · JavaScript.<br>
           • <strong>Architecture:</strong> Repository, Use Case, Mapper patterns + DDD.<br>
           • <strong>Process:</strong> Multiple specialized AI agents under active technical oversight.<br>
           • <strong>Impact:</strong> Inclusive platform for Colombian Sign Language learning.`;

    } else if (command === c.sv) {
      response.innerHTML = lang === 'es'
        ? `<strong>[Survival Vault — Lógica y Persistencia]</strong><br>
           • <strong>Estructura:</strong> Gestión de datos con Arrays de Objetos.<br>
           • <strong>Tecnología:</strong> JavaScript Vanilla (ES6+).<br>
           • <strong>Lógica:</strong> Persistencia en LocalStorage, operatividad Offline-First.<br>
           • <strong>Reto:</strong> Filtrado, validación de fechas y DOM sin frameworks.`
        : `<strong>[Survival Vault — Logic & Persistence]</strong><br>
           • <strong>Structure:</strong> Data management with Object Arrays.<br>
           • <strong>Tech:</strong> Vanilla JavaScript (ES6+).<br>
           • <strong>Logic:</strong> LocalStorage persistence, Offline-First.<br>
           • <strong>Challenge:</strong> Filtering, date validation, and DOM handling without frameworks.`;

    } else if (command === c.stack) {
      response.innerHTML = lang === 'es'
        ? `<strong>Ecosistema Técnico:</strong><br>Especialista en <strong>JavaScript Moderno & Node.js</strong>. Arquitecturas full-stack con MongoDB, patrones de diseño (Repository, Use Case, Mapper) y metodología <strong>Spec-Driven Development</strong>. Despliegue en Netlify / MongoDB Atlas.`
        : `<strong>Technical Ecosystem:</strong><br>Specialist in <strong>Modern JavaScript & Node.js</strong>. Full-stack architectures with MongoDB, design patterns (Repository, Use Case, Mapper), and <strong>Spec-Driven Development</strong> methodology. Deployment on Netlify / MongoDB Atlas.`;

    } else if (c.quit.includes(command)) {
      response.innerHTML = lang === 'es'
        ? '> Cerrando sesión... ¡Nos vemos en LinkedIn!'
        : '> Closing session... See you on LinkedIn!';
      setTimeout(() => overlay.classList.add('hidden'), 1000);

    } else if (command === 'clear') {
      terminalBody.querySelectorAll('p').forEach(p => p.remove());
      response.innerHTML = lang === 'es' ? '> Consola limpia. Escribe \'ayuda\'.' : '> Console cleared. Type \'help\'.';

    } else if (command === 'cv') {
      response.innerHTML = lang === 'es'
        ? '> [SISTEMA] Accediendo al CV de Alfred Vázquez... (En desarrollo)'
        : '> [SYSTEM] Accessing Alfred Vázquez CV... (In development)';

    } else {
      response.innerHTML = lang === 'es'
        ? `> Comando '${command}' no reconocido. Prueba con 'ayuda'.`
        : `> Command '${command}' not recognized. Try 'help'.`;
    }

    terminalBody.insertBefore(response, input.parentElement);
    input.value = '';
    terminalBody.scrollTop = terminalBody.scrollHeight;
  });
}