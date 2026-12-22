// Pixel da Meta com aviso de cookies, para a landing e os funis.
// Só liga quando loja.json tem "pixelMeta" e a pessoa aceita. Sem número de pixel não aparece aviso nenhum.
// Eventos: PageView ao abrir, ViewContent ao abrir a oferta ou ver o resultado do teste, InitiateCheckout no botão de
// um plano, Contact em qualquer link de WhatsApp, Lead nos botões dos funis (data-evento="Lead").
(function () {
  var CHAVE = 'tom-cookies';
  var eu = document.currentScript;
  var base = eu ? eu.src.replace(/rastreio\.js(\?.*)?$/, '') : './';
  var fila = [];
  var ligado = false;
  var fora = false; // sem pixel ou recusado: não guarda nada

  window.tomEvento = function (nome, dados) {
    if (fora) return;
    if (ligado && window.fbq) window.fbq('track', nome, dados || {});
    else fila.push([nome, dados || {}]);
  };

  function guarda(v) { try { localStorage.setItem(CHAVE, v); } catch (e) { /* modo privado: pergunta de novo na próxima visita */ } }
  function lida() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }

  function liga(id) {
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', id);
    window.fbq('track', 'PageView');
    ligado = true;
    fila.splice(0).forEach(function (e) { window.fbq('track', e[0], e[1]); });
  }

  function aviso(id) {
    var caixa = document.createElement('div');
    caixa.setAttribute('role', 'region');
    caixa.setAttribute('aria-label', 'Aviso de cookies');
    caixa.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:560px;margin:0 auto;' +
      'background:#1f130d;color:#f5eee8;border:1px solid #4a3024;border-radius:18px;padding:16px 18px;' +
      'font:400 15px/1.45 Geist,system-ui,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.45)';
    var texto = document.createElement('p');
    texto.style.cssText = 'margin:0 0 12px';
    texto.append('Usamos cookies da Meta para medir os anúncios. Só ligamos se você aceitar. ');
    var link = document.createElement('a');
    link.href = base + 'privacidade/';
    link.textContent = 'Saiba mais';
    link.style.cssText = 'color:#ffb15c';
    texto.append(link);
    var botoes = document.createElement('div');
    botoes.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap';
    function botao(rotulo, valor, cheio) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = rotulo;
      b.style.cssText = 'flex:1 1 120px;min-height:44px;border-radius:99px;cursor:pointer;font:500 15px Geist,system-ui,sans-serif;' +
        (cheio ? 'background:#ff5a1a;color:#1d0b03;border:0' : 'background:transparent;color:#f5eee8;border:1px solid #6b4a3a');
      b.addEventListener('click', function () {
        guarda(valor);
        caixa.remove();
        if (valor === 'sim') liga(id); else { fora = true; fila.length = 0; }
      });
      return b;
    }
    botoes.append(botao('Recusar', 'nao', false), botao('Aceitar', 'sim', true));
    caixa.append(texto, botoes);
    document.body.append(caixa);
  }

  // clique em botão de plano, WhatsApp ou funil vira evento
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest && ev.target.closest('a,button');
    if (!el || el.getAttribute('aria-disabled') === 'true') return; // botão desligado não é conversão
    var href = el.getAttribute('href') || '';
    var nome = el.dataset.evento || (/wa\.me|whatsapp\.com/.test(href) ? 'Contact' : '');
    if (!nome) return;
    var dados = {};
    if (el.dataset.valor) { dados.value = Number(el.dataset.valor); dados.currency = 'BRL'; }
    if (el.dataset.plano) dados.content_name = el.dataset.plano;
    window.tomEvento(nome, dados);
  }, true);

  // a oferta da landing abriu
  function vigiaOferta() {
    var painel = document.querySelector('.contato.painel');
    if (!painel || !window.MutationObserver) return;
    new MutationObserver(function () {
      if (!painel.hidden) window.tomEvento('ViewContent', { content_name: 'Planos' });
    }).observe(painel, { attributes: true, attributeFilter: ['hidden'] });
  }

  function comeca() {
    vigiaOferta();
    fetch(base + 'loja.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (c) {
        var id = String(c.pixelMeta || '').replace(/\D/g, '');
        if (!id) { fora = true; fila.length = 0; return; }
        var escolha = lida();
        if (escolha === 'sim') liga(id);
        else if (escolha === 'nao') { fora = true; fila.length = 0; } else aviso(id);
      })
      .catch(function () { fora = true; fila.length = 0; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', comeca); else comeca();
})();
