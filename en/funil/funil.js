// Os três funis terminam no WhatsApp. Nada é guardado no site: a resposta vira a mensagem já escrita da conversa.
// Número, desconto e preços saem de ../loja.json, o mesmo arquivo da landing.

const MODELOS = {
  "toga": ["Toga","Classic law firm"],
  "temis": ["Têmis","Independent lawyer"],
  "clausula": ["Cláusula","Contracts for businesses"],
  "molar": ["Molar","Dental clinic"],
  "iris": ["Íris","Eye doctor"],
  "capsula": ["Cápsula","Affordable medical clinic"],
  "ambar": ["Âmbar","Cosmetics and skincare"],
  "rouge": ["Rouge","Makeup studio"],
  "petala": ["Pétala","Aesthetics clinic"],
  "citrico": ["Cítrico","Nutritionist"],
  "caroco": ["Caroço","Meal prep and healthy food"],
  "pomar": ["Pomar","Children's nutrition"],
  "tigela": ["Tigela","Açaí bowl shop"],
  "copao": ["Copão","Açaí and ice cream cups"],
  "palmeira": ["Palmeira","Pure açaí and wholesale"],
  "carga": ["Carga","Personal trainer"],
  "ferro": ["Ferro","Neighborhood gym"],
  "quadra": ["Quadra","Beach tennis and tennis"],
  "cobogo": ["Cobogó","Brazilian architecture"],
  "varanda": ["Varanda","Builder and custom homes"],
  "espiral": ["Espiral","Architecture portfolio"],
  "aperta-o-play": ["Aperta o Play","Online video course"],
  "estante": ["Estante","School and tutoring"],
  "no-ar": ["No Ar","Podcast and public speaking"],
  "modulo": ["Módulo","Consulting and technology"],
  "saldo": ["Saldo","Accounting and finance"],
  "porto": ["Porto","Logistics and transport"],
  "navalha": ["Navalha","Barbershop"],
  "osso-duro": ["Osso Duro","Pet shop"],
  "granulado": ["Granulado","Bakery and sweets"],
};

export const NICHOS = {
  advocacia: {"nome":"Law","frase":"law","modelos":["toga","temis","clausula"]},
  saude: {"nome":"Health and clinics","frase":"health clinic","modelos":["molar","iris","capsula"]},
  estetica: {"nome":"Beauty and aesthetics","frase":"beauty and aesthetics","modelos":["ambar","rouge","petala"]},
  nutricao: {"nome":"Nutrition","frase":"nutrition","modelos":["citrico","caroco","pomar"]},
  acai: {"nome":"Açaí, desserts and sweets","frase":"açaí and dessert shop","modelos":["tigela","copao","palmeira","granulado","citrico","caroco"]},
  esporte: {"nome":"Sports and training","frase":"sports and training","modelos":["carga","ferro","quadra"]},
  arquitetura: {"nome":"Architecture and design","frase":"architecture and design","modelos":["cobogo","varanda","espiral"]},
  cursos: {"nome":"Courses and digital products","frase":"courses and digital products","modelos":["aperta-o-play","estante","no-ar"]},
  empresas: {"nome":"Consulting and companies","frase":"consulting and business services","modelos":["modulo","saldo","porto"]},
  outro: {"nome":"Another business","frase":"another type of business","modelos":["navalha","osso-duro","granulado"]},
};

// modelos com a gravação da tela do celular (rolo-cel.mp4)
const CELULAR = new Set(['toga', 'temis', 'clausula', 'molar', 'iris', 'capsula', 'ambar', 'rouge', 'petala', 'citrico', 'caroco', 'pomar', 'tigela', 'copao', 'palmeira', 'carga', 'ferro', 'quadra', 'cobogo', 'varanda', 'espiral', 'aperta-o-play', 'estante', 'no-ar', 'modulo', 'saldo', 'porto', 'navalha', 'osso-duro', 'granulado']);
export const imagem = id => `../../projetos/${id}/en/card.webp`;
export const modelo = id => ({ id, nome: MODELOS[id][0], tipo: MODELOS[id][1], celular: CELULAR.has(id) });
export const reais = v => Number(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(Number(v)) ? 0 : 2, maximumFractionDigits: 2 });

export async function loja() {
  try {
    const r = await fetch('../../loja.json', { cache: 'no-store' });
    if (r.ok) { const c = await r.json(); return { ...c, ...c.idiomas?.en }; }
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
