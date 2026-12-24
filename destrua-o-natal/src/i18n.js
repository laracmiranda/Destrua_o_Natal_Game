// Tradução 

const STRINGS = {
  pt: {
    loading: 'Carregando...',
    title: 'DESTRUA O NATAL!',
    synopsis: 'Você é um gato com um só objetivo: destruir o Natal!',
    howTo: [
      '• Toque na árvore, nos presentes, na tomada e na mesa para instaurar o caos!',
      '• Apareceu o "!"? A Lara vai acordar! Toque no tapete para o gato voltar correndo.',
      '• Se ela te vir fora do tapete, você perde.',
      '• Se voltar antes de terminar, a tarefa recomeça.',
    ].join('\n'),
    'rotate.tap': 'Toque aqui para jogar em tela cheia',
    'rotate.iphone': 'Para jogar em tela cheia no iPhone: toque em Compartilhar e em "Adicionar à Tela de Início"',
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
    'end.win.sub': 'Missão cumprida. A única opção é o CAOS.',
    'end.caught.title': 'A LARA TE PEGOU!',
    'end.caught.sub': 'Corre, corre, CORRE!',
    'end.time.title': 'O TEMPO ACABOU',
    'end.time.sub': 'Você teve que usar o gorro ridículo de novo...',
    again: 'Jogar de novo',
    menu: 'Menu',
  },
  en: {
    loading: 'Loading...',
    title: 'DESTROY CHRISTMAS!',
    synopsis: 'You are a cat with a single goal: destroy Christmas!',
    howTo: [
      '• Tap the tree, the presents, the plug and the table to unleash chaos!',
      '• See the "!"? Lara is about to wake up! Tap the rug to make the cat run back.',
      '• If she sees you off the rug, you lose.',
      '• If you go back before finishing, the task starts over.',
    ].join('\n'),
    'rotate.tap': 'Tap here to play in full screen',
    'rotate.iphone': 'To play in full screen on iPhone: tap Share, then "Add to Home Screen"',
    play: 'Play',
    chooseCat: 'Choose your cat',
    'task.tree.name': 'Tree',
    'task.tree.title': 'Knock down the ornaments!',
    'task.gifts.name': 'Presents',
    'task.gifts.title': 'Shred the presents!',
    'task.lights.name': 'Lights',
    'task.lights.title': 'Tangle the lights!',
    'task.rabanada.name': 'French toast',
    'task.rabanada.title': 'Steal the French toast!',
    'end.win.title': 'CHRISTMAS DESTROYED!',
    'end.win.sub': 'Mission accomplished. What a proud cat.',
    'end.caught.title': 'LARA CAUGHT YOU!',
    'end.caught.sub': 'Run, run, RUN!',
    'end.time.title': "TIME'S UP",
    'end.time.sub': 'You had to wear the ridiculous hat again...',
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