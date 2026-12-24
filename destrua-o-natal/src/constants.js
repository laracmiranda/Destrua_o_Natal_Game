// Todos os números e posições fixas do jogo

export const GAME_WIDTH = 640;
export const GAME_HEIGHT = 360;

// A arte foi desenhada em 320x180, então entra ampliada 2x.
export const ART_SCALE = 2;

export const FONT = 'monospace';

// Cores para formas 
export const P = {
  outline: 0x1a1423,
  shadow: 0x3b2a3f,
  cream: 0xf4e3c1,
  white: 0xf7f4ef,
  red: 0xc8323c,
  orange: 0xe08a3c,
  gold: 0xffd25a,
  night: 0x2c3e6b,
  green: 0x3e8a4f,
};

// 0xffd25a → '#ffd25a'
export const hex = (n) => '#' + n.toString(16).padStart(6, '0');

// Gatos do jogo. Cada um tem nome e imagem (em assets/cats/). O nome aparece no balão de fala.
export const CATS = {
  eros: { name: 'Eros' },
  gamba: { name: 'Gambá' },
};

// Regras da partida. Tempos em milissegundos (1000 = 1 segundo).
export const RULES = {
  matchTime: 90000, // duração da partida: 1 minuto e meio
  hurryTime: 20000, 
  checks: 10, // quantas vezes a dona acorda
  firstCheck: 6000, 
  lastCheckEnd: 88000, 
  warn: 1500, // duração do aviso "!"
  lookMin: 2000, // olhada mais curta
  lookMax: 3000, // olhada mais longa
  rest: 2000, // descanso mínimo entre duas olhadas
};

export const GLOW_DURATION = 5000; // brilho dos objetos no começo (5 segundos)
export const CAT_SPEED = 420; // velocidade da corrida do gato na tela inicial

// Posições na tela de 640x360
export const LAYOUT = {
  owner: { x: 2, y: 134 },
  alert: { x: 122, y: 190 }, // o "!" ao lado da cabeça da Lara
  snore: { x: 160, y: 192 }, // de onde saem os "z"
  rug: { x: 256, y: 326 },
  catHome: { x: 320, y: 346 },
  // Centro do rosto da Lara para vinheta
  ownerFace: {
    sleeping: { x: 168, y: 228 },
    warning: { x: 164, y: 202 },
    looking: { x: 152, y: 184 },
  },
};

// Círculo que fecha a tela no fim da partida
export const IRIS = {
  start: 560, // raio inicial: maior que a tela, ainda não aparece
  face: 36, // raio em que só o rosto da Lara fica visível
  pixel: 4, // tamanho dos degraus da borda
  closeTime: 1100, // tempo para fechar até o rosto
  holdTime: 700, // pausa no rosto
  endTime: 300, // tempo para fechar de vez
  blackTime: 250, // tela toda preta antes do gato aparecer
};

// Modal dos minigames
export const MODAL = {
  x: 190,
  y: 33,
  area: { x: 8, y: 34, w: 244, h: 128 }, // onde o minigame acontece
  close: { x: 240, y: 19, size: 38 }, // centro e tamanho da área do X
  finishDelay: 500, // tempo para ver o resultado antes de fechar 
};

export const TASK_ORDER = ['tree', 'gifts', 'lights', 'rabanada'];

// Tarefas que o gato vai fazer. Cada uma tem:
//   texture, x, y = qual imagem e onde ela fica
//   zone          = área que aceita o toque (maior que o desenho, por causa do mobile)
//   catSpot       = onde o gato para; flip: true = virado para a esquerda
//   catAnim       = animação do gato enquanto faz a bagunça
export const TASKS = {
  // árvore de Natal que o gato vai derrubar
  tree: {
    texture: 'tree', x: 442, y: 100,
    zone: { x: 464, y: 104, w: 156, h: 192 },
    catSpot: { x: 516, y: 322, flip: false },
    catAnim: 'mess',
  },
  // presentes de Natal que o gato vai derrubar
  gifts: {
    texture: 'gifts', x: 292, y: 228,
    zone: { x: 294, y: 224, w: 124, h: 72 },
    catSpot: { x: 350, y: 314, flip: false },
    catAnim: 'mess',
  },
  // lâmpadas de Natal que o gato vai desligar
  lights: {
    texture: 'plug', x: 414, y: 216,
    zone: { x: 406, y: 196, w: 56, h: 66 },
    catSpot: { x: 424, y: 300, flip: false },
    catAnim: 'mess',
  }, 
  // doce que o gato vai roubar da mesa
  rabanada: {
    texture: 'table', x: 228, y: 228,
    zone: { x: 224, y: 222, w: 68, h: 74 },
    catSpot: { x: 296, y: 308, flip: true }, 
    catAnim: 'steal',
  },
};