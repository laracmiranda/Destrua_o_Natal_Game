// Mede a parte visível da tela e passa o tamanho para o CSS (#game)
const page = document.documentElement;

function measure() {
  const view = window.visualViewport;
  const zoom = view?.scale ?? 1;

  // Medidas do aparelho: o jogo nunca pode ser maior que elas
  const shortSide = Math.min(screen.width, screen.height);
  const longSide = Math.max(screen.width, screen.height);
  const landscape = window.innerWidth > window.innerHeight;

  // Entre as medidas disponíveis, usa sempre a menor pra evitar cortar o jogo
  const width = Math.min(
    window.innerWidth,
    view ? view.width * zoom : Infinity,
    landscape ? longSide : shortSide,
  );
  const height = Math.min(
    window.innerHeight,
    view ? view.height * zoom : Infinity,
    landscape ? shortSide : longSide,
  );

  page.style.setProperty('--view-width', `${Math.floor(width)}px`);
  page.style.setProperty('--view-height', `${Math.floor(height)}px`);
  window.scrollTo(0, 0); // o iPhone pode deixar a página deslocada ao girar
}

// Mede agora e de novo logo depois, porque o iPhone demora a atualizar os valores
function measureAgain() {
  measure();
  for (const wait of [100, 400, 1000]) setTimeout(measure, wait);
}

export function setupScreenSize() {
  measureAgain();
  window.addEventListener('resize', measureAgain);
  window.addEventListener('orientationchange', measureAgain);
  window.addEventListener('pageshow', measureAgain); // voltou para o jogo
  document.addEventListener('fullscreenchange', measureAgain);
  window.visualViewport?.addEventListener('resize', measure);

  document.addEventListener('gesturestart', (event) => event.preventDefault());
}