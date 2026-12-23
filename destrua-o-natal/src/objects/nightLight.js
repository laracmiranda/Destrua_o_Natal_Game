// Configura luz noturna por código
import Phaser from 'phaser';
import { ART_SCALE, TASKS } from '../constants.js';

const { ADD, MULTIPLY } = Phaser.BlendModes;

// Ponta de cada vela
const CANDLES = [[40, 48], [45, 51], [74, 50], [79, 46], [139, 61], [144, 63]];

const TREE_GLOW_MARGIN = 10; // o brilho passa 10 pixels para fora da árvore

// Luar
export function addMoonlight(scene) {
  scene.add.image(0, 0, 'moonlight').setOrigin(0).setScale(ART_SCALE).setBlendMode(ADD);
}

export function addNight(scene) {
  scene.add.image(0, 0, 'night').setOrigin(0).setScale(ART_SCALE).setBlendMode(MULTIPLY);

  for (const [x, y] of CANDLES) {
    const glow = scene.add
      .image(x * ART_SCALE, y * ART_SCALE, 'candle-glow')
      .setScale(ART_SCALE)
      .setBlendMode(ADD);
    scene.tweens.add({
      targets: glow,
      alpha: 0.65,
      duration: Phaser.Math.Between(350, 800),
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  const margin = TREE_GLOW_MARGIN * ART_SCALE;
  return scene.add
    .sprite(TASKS.tree.x - margin, TASKS.tree.y - margin, 'tree-glow', 0)
    .setOrigin(0)
    .setScale(ART_SCALE)
    .setBlendMode(ADD);
}