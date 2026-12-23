// MiniGame da rabanada
// O jogador toca na fatia para dar mordidas. Quando todas as fatias forem comidas, a tarefa é concluída
import { Minigame } from './Minigame.js';
import { playSfx } from '../audio/sfx.js';

const SLICES = 2;
const TAPS = 8; // toques por fatia
const TAPS_PER_FRAME = 2; // a cada 2 toques, a mordida aumenta e a imagem atualiza
const NEXT_DELAY = 600; // pausa entre as fatias
const PLATE_Y = 8;

export class RabanadaGame extends Minigame {
  static background = 3;
  static totalTaps = SLICES * TAPS;

  constructor(scene) {
    super(scene);
    this.slice = 0; // fatia atual
    this.taps = 0; // toques na fatia atual
    this.plate = this.put(10, PLATE_Y, 'rabanada', 0);
    this.waiting = this.put(84, 5, 'rabanada', 0).setScale(0.5); // a próxima, ao fundo
  }

  touch(x, y, first) {
    if (!first || this.taps === TAPS) return; // já acabou esta fatia
    this.taps++;
    playSfx(this.scene, 'bite');
    this.plate.setFrame(Math.floor(this.taps / TAPS_PER_FRAME));

    // Pulinho a cada mordida
    this.plate.y = PLATE_Y + 1;
    this.scene.tweens.add({ targets: this.plate, y: PLATE_Y, duration: 90 });

    // Avisa a GameScene, para a animação do gato aparecer
    this.emit('bite', this.slice * TAPS + this.taps);

    if (this.taps < TAPS) return;
    if (this.slice === SLICES - 1) this.finish();
    else this.scene.time.delayedCall(NEXT_DELAY, () => this.nextSlice());
  }

  nextSlice() {
    if (!this.scene) return; // o modal foi fechado durante a pausa
    this.slice++;
    this.taps = 0;
    this.waiting.setVisible(false);
    this.plate.setPosition(26, PLATE_Y).setFrame(0);
  }
}