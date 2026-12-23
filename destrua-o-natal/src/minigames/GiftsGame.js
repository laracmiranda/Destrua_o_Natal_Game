// Minigame dos presentes
// O jogador raspa o papel de embrulho com o dedo, até aparecer a caixa de presente. Quando todos os presentes forem rasgados, a tarefa é concluída
import { Minigame } from './Minigame.js';
import { playSfx } from '../audio/sfx.js';

const GIFT_X = [2, 42, 82];
const GIFT_Y = 3;
const W = 38;
const H = 60;
const GOAL = 0.7; // raspou 70%, o resto do papel cai sozinho
const MARGIN = 5; // aceita o dedo um pouquinho para fora por conta do mobile

// O que é considerado na porcentagem de papel raspado - área do presente
const BOX = { x: 1, y: 16, w: 36, h: 43 };

export class GiftsGame extends Minigame {
  static background = 1;

  constructor(scene) {
    super(scene);

    this.gifts = GIFT_X.map((x, i) => {
      this.put(x, GIFT_Y, 'gift-torn', i);

      const key = `paper-${i}`;
      if (scene.textures.exists(key)) scene.textures.remove(key);
      const paper = scene.textures.createCanvas(key, W, H);
      paper.drawFrame('gift-big', i, 0, 0);
      const image = this.put(x, GIFT_Y, key, '__BASE');
      return { x, paper, image, done: false };
    });
  }

  touch(x, y) {
    for (const gift of this.gifts) {
      const px = Math.round(x - gift.x);
      const py = Math.round(y - GIFT_Y);
      const inside = px > -MARGIN && px < W + MARGIN && py > -MARGIN && py < H + MARGIN;
      if (inside && !gift.done) this.scratch(gift, px, py);
    }
  }

  scratch(gift, px, py) {
    const { paper, image } = gift;

    const ctx = paper.context;
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 3; i++) ctx.fillRect(px - 6 + i * 5, py - 4 + (i % 2) * 2, 3, 8);
    ctx.globalCompositeOperation = 'source-over';
    paper.refresh(); // avisa o Phaser que o desenho mudou
    playSfx(this.scene, 'scratch');

    if (this.scratched(ctx) >= GOAL) {
      gift.done = true;
      image.setVisible(false);
      playSfx(this.scene, 'rip');
      if (this.gifts.every((g) => g.done)) this.finish();
    }
  }

  scratched(ctx) {
    const { data } = ctx.getImageData(BOX.x, BOX.y, BOX.w, BOX.h);
    let clear = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] === 0) clear++;
    return clear / (BOX.w * BOX.h);
  }
}