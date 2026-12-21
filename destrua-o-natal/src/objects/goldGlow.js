// Contorno dourado pulsante, para mostrar onde o jogador pode tocar.

// 8 cópias da mesma imagem
import { P, ART_SCALE, GLOW_DURATION } from '../constants.js';

const SIDES = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];

// Adiciona o brilho dourado em volta da imagem
export function addGoldGlow(scene, { texture, x, y }) {
  const copies = SIDES.map(([dx, dy]) =>
    scene.add
      .image(x + dx * ART_SCALE, y + dy * ART_SCALE, texture, 0)
      .setOrigin(0)
      .setScale(ART_SCALE)
      .setTintFill(P.gold),
  );

  // Faz o brilho pulsar 
  scene.tweens.add({ targets: copies, alpha: 0.25, duration: 500, yoyo: true, repeat: -1 });

  scene.time.delayedCall(GLOW_DURATION, () => {
    scene.tweens.killTweensOf(copies);
    copies.forEach((copy) => copy.destroy());
  });
}