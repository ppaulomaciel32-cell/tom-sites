// Vitrine dos modelos: cada card mostra o site rolando sozinho; a rolagem da página também empurra a prévia.
// Tocar no card abre o site em tela cheia, e aí quem rola é a pessoa (roda do mouse, dedo ou setas do teclado).
// O vídeo de cada modelo é ../projetos/<id>/rolo.mp4, com quadro-chave curto para poder andar para a frente e para trás.
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData;
const lim = (x, a, b) => Math.min(b, Math.max(a, x));
const rolo = id => `../../projetos/${id}/es/rolo.mp4`;
const visiveis = new Set();

const olho = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) {
    visiveis.add(v);
    if (!v.src) v.src = v.dataset.src;
    if (!parado) v.play().catch(() => {});
  } else { visiveis.delete(v); v.pause(); }
}), { threshold: 0.2 });

// a página rola 100 px, a prévia anda mais ou menos meia tela do site
let antes = scrollY;
addEventListener('scroll', () => {
  const dy = scrollY - antes;
  antes = scrollY;
  if (parado) return;
  for (const v of visiveis) {
    if (!v.duration || v.seeking || !v.seekable.length || v.seekable.end(0) < v.duration - 0.5) continue; // hospedagem sem busca no vídeo: só toca
    v.currentTime = lim(v.currentTime + dy * 0.004, 0, v.duration - 0.05);
  }
}, { passive: true });

export function cartao(m, imagem, aoPedir) {
  const li = document.createElement('li');
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'previa';
  b.setAttribute('aria-label', `Abrir la plantilla ${m.nome} y recorrer el sitio`);
  const v = document.createElement('video');
  Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: imagem });
  v.setAttribute('aria-hidden', 'true');
  v.dataset.src = rolo(m.id);
  const dica = document.createElement('span');
  dica.className = 'previa-dica';
  dica.textContent = 'Abrir y recorrer';
  b.append(v, dica);
  const h = document.createElement('h3');
  h.textContent = m.nome;
  const p = document.createElement('p');
  p.textContent = m.tipo;
  li.append(b, h, p);
  olho.observe(v);
  b.addEventListener('click', () => abre(m, imagem, v.currentTime || 0, aoPedir));
  return li;
}

let janela;
function monta() {
  janela = document.createElement('dialog');
  janela.className = 'visor';
  janela.innerHTML = `
    <div class="visor-topo"><div><strong data-nome></strong><span data-tipo></span></div><button class="visor-fecha" type="button">Cerrar</button></div>
    <div class="visor-rolo" tabindex="0" aria-label="Desliza para ver el sitio completo"><div class="visor-pista"><div class="visor-tela"><video muted playsinline preload="auto"></video><p class="visor-dica">Desliza para ver el sitio</p></div></div></div>
    <div class="visor-pe"><i aria-hidden="true"></i><a class="botao" data-evento="Lead">Quiero esta plantilla</a></div>`;
  document.body.append(janela);
  const area = janela.querySelector('.visor-rolo'), v = janela.querySelector('video'), barra = janela.querySelector('.visor-pe i');
  let alvo = 0, agora = 0, rodando = 0;
  const anda = () => {
    rodando = 0;
    if (!janela.open || !v.duration) return;
    agora += (alvo - agora) * 0.22;
    if (Math.abs(alvo - agora) < 0.002) agora = alvo;
    if (!v.seeking && Math.abs(v.currentTime - agora * v.duration) > 0.02) v.currentTime = Math.min(v.duration - 0.05, agora * v.duration);
    if (agora !== alvo || v.seeking) rodando = requestAnimationFrame(anda);
  };
  const le = () => {
    alvo = lim(area.scrollTop / Math.max(1, area.scrollHeight - area.clientHeight), 0, 1);
    barra.style.transform = `scaleX(${alvo})`;
    janela.classList.toggle('rolou', area.scrollTop > 40);
    if (!rodando) rodando = requestAnimationFrame(anda);
  };
  area.addEventListener('scroll', le, { passive: true });
  v.addEventListener('loadedmetadata', () => { le(); agora = alvo; v.currentTime = Math.min(v.duration - 0.05, alvo * v.duration); });
  v.addEventListener('seeked', () => { if (!rodando) rodando = requestAnimationFrame(anda); });
  janela.querySelector('.visor-fecha').addEventListener('click', () => janela.close());
  janela.addEventListener('click', ev => { if (ev.target === janela) janela.close(); });
  janela.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    v.removeAttribute('src');
    v.load();
    if (!parado) visiveis.forEach(x => x.play().catch(() => {}));
  });
}

function abre(m, imagem, _t, aoPedir) {
  if (!janela) monta();
  const v = janela.querySelector('video'), a = janela.querySelector('.visor-pe a');
  janela.querySelector('[data-nome]').textContent = m.nome;
  janela.querySelector('[data-tipo]').textContent = m.tipo;
  janela.setAttribute('aria-label', `Plantilla ${m.nome}`);
  a.dataset.plano = `Modelo: ${m.nome}`;
  aoPedir(a, m);
  visiveis.forEach(x => x.pause());
  janela.classList.remove('rolou');
  // em tela em pé, o site aparece como fica no celular (nos modelos que têm essa gravação)
  const emPe = m.celular && matchMedia('(max-width: 700px) and (orientation: portrait)').matches;
  janela.classList.toggle('em-pe', emPe);
  if (emPe) v.removeAttribute('poster'); else v.poster = imagem;
  v.src = emPe ? rolo(m.id).replace('rolo.mp4', 'rolo-cel.mp4') : rolo(m.id);
  document.documentElement.style.overflow = 'hidden';
  janela.showModal();
  const area = janela.querySelector('.visor-rolo');
  area.scrollTop = 0;
  area.focus({ preventScroll: true });
  window.tomEvento?.('ViewContent', { content_name: `Modelo: ${m.nome}` });
}
