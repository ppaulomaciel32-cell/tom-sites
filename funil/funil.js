// Os três funis terminam no WhatsApp. Nada é guardado no site: a resposta vira a mensagem já escrita da conversa.
// Número, desconto e preços saem de ../loja.json, o mesmo arquivo da landing.

const MODELOS = {
  'advogado-premium': ['Advogado Premium', 'Escritório de advocacia'],
  'financas-tradicional': ['Finanças Tradicional', 'Educação financeira'],
  'horizonte-azul': ['Horizonte Azul', 'Mentoria de posicionamento'],
  'raizes-3d': ['Raízes 3D', 'Médico e clínica'],
  'saude-astheric': ['Saúde Astheric', 'Saúde integral'],
  'spa-relax': ['SPA Relax', 'Spa e bem-estar'],
  'estetica-nature': ['Estética Nature', 'Estética e cosmética'],
  'beauty-interactive': ['Beauty Interactive', 'Beleza e cosméticos'],
  'nutri-green': ['Nutri Green', 'Nutricionista'],
  'vinho-floral': ['Vinho Floral', 'E-book de saúde'],
  'running-black': ['Running Black', 'Assessoria esportiva'],
  'arquiteto-minimalista': ['Arquiteto Minimalista', 'Escritório de arquitetura'],
  'portfolio-white': ['Portfólio White', 'Portfólio criativo'],
  'agencia-texturizada': ['Agência Texturizada', 'Produtora e agência'],
  'style-criativo': ['Style Criativo', 'Curso de vídeo com IA'],
  'lancamento-verde': ['Lançamento Verde', 'Curso e lançamento'],
  'glitch-magenta': ['Glitch Magenta', 'Curso de stories e vendas'],
  'neon-empresarial': ['Neon Empresarial', 'Consultoria para empresas'],
  'black-tech': ['Black Tech', 'Automação para empresas'],
  'interative-blue': ['Interative Blue', 'Consultoria de crescimento'],
  'institucional-clean': ['Institucional Clean', 'Empresa e serviço'],
  'branding-classico': ['Branding Clássico', 'Mentoria e marca'],
};

export const NICHOS = {
  advocacia: { nome: 'Advocacia', frase: 'advocacia', modelos: ['advogado-premium', 'financas-tradicional', 'horizonte-azul'] },
  saude: { nome: 'Saúde e clínica', frase: 'saúde e clínica', modelos: ['raizes-3d', 'saude-astheric', 'spa-relax'] },
  estetica: { nome: 'Estética e beleza', frase: 'estética e beleza', modelos: ['estetica-nature', 'beauty-interactive', 'spa-relax'] },
  nutricao: { nome: 'Nutrição', frase: 'nutrição', modelos: ['nutri-green', 'vinho-floral', 'saude-astheric'] },
  esporte: { nome: 'Esporte e personal', frase: 'esporte e treino', modelos: ['running-black', 'nutri-green', 'saude-astheric'] },
  arquitetura: { nome: 'Arquitetura e design', frase: 'arquitetura e design', modelos: ['arquiteto-minimalista', 'portfolio-white', 'agencia-texturizada'] },
  cursos: { nome: 'Cursos e infoprodutos', frase: 'cursos e infoprodutos', modelos: ['style-criativo', 'lancamento-verde', 'glitch-magenta'] },
  empresas: { nome: 'Consultoria e empresas', frase: 'consultoria para empresas', modelos: ['neon-empresarial', 'black-tech', 'interative-blue'] },
  outro: { nome: 'Outro negócio', frase: 'outro tipo de negócio', modelos: ['institucional-clean', 'branding-classico', 'horizonte-azul'] },
};

export const imagem = id => `../projetos/${id}/card.webp`;
export const modelo = id => ({ id, nome: MODELOS[id][0], tipo: MODELOS[id][1] });
export const reais = v => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(Number(v)) ? 0 : 2, maximumFractionDigits: 2 });

export async function loja() {
  try {
    const r = await fetch('../loja.json', { cache: 'no-store' });
    if (r.ok) return await r.json();
  } catch { /* sem o arquivo: botões desligados */ }
  return {};
}

// Liga um link de WhatsApp com a mensagem escrita. Sem número em loja.json, desliga e mostra o aviso da página.
export function zap(c) {
  let numero = String(c.whatsapp || '').replace(/\D/g, '');
  if (numero.length === 10 || numero.length === 11) numero = `55${numero}`; // só DDD e número: falta o código do Brasil
  const aviso = document.querySelector('.sem-zap');
  if (aviso) aviso.hidden = !!numero;
  return (el, texto) => {
    if (numero) {
      el.href = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
      el.target = '_blank';
      el.rel = 'noopener';
      el.removeAttribute('aria-disabled');
    } else {
      el.removeAttribute('href');
      el.setAttribute('aria-disabled', 'true');
    }
  };
}

document.querySelectorAll('[data-ano]').forEach(el => { el.textContent = new Date().getFullYear(); });
