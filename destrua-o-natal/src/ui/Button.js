import { P, FONT } from '../constants.js';
import { playSfx } from '../audio/sfx.js';

// Botão reutilizável para o Phaser
export function createButton(scene, x, y, label, onClick, { width = 160, height = 36, color = P.red } = {}) {
  const bg = scene.add.rectangle(0, 0, width, height, color).setStrokeStyle(3, P.outline);
  const text = scene.add
    .text(0, 0, label, { fontFamily: FONT, fontSize: '16px', fontStyle: 'bold', color: '#f7f4ef' })
    .setOrigin(0.5);

  const button = scene.add.container(x, y, [bg, text]).setSize(width, height);
  button.setInteractive({ useHandCursor: true });

  const reset = () => {
    button.setScale(1);
    bg.setFillStyle(color);
  };
  button.on('pointerover', () => bg.setFillStyle(P.orange));
  button.on('pointerout', reset);
  button.on('pointerdown', () => button.setScale(0.94));
  button.on('pointerup', () => {
    reset();
    playSfx(scene, 'click');
    onClick();
  });
  return button;
}