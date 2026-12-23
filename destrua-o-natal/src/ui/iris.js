// Círculo que se fecha no rosto da dona
import { P, GAME_WIDTH, GAME_HEIGHT, IRIS } from '../constants.js';

export function closeIris(scene, { x, y }, onClosed) {
  const black = scene.add.graphics().setDepth(100); // na frente de tudo
  const hole = { radius: IRIS.start }; // o "buraco" por onde ainda se vê a sala

  // Pinta de preto tudo o que está fora do círculo
  const draw = () => {
    const size = IRIS.pixel;
    black.clear().fillStyle(P.outline, 1);
    for (let top = 0; top < GAME_HEIGHT; top += size) {
      const dy = top + size / 2 - y;
      const inside = hole.radius ** 2 - dy ** 2;
      if (inside <= 0) {
        black.fillRect(0, top, GAME_WIDTH, size); // faixa toda preta
        continue;
      }
      const half = Math.round(Math.sqrt(inside) / size) * size;
      const left = Math.max(0, x - half);
      const right = Math.min(GAME_WIDTH, x + half);
      black.fillRect(0, top, left, size);
      black.fillRect(right, top, GAME_WIDTH - right, size);
    }
  };
  draw();

  scene.tweens.chain({
    targets: hole,
    tweens: [
      // Fecha até sobrar só o rosto
      { radius: IRIS.face, duration: IRIS.closeTime, ease: 'Sine.easeInOut', onUpdate: draw },
      // Espera um pouco no rosto e fecha de vez
      { radius: 0, delay: IRIS.holdTime, duration: IRIS.endTime, ease: 'Sine.easeIn', onUpdate: draw },
    ],
    onComplete: () => {
      draw();
      scene.time.delayedCall(IRIS.blackTime, onClosed);
    },
  });
}