// Tela de loading
import Phaser from 'phaser';
import { P, FONT, ART_SCALE, hex } from '../constants.js';
import { SPRITESHEETS, IMAGES, END_SCREENS, MEOWS } from '../assets.js';
import { loadSoundChoice } from '../ui/SoundButton.js';
import { loadSounds } from '../audio/sfx.js';
import { createAnimations } from '../animations.js';
import { t } from '../i18n.js';

const START_X = 150;
const END_X = 520;
const FLOOR_Y = 220;

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('Preload');
  }

  preload() {
    this.add
      .text(320, 120, t('loading'), { fontFamily: FONT, fontSize: '18px', color: hex(P.cream) })
      .setOrigin(0.5);
    this.add.rectangle(320, FLOOR_Y + 2, 460, 4, P.shadow);

    this.target = START_X; // até onde a bolinha deve rolar
    this.ball = this.add.sprite(START_X, FLOOR_Y - 22, 'ornament', 0).setScale(ART_SCALE);
    this.runner = this.add
      .sprite(START_X - 90, FLOOR_Y + 4, 'cat-eros-run', 0)
      .setOrigin(0.5, 1)
      .setScale(ART_SCALE);

    // value vai de 0 (nada carregado) a 1 (tudo carregado).
    this.load.on('progress', (value) => {
      this.target = START_X + (END_X - START_X) * value;
    });

    this.load.setPath('assets/');
    for (const { key, w, h } of SPRITESHEETS) {
      if (this.textures.exists(key)) continue; 
      this.load.spritesheet(key, `${key}.png`, { frameWidth: w, frameHeight: h });
    }
    for (const key of [...IMAGES, ...END_SCREENS]) this.load.image(key, `${key}.png`);
    loadSounds(this);
    for (const key of MEOWS) this.load.audio(key, `${key}.mp3`);
  }

  create() {
    createAnimations(this);
    loadSoundChoice(this);
    this.target = END_X;
    // Pequeno delay pra animação
    this.time.delayedCall(1200, () => this.scene.start('Menu'));
  }

  update(time, delta) {
    const step = 1 - Math.exp(-delta / 180);
    this.ball.x += (this.target - this.ball.x) * step;
    this.ball.angle += delta * 0.4;
    this.runner.x += (this.ball.x - 80 - this.runner.x) * step;
    this.runner.setFrame(Math.floor(time / 85) % 6);
  }
}