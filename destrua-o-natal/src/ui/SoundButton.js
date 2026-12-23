// Botão que liga e desliga o som
import { P, FONT, hex } from '../constants.js';

// Salva a escolha no LocalStorage
export function loadSoundChoice(scene) {
  try {
    scene.sound.mute = localStorage.getItem('muted') === 'yes';
  } catch {
  }
}

export function createSoundButton(scene, x, y) {
  const bg = scene.add.rectangle(x, y, 32, 32, P.outline, 0.8).setInteractive({ useHandCursor: true });
  const icon = scene.add
    .text(x, y, '♪', { fontFamily: FONT, fontSize: '20px', fontStyle: 'bold' })
    .setOrigin(0.5);
  const slash = scene.add.line(0, 0, x - 10, y + 10, x + 10, y - 10, P.red).setOrigin(0).setLineWidth(2);

  let muted = scene.sound.mute;
  const refresh = () => {
    icon.setColor(hex(muted ? P.cream : P.gold));
    slash.setVisible(muted);
  };
  refresh();

  bg.on('pointerup', () => {
    muted = !muted;
    scene.sound.mute = muted;
    try {
      localStorage.setItem('muted', muted ? 'yes' : 'no');
    } catch {
    }
    refresh();
  });
}