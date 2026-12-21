// Tradução 

const STRINGS = {
  pt: {
    loading: 'Carregando...',
    title: 'DESTRUA O NATAL!',
    synopsis:
      'Você é um gato e só tem um objetivo: destruir o Natal! Derrube os enfeites, rasgue os presentes, enrole o pisca-pisca e roube as rabanadas. Só não deixe a Lara te pegar!',
    play: 'Jogar',
    chooseCat: 'Escolha seu gato',
    'task.tree.name': 'Árvore',
    'task.tree.title': 'Derrube os enfeites!',
    'task.gifts.name': 'Presentes',
    'task.gifts.title': 'Rasgue os presentes!',
    'task.lights.name': 'Pisca-pisca',
    'task.lights.title': 'Enrole o pisca-pisca!',
    'task.rabanada.name': 'Rabanada',
    'task.rabanada.title': 'Roube as rabanadas!',
    'end.win.title': 'NATAL DESTRUÍDO!',
    'end.win.sub': 'Missão cumprida. Que gato orgulhoso.',
    'end.caught.title': 'A LARA TE PEGOU!',
    'end.caught.sub': 'Corre, corre, CORRE!',
    'end.time.title': 'O TEMPO ACABOU',
    'end.time.sub': 'O Natal sobreviveu... por enquanto.',
    again: 'Jogar de novo',
    menu: 'Menu',
  },
  en: {
    loading: 'Loading...',
    title: 'DESTROY CHRISTMAS!',
    synopsis:
      "You are a cat with a single goal: destroy Christmas! Knock down the ornaments, shred the presents, tangle the lights and steal the rabanadas. Just don't let Lara catch you!",
    play: 'Play',
    chooseCat: 'Choose your cat',
    'task.tree.name': 'Tree',
    'task.tree.title': 'Knock the ornaments!',
    'task.gifts.name': 'Presents',
    'task.gifts.title': 'Shred the presents!',
    'task.lights.name': 'Lights',
    'task.lights.title': 'Tangle the lights!',
    'task.rabanada.name': 'Rabanada',
    'task.rabanada.title': 'Steal the rabanadas!',
    'end.win.title': 'CHRISTMAS DESTROYED!',
    'end.win.sub': 'Mission accomplished. Such a proud cat.',
    'end.caught.title': 'LARA CAUGHT YOU!',
    'end.caught.sub': 'Run, run, RUN!',
    'end.time.title': "TIME'S UP",
    'end.time.sub': 'Christmas survived... for now.',
    again: 'Play again',
    menu: 'Menu',
  },
};

// Verifica a linguagem do navegador e salva no localStorage
function readSaved() {
  try {
    return localStorage.getItem('lang');
  } catch {
    return null; 
  }
}


let lang = readSaved() ?? (navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en');

export const getLang = () => lang;

export function setLang(newLang) {
  lang = newLang;
  try {
    localStorage.setItem('lang', newLang);
  } catch {
    // Não lembra a linguagem na próxima visita caso o localStorage esteja bloqueado 
  }
}

/** t('play') → "Jogar" ou "Play", conforme o idioma. */
export const t = (key) => STRINGS[lang][key] ?? STRINGS.pt[key] ?? key;