// Três estados da dona (Lara): sleeping (dormindo), warning (aviso "!") e looking (olhando).
import Phaser from 'phaser';
import { P, FONT, LAYOUT, RULES, hex } from '../constants.js';
import { createOwnerSchedule } from '../systems/ownerSchedule.js';
import { playSfx } from '../audio/sfx.js';

export class Owner extends Phaser.GameObjects.Sprite {
  constructor(scene) {
    super(scene, LAYOUT.owner.x, LAYOUT.owner.y, 'owner', 0);
    this.setOrigin(0);
    scene.add.existing(this);

    this.schedule = createOwnerSchedule();
    this.next = 0; // posição da próxima olhada na lista
    this.state = 'sleeping';
    this.play('owner-sleep');

    // Sinal de exclamação para avisar que a dona vai olhar 
    this.alert = scene.add
      .text(LAYOUT.alert.x, LAYOUT.alert.y, '!', {
        fontFamily: FONT,
        fontSize: '40px',
        fontStyle: 'bold',
        color: hex(P.gold),
        stroke: hex(P.outline),
        strokeThickness: 8,
      })
      .setOrigin(0.5)
      .setDepth(1) 
      .setVisible(false);

    // O "!" pula sem parar; só aparece quando está visível.
    scene.tweens.add({ targets: this.alert, y: '-=8', duration: 130, yoyo: true, repeat: -1 });

    // Um "z" novo a cada 1,1 s.
    scene.time.addEvent({ delay: 1100, loop: true, callback: () => this.snore() });
  }

  get isLooking() {
    return this.state === 'looking';
  }

  // Recebe o tempo total da partida (elapsed) e decide se a dona acorda, olha ou volta a dormir
  tick(elapsed) {
    const check = this.schedule[this.next];
    if (!check) return; // já acordou todas as vezes

    const lookStart = check.at + RULES.warn;
    const lookEnd = lookStart + check.look;

    if (this.state === 'sleeping' && elapsed >= check.at) this.warn();
    if (this.state === 'warning' && elapsed >= lookStart) this.look();
    if (this.state === 'looking' && elapsed >= lookEnd) this.sleep();
  }

  warn() {
    this.state = 'warning';
    this.stop().setFrame(3); // levantando
    this.alert.setVisible(true);
    playSfx(this.scene, 'warn');
  }

  look() {
    this.state = 'looking';
    this.alert.setVisible(false);
    this.play('owner-look');
  }

  sleep() {
    this.state = 'sleeping';
    this.next++;
    this.stop().setFrame(3); // passa pela pose do meio antes de deitar
    this.scene.time.delayedCall(300, () => {
      if (this.state === 'sleeping') this.play('owner-sleep');
    });
  }

  // Solta um "z" que sobe e some, como um cochilo
  snore() {
    if (this.state !== 'sleeping') return;
    const { x, y } = LAYOUT.snore;
    const z = this.scene.add
      .text(x, y, 'z', {
        fontFamily: FONT,
        fontSize: '16px',
        fontStyle: 'bold',
        color: hex(P.white),
        stroke: hex(P.outline),
        strokeThickness: 4,
      })
      .setOrigin(0.5);
    this.scene.tweens.add({
      targets: z,
      x: x - 22,
      y: y - 40,
      scale: 1.5,
      alpha: 0,
      duration: 2000,
      onComplete: () => z.destroy(),
    });
  }
}