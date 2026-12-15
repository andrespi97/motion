// Marco común de cada demo: barra superior, cabecera del proyecto, pie con "siguiente".
// La página declara <body class="pf" data-project="slug"> y deja <div id="pf-hero"></div> y <div id="pf-foot"></div>.
// El botón [data-pf-reset] llama a window.demoReset() (cada demo lo define).
(function () {
  const projects = window.PORTFOLIO_PROJECTS;
  const slug = document.body.dataset.project;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) throw new Error(`Proyecto desconocido en data-project: "${slug}"`);
  const project = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  document.documentElement.style.setProperty('--pf-project-accent', project.accent);

  const top = document.createElement('header');
  top.className = 'pf-top';
  top.innerHTML = `<div class="pf-wrap">
      <a class="pf-back" href="../../#work"><span aria-hidden="true">←</span> Proyectos</a>
      <a class="pf-name" href="../../">Andrés Piñeiro</a>
    </div>`;
  document.body.prepend(top);

  const hero = document.getElementById('pf-hero');
  if (hero) {
    hero.outerHTML = `<section class="pf-hero"><div class="pf-wrap">
        <div class="pf-eyebrow"><span class="pf-dot"></span>${esc(project.product)} · ${esc(project.year)}</div>
        <h1 class="pf-title">${esc(project.title)}</h1>
        <p class="pf-pitch">${esc(project.pitch)}</p>
        <p class="pf-ai" role="note"><strong>Aviso · IA</strong> ${esc(project.aiNotice)}</p>
        <ul class="pf-tags">${project.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div></section>`;
  }

  const foot = document.getElementById('pf-foot');
  if (foot) {
    foot.outerHTML = `<footer class="pf-foot"><div class="pf-wrap">
        <small>Recreación con datos ficticios · sin conexión a sistemas reales</small>
        <a class="pf-next" href="../${esc(next.slug)}/index.html"><span>Siguiente proyecto →</span><strong>${esc(next.title)}</strong></a>
      </div></footer>`;
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-pf-reset]')) return;
    if (typeof window.demoReset !== 'function') throw new Error('La demo no define window.demoReset()');
    window.demoReset();
  });
})();
