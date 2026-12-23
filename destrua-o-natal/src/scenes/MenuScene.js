import Phaser from 'phaser';
import { P, FONT, ART_SCALE, hex } from '../constants.js';
import { createButton } from '../ui/Button.js';
import { t, getLang, setLang } from '../i18n.js';
import { createSoundButton } from '../ui/SoundButton.js';
import { startMusic } from '../audio/sfx.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  create() {
    // Destaca o menu
    startMusic(this);
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE).setTint(0x777799);
    this.add.rectangle(320, 140, 540, 190, P.outline, 0.88).setStrokeStyle(4, P.gold);

    // Título e sinopse
    this.add
      .text(320, 82, t('title'), {
        fontFamily: FONT,
        fontSize: '36px',
        fontStyle: 'bold',
        color: hex(P.gold),
        stroke: '#7d1d2c',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    this.add
      .text(320, 168, t('synopsis'), {
        fontFamily: FONT,
        fontSize: '14px',
        color: hex(P.cream),
        align: 'center',
        wordWrap: { width: 490 },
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

    // Sprites dos gatos 
    this.add.sprite(120, 350, 'cat-eros').setOrigin(0.5, 1).setScale(4).play('cat-eros-idle');
    this.add.sprite(520, 350, 'cat-gamba').setOrigin(0.5, 1).setScale(4).setFlipX(true).play('cat-gamba-idle');
  }

  play() {
    // Tela cheia na horizontal
    if (this.sys.game.device.input.touch && this.scale.fullscreen.available && !this.scale.isFullscreen) {
      this.scale.once('enterfullscreen', () => {
        screen.orientation?.lock?.('landscape').catch(() => {});
      });
      this.scale.startFullscreen();
    }
    this.scene.start('Select');
  }
}