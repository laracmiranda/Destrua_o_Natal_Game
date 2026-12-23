// Cena final
import Phaser from 'phaser';
import { P, FONT, hex } from '../constants.js';
import { createButton } from '../ui/Button.js';
import { t } from '../i18n.js';
import { playSfx } from '../audio/sfx.js';

const CAT_X = 320; // meio da tela
const CAT_FEET_Y = 302; // onde o gato apoia as patas, logo acima dos botões
const CAT_SCALE = 6;

export class EndScene extends Phaser.Scene {
  constructor() {
    super('End');
  }

  init({ result = 'win', cat = 'eros' }) {
    this.result = result;
    this.catId = cat;
  }

  create() {
    this.cameras.main.setBackgroundColor(hex(P.outline));
    this.cameras.main.fadeIn(400, 26, 20, 35); // o gato surge da cor do fundo
    playSfx(this, this.result === 'win' ? 'win' : 'lose');

    this.createCat();
    this.createTexts();
    this.createButtons();
  }

  createCat() {
    const picture = `end-${this.result}-${this.catId}`;
    if (this.textures.exists(picture)) {
      this.add.image(CAT_X, CAT_FEET_Y, picture).setOrigin(0.5, 1).setScale(CAT_SCALE);
      return;
    }
    // PROVISÓRIO
    this.add
      .sprite(CAT_X, CAT_FEET_Y, `cat-${this.catId}-run`)
      .setOrigin(0.5, 1)
      .setScale(4)
      .play(`cat-${this.catId}-run`);
  }

  createTexts() {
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
  }

  createButtons() {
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
}