// Os três funis terminam no WhatsApp. Nada é guardado no site: a resposta vira a mensagem já escrita da conversa.
// Número, desconto e preços saem de ../loja.json, o mesmo arquivo da landing.

const MODELOS = {
  'toga': ['Toga', 'Escritório de advocacia clássico'],
  'temis': ['Têmis', 'Advogada autônoma'],
  'clausula': ['Cláusula', 'Contratos para empresas'],
  'molar': ['Molar', 'Clínica odontológica'],
  'iris': ['Íris', 'Oftalmologista'],
  'capsula': ['Cápsula', 'Clínica médica popular'],
  'ambar': ['Âmbar', 'Cosmético e skincare'],
  'rouge': ['Rouge', 'Estúdio de maquiagem'],
  'petala': ['Pétala', 'Clínica de estética'],
  'citrico': ['Cítrico', 'Nutricionista'],
  'caroco': ['Caroço', 'Marmitas e comida saudável'],
  'pomar': ['Pomar', 'Nutrição infantil'],
  'tigela': ['Tigela', 'Loja de açaí'],
  'copao': ['Copão', 'Açaí e sorvete no copo'],
  'palmeira': ['Palmeira', 'Açaí puro e atacado'],
  'carga': ['Carga', 'Personal trainer'],
  'ferro': ['Ferro', 'Academia de bairro'],
  'quadra': ['Quadra', 'Beach tennis e tênis'],
  'cobogo': ['Cobogó', 'Arquitetura brasileira'],
  'varanda': ['Varanda', 'Construtora e casas sob medida'],
  'espiral': ['Espiral', 'Portfólio de arquitetura'],
  'aperta-o-play': ['Aperta o Play', 'Curso online em vídeo'],
  'estante': ['Estante', 'Escola e reforço escolar'],
  'no-ar': ['No Ar', 'Podcast e curso de oratória'],
  'modulo': ['Módulo', 'Consultoria e tecnologia'],
  'saldo': ['Saldo', 'Contabilidade e finanças'],
  'porto': ['Porto', 'Logística e transporte'],
  'navalha': ['Navalha', 'Barbearia'],
  'osso-duro': ['Osso Duro', 'Pet shop'],
  'granulado': ['Granulado', 'Confeitaria e doces'],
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
  advocacia: { nome: 'Advocacia', frase: 'advocacia', modelos: ['toga', 'temis', 'clausula', 'advogado-premium', 'financas-tradicional', 'horizonte-azul'] },
  saude: { nome: 'Saúde e clínica', frase: 'saúde e clínica', modelos: ['molar', 'iris', 'capsula', 'raizes-3d', 'saude-astheric', 'spa-relax'] },
  estetica: { nome: 'Estética e beleza', frase: 'estética e beleza', modelos: ['ambar', 'rouge', 'petala', 'estetica-nature', 'beauty-interactive', 'spa-relax'] },
  nutricao: { nome: 'Nutrição', frase: 'nutrição', modelos: ['citrico', 'caroco', 'pomar', 'nutri-green', 'vinho-floral', 'saude-astheric'] },
  acai: { nome: 'Loja de açaí e doces', frase: 'loja de açaí e doces', modelos: ['tigela', 'copao', 'palmeira', 'granulado', 'citrico', 'caroco'] },
  esporte: { nome: 'Esporte e personal', frase: 'esporte e treino', modelos: ['carga', 'ferro', 'quadra', 'running-black', 'nutri-green', 'saude-astheric'] },
  arquitetura: { nome: 'Arquitetura e design', frase: 'arquitetura e design', modelos: ['cobogo', 'varanda', 'espiral', 'arquiteto-minimalista', 'portfolio-white', 'agencia-texturizada'] },
  cursos: { nome: 'Cursos e infoprodutos', frase: 'cursos e infoprodutos', modelos: ['aperta-o-play', 'estante', 'no-ar', 'style-criativo', 'lancamento-verde', 'glitch-magenta'] },
  empresas: { nome: 'Consultoria e empresas', frase: 'consultoria para empresas', modelos: ['modulo', 'saldo', 'porto', 'neon-empresarial', 'black-tech', 'interative-blue'] },
  outro: { nome: 'Outro negócio', frase: 'outro tipo de negócio', modelos: ['navalha', 'osso-duro', 'granulado', 'institucional-clean', 'branding-classico', 'horizonte-azul'] },
};

// modelos com a gravação da tela do celular (rolo-cel.mp4)
const CELULAR = new Set(['toga', 'temis', 'clausula', 'molar', 'iris', 'capsula', 'ambar', 'rouge', 'petala', 'citrico', 'caroco', 'pomar', 'tigela', 'copao', 'palmeira', 'carga', 'ferro', 'quadra', 'cobogo', 'varanda', 'espiral', 'aperta-o-play', 'estante', 'no-ar', 'modulo', 'saldo', 'porto', 'navalha', 'osso-duro', 'granulado']);
export const imagem = id => `../projetos/${id}/card.webp`;
export const modelo = id => ({ id, nome: MODELOS[id][0], tipo: MODELOS[id][1], celular: CELULAR.has(id) });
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
