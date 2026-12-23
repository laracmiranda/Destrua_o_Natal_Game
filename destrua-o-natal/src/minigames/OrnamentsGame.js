// Minigame Da Árvore
// O jogador toca nos enfeites da árvore, que caem no chão. Quando todos caírem, a tarefa é concluída
import { Minigame } from './Minigame.js';
import { playSfx } from '../audio/sfx.js';

// Centro de cada bola, e a cor - 0 vermelha, 1 azul, 2 dourada.
const BALLS = [
  { x: 61, y: 31, color: 0 },
  { x: 41, y: 41, color: 2 },
  { x: 81, y: 41, color: 1 },
  { x: 21, y: 52, color: 1 },
  { x: 61, y: 53, color: 2 },
  { x: 101, y: 52, color: 0 },
];
const STAR = { x: 61, y: 13 };
const TOUCH_RADIUS = 12; // distância máxima entre o dedo e o enfeite
const BROKEN = 3; // os quadros 3, 4 e 5 são as mesmas bolas em cacos

export class OrnamentsGame extends Minigame {
  static background = 0; // quadro do modal-bg

  constructor(scene) {
    super(scene);

    this.items = BALLS.map(({ x, y, color }) => ({
      x,
      y: y + 2, // o gancho fica em cima; o meio da bola é um pouco abaixo
      image: this.put(x - 10, y - 12, 'ornament', color),
      floorY: 40, // altura em que a imagem encosta no chão
      brokenFrame: color + BROKEN,
      hit: false,
    }));
    this.items.push({
      ...STAR,
      image: this.put(STAR.x - 13, STAR.y - 13, 'star'),
      floorY: 38,
      brokenFrame: null, // a estrela cai inteira
      hit: false,
    });
    this.fallen = 0;
  }

  touch(x, y, first) {
    if (!first) return; // arrastar não vale
    const item = this.items.find((it) => !it.hit && Math.hypot(it.x - x, it.y - y) < TOUCH_RADIUS);
    if (!item) return;
    item.hit = true;
    playSfx(this.scene, 'knock');
    playSfx(this.scene, 'bells');
    this.drop(item);
  }

  drop({ image, floorY, brokenFrame }) {
    const distance = Math.max(0, floorY - image.y);
    this.scene.tweens.add({
      targets: image,
      y: image.y + distance,
      // Simula gravidade
      duration: Math.sqrt(distance / 260) * 1000 + 1,
      ease: 'Quad.easeIn', // começa devagar e acelera
      onComplete: () => {
        if (brokenFrame !== null) {
          image.setFrame(brokenFrame);
          playSfx(this.scene, 'glass');
        }
        this.fallen++;
        if (this.fallen === this.items.length) this.finish();
      },
    });
  }
}