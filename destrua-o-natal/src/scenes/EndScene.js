// Cena final
import Phaser from 'phaser';
import { P, FONT, ART_SCALE, GAME_WIDTH, GAME_HEIGHT, LAYOUT, TASKS, TASK_ORDER, hex } from '../constants.js';
import { createButton } from '../ui/Button.js';
import { t } from '../i18n.js';
import { playSfx } from '../audio/sfx.js';

export class EndScene extends Phaser.Scene {
  constructor() {
    super('End');
  }

  init({ result = 'win', cat = 'eros' }) {
    this.result = result;
    this.catId = cat;
  }

  create() {
    playSfx(this, this.result === 'win' ? 'win' : 'lose');
    const picture = `end-${this.result}-${this.catId}`;
    if (this.textures.exists(picture)) {
      this.add.image(0, 0, picture).setOrigin(0).setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    } else {
      this.drawTemporary();
    }

    this.add.rectangle(320, 0, GAME_WIDTH, 88, P.outline, 0.85).setOrigin(0.5, 0);
    this.add
      .text(320, 34, t(`end.${this.result}.title`), {
        fontFamily: FONT,
        fontSize: '32px',
        fontStyle: 'bold',
        color: hex(this.result === 'win' ? P.gold : P.orange),
      })
      .setOrigin(0.5);
    this.add
      .text(320, 66, t(`end.${this.result}.sub`), { fontFamily: FONT, fontSize: '15px', color: hex(P.cream) })
      .setOrigin(0.5);

    createButton(this, 220, 332, t('again'), () => this.scene.start('Game', { cat: this.catId }), {
      width: 200,
      height: 42,
    });
    createButton(this, 430, 332, t('menu'), () => this.scene.start('Menu'), {
      width: 140,
      height: 42,
      color: P.night,
    });
  }

  // PROVISÓRIO
  drawTemporary() {
    const tint = 0x777799;
    const broken = this.result === 'win';
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE).setTint(tint);
    this.add
      .sprite(LAYOUT.owner.x, LAYOUT.owner.y, 'owner', this.result === 'time' ? 0 : 5)
      .setOrigin(0)
      .setTint(tint);
    for (const id of TASK_ORDER) {
      const { texture, x, y } = TASKS[id];
      const brokenFrame = id === 'tree' ? 5 : 1;
      this.add
        .sprite(x, y, texture, broken ? brokenFrame : 0)
        .setOrigin(0)
        .setScale(ART_SCALE)
        .setTint(tint);
    }

    const cat = this.add.sprite(320, 304, `cat-${this.catId}`).setOrigin(0.5, 1).setScale(4);
    if (this.result === 'caught') cat.play(`cat-${this.catId}-run`);
    else cat.play(`cat-${this.catId}-idle`);
  }
}