// Carrega os objetos pra tela de loading
import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    this.load.setPath('assets/');
    this.load.spritesheet('cat-eros-run', 'cat-eros-run.png', { frameWidth: 64, frameHeight: 64 });
    this.load.spritesheet('ornament', 'ornament.png', { frameWidth: 20, frameHeight: 24 });
  }

  create() {
    this.scene.start('Preload');
  }
}