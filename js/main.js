// Año actual
document.getElementById('year').textContent = new Date().getFullYear();

// Progreso de lectura superior
const readProgress = document.getElementById('readProgress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  readProgress.style.width = pct + '%';
}, { passive: true });

// Menú móvil
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Aparición suave al hacer scroll (IntersectionObserver)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// Simulación bajo demanda de flujos de arquitectura
function runFlowSimulation(containerId, statusId, btnId, activeClass, messages) {
  const container = document.getElementById(containerId);
  const statusEl = document.getElementById(statusId);
  const btn = document.getElementById(btnId);
  const nodes = container.querySelectorAll('.flow-node');

  btn.addEventListener('click', () => {
    if (btn.disabled) return;
    btn.disabled = true;
    btn.classList.add('opacity-50');

    nodes.forEach(n => n.classList.remove(activeClass));

    nodes.forEach((node, idx) => {
      setTimeout(() => {
        nodes.forEach(n => n.classList.remove(activeClass));
        node.classList.add(activeClass);
        statusEl.textContent = messages[idx];
      }, idx * 750);
    });

    setTimeout(() => {
      nodes.forEach(n => n.classList.remove(activeClass));
      statusEl.textContent = messages[messages.length - 1];
      btn.disabled = false;
      btn.classList.remove('opacity-50');
    }, nodes.length * 750 + 500);
  });
}

runFlowSimulation(
  'flowANodes',
  'flowAStatus',
  'simFlowABtn',
  'active-emerald',
  [
    'Paso 1/3: Pulsación BLE detectada → enviando alerta desde Flutter...',
    'Paso 2/3: Backend PHP 8.5 / WebSockets procesando evento (< 30s)...',
    'Paso 3/3: Patrulla despachada y automatización IoT activada.',
    'Estado: Simulación completada correctamente.'
  ]
);

runFlowSimulation(
  'flowBNodes',
  'flowBStatus',
  'simFlowBBtn',
  'active-cyan',
  [
    'Paso 1/3: Consultando cambios de empleados y fotos en API Laravel...',
    'Paso 2/3: Encolando registros localmente en Node.js + SQLite...',
    'Paso 3/3: Rostro, huella y QR sincronizados en Hikvision vía ISAPI.',
    'Estado: Simulación completada correctamente.'
  ]
);

// Copiar correo al portapapeles (compatible con iframes)
const copyBtn = document.getElementById('copyEmailBtn');
const copyToast = document.getElementById('copyToast');
copyBtn.addEventListener('click', () => {
  const email = 'juancarlosolverabear@gmail.com';
  const ta = document.createElement('textarea');
  ta.value = email;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    copyToast.classList.remove('hidden');
    setTimeout(() => copyToast.classList.add('hidden'), 2400);
  } catch (e) {
    console.error(e);
  }
  document.body.removeChild(ta);
});
