// MiniGame do pisca-pisca
// O jogador embola o pisca-pisca preenchendo o círculo com o dedo. Quando todos os círculos estiverem embolados, a tarefa é concluída
import { Minigame } from './Minigame.js';
import { P } from '../constants.js';
import { playSfx } from '../audio/sfx.js';

const LOOPS = [22, 61, 100]; // centro de cada círculo, na horizontal
const CENTER_Y = 30;
const RADIUS_X = 14;
const RADIUS_Y = 17;
const POINTS = 40; // pontos em cada círculo
const NEEDED = 32; // 80% de preenchimento para a tarefa ser concluída
const TOUCH_RADIUS = 6;
const WIRE_Y = 47; // altura do fio esticado

const BULBS_OFF = 4; // os quadros 4 a 7 são as lâmpadas apagadas
const BULBS_STRAIGHT = [[-20, 48], [-8, 48], [4, 48], [14, 48]];
const BULBS_TANGLED = [[-14, 21], [3, 16], [-4, 35], [7, 30]];

export class LightsGame extends Minigame {
  static background = 2;

  constructor(scene) {
    super(scene);
    this.addWire([[0, WIRE_Y], ...LOOPS.flatMap((x) => [[x - 12, 48], [x, WIRE_Y], [x + 12, 48]]), [122, WIRE_Y]]);

    this.loops = LOOPS.map((x, n) => ({
      x,
      n,
      points: this.circle(x),
      graphics: this.addGraphics(),
      bulbs: BULBS_STRAIGHT.map(([dx, y], i) => this.put(x + dx, y, 'bulb', (i + n) % 4)),
      done: false,
    }));

    // O pontilhado pisca para chamar a atenção.
    this.blink = false;
    this.redraw();
    this.blinkTimer = scene.time.addEvent({
      delay: 300,
      loop: true,
      callback: () => {
        this.blink = !this.blink;
        this.redraw();
      },
    });
  }

  circle(x) {
    return Array.from({ length: POINTS }, (_, i) => {
      const angle = Math.PI / 2 + (i / POINTS) * Math.PI * 2;
      return { x: x + Math.cos(angle) * RADIUS_X, y: CENTER_Y + Math.sin(angle) * RADIUS_Y, on: false };
    });
  }

  touch(x, y) {
    let changed = false;
    for (const loop of this.loops) {
      if (loop.done) continue;
      for (const point of loop.points) {
        if (point.on || Math.hypot(point.x - x, point.y - y) >= TOUCH_RADIUS) continue;
        point.on = true;
        changed = true;
      }
      if (loop.points.filter((p) => p.on).length >= NEEDED) this.tangle(loop);
    }
    if (changed) this.redraw();
    if (this.loops.every((loop) => loop.done)) this.finish();
  }

  tangle(loop) {
    loop.done = true;
    playSfx(this.scene, 'tangle');
    const knot = Array.from({ length: 70 }, (_, i) => {
      const a = i * 0.62;
      return [
        loop.x + Math.cos(a) * (5 + ((i * 7) % 10)),
        CENTER_Y + Math.sin(a * 1.13) * (5 + ((i * 5) % 10)),
      ];
    });
    this.addWire(knot);
    loop.bulbs.forEach((bulb, i) => {
      const [dx, y] = BULBS_TANGLED[i];
      bulb.setPosition(loop.x + dx, y).setFrame(((i + loop.n) % 4) + BULBS_OFF);
      this.bringToTop(bulb); // na frente do fio
    });
  }

  redraw() {
    for (const { graphics, points, done } of this.loops) {
      graphics.clear();
      if (done) continue;
      const dot = (p, color, size) =>
        graphics.fillStyle(color).fillRect(Math.round(p.x), Math.round(p.y), size, size);
      points.forEach((p, i) => {
        if (p.on) {
          dot(p, P.outline, 3);
          dot(p, P.green, 2);
        } else if (i % 3 === 0) {
          dot(p, this.blink ? P.gold : P.cream, 2);
        }
      });
    }
  }

  addGraphics() {
    const graphics = this.scene.make.graphics({}, false);
    this.add(graphics);
    return graphics;
  }

  addWire(points) {
    const pixels = new Set(); // Set: o mesmo pixel não é pintado duas vezes
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1];
      const [x2, y2] = points[i];
      const steps = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)));
      for (let s = 0; s <= steps; s++) {
        const x = Math.round(x1 + ((x2 - x1) * s) / steps);
        const y = Math.round(y1 + ((y2 - y1) * s) / steps);
        pixels.add(`${x},${y}`);
      }
    }
    const graphics = this.addGraphics();
    const paint = (color, size) => {
      graphics.fillStyle(color);
      for (const pixel of pixels) {
        const [x, y] = pixel.split(',').map(Number);
        graphics.fillRect(x, y, size, size);
      }
    };
    paint(P.outline, 2); // contorno primeiro
    paint(P.green, 1); // verde por cima
  }

  destroy(fromScene) {
    this.blinkTimer.remove();
    super.destroy(fromScene);
  }
}