// Tela cheia
import { P } from '../constants.js';
import { t } from '../i18n.js';

const page = document.documentElement; // a página inteira

// O jogo foi aberto pelo ícone da Tela de Início? Então já está sem as barras do navegador
const installed =
  navigator.standalone === true ||
  window.matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;

// O navegador permite tela cheia?
export const canFullscreen = () =>
  !installed && Boolean(page.requestFullscreen && document.fullscreenEnabled);

const isFullscreen = () => Boolean(document.fullscreenElement);

// Só funciona logo depois de um toque
export async function enterFullscreen() {
  if (!canFullscreen() || isFullscreen()) return;
  try {
    await page.requestFullscreen({ navigationUI: 'hide' });
    await screen.orientation.lock('landscape'); // deita a tela
  } catch {
    // Se o navegador não deixar, o jogo continua normalmente
  }
}

// Botão pro fullscreen
export function createFullscreenButton(scene, x, y) {
  if (!canFullscreen()) return;
  const bg = scene.add.rectangle(x, y, 32, 32, P.outline, 0.8).setInteractive({ useHandCursor: true });

  const icon = scene.add.graphics().fillStyle(P.gold);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      icon.fillRect(x + (sx < 0 ? -9 : 2), y + (sy < 0 ? -9 : 7), 7, 2);
      icon.fillRect(x + (sx < 0 ? -9 : 7), y + (sy < 0 ? -9 : 2), 2, 7);
    }
  }

  bg.on('pointerup', () => {
    if (isFullscreen()) document.exitFullscreen();
    else enterFullscreen();
  });
}

// Aviso "gire o celular"
export function setupRotateScreen() {
  const screenEl = document.getElementById('rotate');
  const tip = document.getElementById('rotate-tip');
  const isIPhone = /iPhone/.test(navigator.userAgent);

  // O toque no aviso não pode chegar aos botões do jogo, que estão atrás dele
  for (const type of ['mousedown', 'mouseup', 'touchstart', 'touchend']) {
    screenEl.addEventListener(type, (event) => event.stopPropagation(), { passive: true });
  }

  if (canFullscreen()) {
    // Só o botão abre a tela cheia. Quem preferir, apenas gira o celular
    tip.textContent = t('rotate.tap');
    tip.classList.add('button');
    tip.addEventListener('click', enterFullscreen);
  } else if (isIPhone && !installed) {
    tip.textContent = t('rotate.iphone');
  }
}