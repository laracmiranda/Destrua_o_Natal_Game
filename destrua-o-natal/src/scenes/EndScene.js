// Cenas finais
// result = 'win' (vitória), 'caught' (pego) ou 'time' (tempo acabou)
// cat    = 'eros' ou 'gamba'
import Phaser from 'phaser';
import { P, FONT, hex } from '../constants.js';
import { createButton } from '../ui/Button.js';
import { t } from '../i18n.js';
import { playSfx } from '../audio/sfx.js';

const CAT_X = 320; // meio da tela
const CAT_FEET_Y = 302; 
const CAT_SCALE = 6;
const CAUGHT_X = 340; 
const CAUGHT_FEET_Y = 306;
const CAUGHT_SCALE = 5; 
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
    this.cameras.main.fadeIn(400, 26, 20, 35); 
    playSfx(this, this.result === 'win' ? 'win' : 'lose');

    this.createCat();
    this.createTexts();
    this.createButtons();
  }

  createCat() {
    const caught = this.result === 'caught';
    this.add
      .image(caught ? CAUGHT_X : CAT_X, caught ? CAUGHT_FEET_Y : CAT_FEET_Y, `end-${this.result}-${this.catId}`)
      .setOrigin(0.5, 1)
      .setScale(caught ? CAUGHT_SCALE : CAT_SCALE);
  }

  createTexts() {
    const up = this.result === 'caught' ? 8 : 0; 
    this.add
      .text(320, 34 - up, t(`end.${this.result}.title`), {
        fontFamily: FONT,
        fontSize: '32px',
        fontStyle: 'bold',
        color: hex(this.result === 'win' ? P.gold : P.orange),
      })
      .setOrigin(0.5);
    this.add
      .text(320, 66 - up, t(`end.${this.result}.sub`), { fontFamily: FONT, fontSize: '15px', color: hex(P.cream) })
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