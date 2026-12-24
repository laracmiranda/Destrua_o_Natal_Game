import Phaser from 'phaser';
import { P, FONT, ART_SCALE, hex } from '../constants.js';
import { createButton } from '../ui/Button.js';
import { t, getLang, setLang } from '../i18n.js';
import { createSoundButton } from '../ui/SoundButton.js';
import { createFullscreenButton, enterFullscreen } from '../ui/fullscreen.js';
import { startMusic } from '../audio/sfx.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  create() {
    // Destaca o menu
    startMusic(this);
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE).setTint(0x777799);
    this.add.rectangle(320, 150, 540, 208, P.outline, 0.88).setStrokeStyle(4, P.gold);

    // Título, sinopse e como jogar
    this.add
      .text(320, 76, t('title'), {
        fontFamily: FONT,
        fontSize: '36px',
        fontStyle: 'bold',
        color: hex(P.gold),
        stroke: '#7d1d2c',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    this.add
      .text(320, 109, t('synopsis'), { fontFamily: FONT, fontSize: '14px', fontStyle: 'bold', color: hex(P.gold) })
      .setOrigin(0.5);

    this.add
      .text(320, 184, t('howTo'), {
        fontFamily: FONT,
        fontSize: '14px',
        color: hex(P.cream),
        wordWrap: { width: 500 },
        lineSpacing: 4,
      })
      .setOrigin(0.5);

    createButton(this, 320, 290, t('play'), () => this.play(), { width: 180, height: 48 });

    // Botão de idioma
    const other = getLang() === 'pt' ? 'en' : 'pt';
    createButton(
      this, 596, 26, other.toUpperCase(),
      () => {
        setLang(other);
        this.scene.restart();
      },
      { width: 60, height: 32, color: P.night },
    );

    // Botão de som
    createSoundButton(this, 540, 26);

    // Botão de tela cheia
    createFullscreenButton(this, 502, 26);

    // Sprites dos gatos
    this.add.sprite(120, 350, 'cat-eros').setOrigin(0.5, 1).setScale(4).play('cat-eros-idle');
    this.add.sprite(520, 350, 'cat-gamba').setOrigin(0.5, 1).setScale(4).setFlipX(true).play('cat-gamba-idle');
  }

  play() {
    if (this.sys.game.device.input.touch) enterFullscreen(); // só no celular
    this.scene.start('Select');
  }
}