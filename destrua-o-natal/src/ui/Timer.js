// Cronômetro
import { P, FONT, RULES, hex } from '../constants.js';

export class Timer {
  constructor(scene) {
    scene.add.rectangle(6, 6, 76, 32, P.outline, 0.8).setOrigin(0);
    this.text = scene.add
      .text(44, 22, '', { fontFamily: FONT, fontSize: '22px', fontStyle: 'bold' })
      .setOrigin(0.5);
    this.show(RULES.matchTime);
  }

  show(left) {
    const total = Math.max(0, Math.ceil(left / 1000));
    if (total === this.total) return; 
    this.total = total;

    const minutes = Math.floor(total / 60);
    const seconds = String(total % 60).padStart(2, '0');
    this.text
      .setText(`${minutes}:${seconds}`)
      .setColor(hex(left <= RULES.hurryTime ? P.orange : P.cream));
  }
}