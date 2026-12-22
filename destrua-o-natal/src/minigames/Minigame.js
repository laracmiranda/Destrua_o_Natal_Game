// Base pros minigames - Componentes reutilizáveis

import Phaser from 'phaser';
import { ART_SCALE, MODAL } from '../constants.js';

export class Minigame extends Phaser.GameObjects.Container {
  constructor(scene) {
    super(scene, MODAL.area.x, MODAL.area.y);
    this.setScale(ART_SCALE);
    this.completed = false;
  }

  // Cria uma imagem dentro do minigame
  put(x, y, texture, frame = 0) {
    const image = this.scene.make.image({ x, y, key: texture, frame }, false).setOrigin(0);
    this.add(image);
    return image;
  }

  touch(x, y, first) {}

  // Tarefa concluída, com delay pra ver o resultado antes de fechar o modal
  finish() {
    if (this.completed) return;
    this.completed = true;
    this.scene.time.delayedCall(MODAL.finishDelay, () => this.emit('finish'));
  }

  destroy(fromScene) {
    this.scene?.tweens.killTweensOf(this.list);
    super.destroy(fromScene);
  }
}