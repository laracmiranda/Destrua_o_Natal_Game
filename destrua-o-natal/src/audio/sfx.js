// Sons e efeitos sonoros
import Phaser from 'phaser';

const SOUNDS = {
  click: 0.5, // botões
  warn: 0.7, // aviso "!" da Lara
  tick: 0.6, // contagem dos 10 segundos finais
  knock: 0.6, // tocar no enfeite
  bells: 0.5, // enfeite caindo
  glass: 0.5, // bola quebrando
  scratch: 0.35, // raspar o presente
  rip: 0.8, // presente rasgado
  tangle: 0.6, // pisca-pisca enrolado
  bite: 0.7, // mordida na rabanada
  done: 0.6, // tarefa concluída
  win: 0.7, // tela de vitória
  lose: 0.8, // as duas telas de derrota
  music: 0.3, // música de fundo 
};

const LONG = ['win', 'music'];

const VARIED = ['knock', 'bells', 'glass', 'scratch', 'bite'];

const MIN_GAP = 90; // o mesmo som não repete antes disto 
const lastPlayed = {}; // quando cada som tocou pela última vez

// Carrega todos os sons. Chamado na tela de loading
export function loadSounds(scene) {
  for (const name of Object.keys(SOUNDS)) {
    const type = LONG.includes(name) ? 'mp3' : 'wav';
    scene.load.audio(name, `sounds/${name}.${type}`);
  }
}

export function playSfx(scene, name) {
  // O navegador só libera o som depois do primeiro toque na tela.
  if (scene.sound.locked) return;

  // Enquanto o miado não chega, a escolha do gato usa o som de botão
  const key = scene.cache.audio.exists(name) ? name : 'click';
  if (!scene.cache.audio.exists(key)) return;

  const now = performance.now();
  if (now - (lastPlayed[key] ?? -MIN_GAP) < MIN_GAP) return;
  lastPlayed[key] = now;

  scene.sound.play(key, {
    volume: SOUNDS[key] ?? 1, // os miados não estão na lista: volume cheio
    detune: VARIED.includes(key) ? Phaser.Math.Between(-150, 150) : 0,
  });
}

// Começa a música de fundo. Se ela já está tocando, continua de onde está
export function startMusic(scene) {
  scene.sound.stopByKey('win');
  scene.sound.stopByKey('lose');

  if (!scene.cache.audio.exists('music')) return;
  const music =
    scene.sound.get('music') ?? scene.sound.add('music', { loop: true, volume: SOUNDS.music });
  if (!music.isPlaying) music.play();
}

// Para a música. Chamado quando a partida acaba
export function stopMusic(scene) {
  scene.sound.stopByKey('music');
}