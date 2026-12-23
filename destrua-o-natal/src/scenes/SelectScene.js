import Phaser from 'phaser';
import { P, FONT, ART_SCALE, CATS, hex } from '../constants.js';
import { t } from '../i18n.js';
import { playSfx } from '../audio/sfx.js';

export class SelectScene extends Phaser.Scene {
  constructor() {
    super('Select');
  }

  create() {
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE).setTint(0x666688);

    this.add
      .text(320, 62, t('chooseCat'), {
        fontFamily: FONT,
        fontSize: '28px',
        fontStyle: 'bold',
        color: hex(P.gold),
        stroke: hex(P.outline),
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    // Um cartão para cada gato da lista CATS.
    Object.entries(CATS).forEach(([id, cat], i) => {
      const x = 200 + i * 240;
      const card = this.add.rectangle(x, 212, 200, 210, P.outline, 0.85).setStrokeStyle(4, P.cream);
      this.add.sprite(x + 12, 262, `cat-${id}`).setOrigin(0.5, 1).setScale(5).play(`cat-${id}-idle`);
      this.add
        .text(x, 290, cat.name, { fontFamily: FONT, fontSize: '22px', fontStyle: 'bold', color: hex(P.white) })
        .setOrigin(0.5);

      card.setInteractive({ useHandCursor: true });
      card.on('pointerover', () => card.setStrokeStyle(4, P.gold));
      card.on('pointerout', () => card.setStrokeStyle(4, P.cream));
      card.on('pointerup', () => {
        playSfx(this, `meow-${id}`);
        this.scene.start('Game', { cat: id });
      });
    });
  }
}