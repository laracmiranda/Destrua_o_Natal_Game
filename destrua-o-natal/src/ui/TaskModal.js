// Modal para os minigames

import Phaser from 'phaser';
import { P, FONT, ART_SCALE, MODAL, hex } from '../constants.js';

const STEP = 3; // distância entre os pontos de um arrasto

export class TaskModal extends Phaser.GameObjects.Container {
  constructor(scene, { title, Minigame, onFinish, onClose }) {
    super(scene, MODAL.x, MODAL.y);
    scene.add.existing(this);

    const { area, close } = MODAL;
    const frame = scene.add.image(0, 0, 'modal').setOrigin(0).setScale(ART_SCALE);
    const background = scene.add
      .image(area.x, area.y, 'modal-bg', Minigame.background)
      .setOrigin(0)
      .setScale(ART_SCALE);
    const titleText = scene.add
      .text(16, 19, title, { fontFamily: FONT, fontSize: '13px', fontStyle: 'bold', color: hex(P.white) })
      .setOrigin(0, 0.5);

    this.minigame = new Minigame(scene);
    this.minigame.once('finish', onFinish);

    // Área de toque do minigame
    const touchZone = scene.add.zone(area.x, area.y, area.w, area.h).setOrigin(0).setInteractive();
    touchZone.on('pointerdown', (pointer) => this.press(pointer));
    touchZone.on('pointermove', (pointer) => this.drag(pointer));
    touchZone.on('pointerout', () => (this.lastPoint = null));

    // Área do X maior que o desenho, por causa do mobile
    const closeZone = scene.add
      .zone(close.x, close.y, close.size, close.size)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', onClose);

    this.add([frame, background, titleText, this.minigame, touchZone, closeZone]);
  }

  // Converte a posição na tela para pixelart, dentro da área
  toArt(pointer) {
    return {
      x: (pointer.worldX - MODAL.x - MODAL.area.x) / ART_SCALE,
      y: (pointer.worldY - MODAL.y - MODAL.area.y) / ART_SCALE,
    };
  }

  press(pointer) {
    this.lastPoint = this.toArt(pointer);
    this.send(this.lastPoint, true);
  }

  drag(pointer) {
    if (!pointer.isDown) return; // mouse passando sem apertar
    const from = this.lastPoint ?? this.toArt(pointer);
    const to = this.toArt(pointer);

    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(distance / STEP));
    for (let i = 1; i <= steps; i++) {
      const k = i / steps;
      this.send({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k }, false);
    }
    this.lastPoint = to;
  }

  send({ x, y }, first) {
    if (!this.minigame.completed) this.minigame.touch(x, y, first);
  }
}