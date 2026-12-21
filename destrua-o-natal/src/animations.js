// Animações do jogo para o Phaser
import { CATS } from './constants.js';

// Ordem dos quadros do gato deitado
const BLINK = [0, 0, 0, 1, 1, 0, 0, 2, 3, 2, 0, 4, 4];
const LICK = [5, 6, 7, 6, 8, 6, 7, 6, 8, 9];
const hold = (frame, times) => Array(times).fill(frame);
const LOOK = [...hold(4, 4), ...hold(5, 8), 6, ...hold(7, 8), 6, ...hold(7, 10)];

// Cria todas as animações do jogo
export function createAnimations(scene) {
  // Legenda (nome da animação, tira, quadros e duração em ms)
  const add = (key, sheet, frames, ms) =>
    scene.anims.create({
      key,
      frames: scene.anims.generateFrameNumbers(sheet, { frames }),
      frameRate: 1000 / ms,
      repeat: -1, // -1 = repete para sempre
    });

  // Animações dos gatos: idle, bagunçando, roubando comida e correndo
  for (const id of Object.keys(CATS)) {
    const cat = `cat-${id}`;
    add(`${cat}-idle`, cat, [...BLINK, ...BLINK, ...LICK], 170);
    add(`${cat}-mess`, cat, [10, 11, 12, 13, 14, 15, 16, 17], 110);
    add(`${cat}-steal`, cat, [18, 19, 18, 19, 20, 20], 220);
    add(`${cat}-run`, `${cat}-run`, [0, 1, 2, 3, 4, 5], 85);
  }

  // Animações da dona da casa
  add('owner-sleep', 'owner', [0, 1, 2, 1], 700);
  add('owner-look', 'owner', LOOK, 120);

  // Pisca-pisca da árvore: com enfeites (0 e 1) e sem enfeites (3 e 4).
  add('tree-lights', 'tree', [0, 1], 500);
  add('tree-lights-broken', 'tree', [3, 4], 500);
}