import Phaser from 'phaser';

class TestScene extends Phaser.Scene {
  create() {
    this.add.text(320, 100, 'Phaser funcionando!', { fontSize: '24px' }).setOrigin(0.5);

    const ball = this.add.circle(320, 200, 30, 0xc8323c).setInteractive();
    ball.on('pointerdown', () => ball.setFillStyle(0xffd25a));
  }
}

new Phaser.Game({
  parent: 'game',
  width: 640,
  height: 360,
  scene: TestScene,
});