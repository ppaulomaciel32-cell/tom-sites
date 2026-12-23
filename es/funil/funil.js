// Os três funis terminam no WhatsApp. Nada é guardado no site: a resposta vira a mensagem já escrita da conversa.
// Número, desconto e preços saem de ../loja.json, o mesmo arquivo da landing.

const MODELOS = {
  "toga": ["Toga","Estudio jurídico clásico"],
  "temis": ["Têmis","Abogada independiente"],
  "clausula": ["Cláusula","Contratos para empresas"],
  "molar": ["Molar","Clínica dental"],
  "iris": ["Íris","Oftalmólogo"],
  "capsula": ["Cápsula","Clínica médica accesible"],
  "ambar": ["Âmbar","Cosmética y skincare"],
  "rouge": ["Rouge","Estudio de maquillaje"],
  "petala": ["Pétala","Clínica de estética"],
  "citrico": ["Cítrico","Nutricionista"],
  "caroco": ["Caroço","Viandas y comida saludable"],
  "pomar": ["Pomar","Nutrición infantil"],
  "tigela": ["Tigela","Tienda de açaí"],
  "copao": ["Copão","Açaí y helado en vaso"],
  "palmeira": ["Palmeira","Açaí puro y mayorista"],
  "carga": ["Carga","Entrenador personal"],
  "ferro": ["Ferro","Gimnasio de barrio"],
  "quadra": ["Quadra","Beach tennis y tenis"],
  "cobogo": ["Cobogó","Arquitectura brasileña"],
  "varanda": ["Varanda","Constructora y casas a medida"],
  "espiral": ["Espiral","Portafolio de arquitectura"],
  "aperta-o-play": ["Aperta o Play","Curso online en video"],
  "estante": ["Estante","Escuela y apoyo escolar"],
  "no-ar": ["No Ar","Podcast y curso de oratoria"],
  "modulo": ["Módulo","Consultoría y tecnología"],
  "saldo": ["Saldo","Contabilidad y finanzas"],
  "porto": ["Porto","Logística y transporte"],
  "navalha": ["Navalha","Barbería"],
  "osso-duro": ["Osso Duro","Tienda de mascotas"],
  "granulado": ["Granulado","Pastelería y dulces"],
};

export const NICHOS = {
  advocacia: {"nome":"Abogacía","frase":"abogacía","modelos":["toga","temis","clausula"]},
  saude: {"nome":"Salud y clínicas","frase":"salud y clínica","modelos":["molar","iris","capsula"]},
  estetica: {"nome":"Estética y belleza","frase":"estética y belleza","modelos":["ambar","rouge","petala"]},
  nutricao: {"nome":"Nutrición","frase":"nutrición","modelos":["citrico","caroco","pomar"]},
  acai: {"nome":"Açaí, postres y dulces","frase":"tienda de açaí y dulces","modelos":["tigela","copao","palmeira","granulado","citrico","caroco"]},
  esporte: {"nome":"Deporte y entrenamiento","frase":"deporte y entrenamiento","modelos":["carga","ferro","quadra"]},
  arquitetura: {"nome":"Arquitectura y diseño","frase":"arquitectura y diseño","modelos":["cobogo","varanda","espiral"]},
  cursos: {"nome":"Cursos e infoproductos","frase":"cursos e infoproductos","modelos":["aperta-o-play","estante","no-ar"]},
  empresas: {"nome":"Consultoría y empresas","frase":"consultoría y empresas","modelos":["modulo","saldo","porto"]},
  outro: {"nome":"Otro negocio","frase":"otro tipo de negocio","modelos":["navalha","osso-duro","granulado"]},
};

// modelos com a gravação da tela do celular (rolo-cel.mp4)
const CELULAR = new Set(['toga', 'temis', 'clausula', 'molar', 'iris', 'capsula', 'ambar', 'rouge', 'petala', 'citrico', 'caroco', 'pomar', 'tigela', 'copao', 'palmeira', 'carga', 'ferro', 'quadra', 'cobogo', 'varanda', 'espiral', 'aperta-o-play', 'estante', 'no-ar', 'modulo', 'saldo', 'porto', 'navalha', 'osso-duro', 'granulado']);
export const imagem = id => `../../projetos/${id}/es/card.webp`;
export const modelo = id => ({ id, nome: MODELOS[id][0], tipo: MODELOS[id][1], celular: CELULAR.has(id) });
export const reais = v => Number(v).toLocaleString('es-419', { minimumFractionDigits: Number.isInteger(Number(v)) ? 0 : 2, maximumFractionDigits: 2 });

export async function loja() {
  try {
    const r = await fetch('../../loja.json', { cache: 'no-store' });
    if (r.ok) { const c = await r.json(); return { ...c, ...c.idiomas?.es }; }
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
