import Phaser from 'phaser';
import './style.css';
import { GAME_WIDTH, GAME_HEIGHT } from './constants.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { SelectScene } from './scenes/SelectScene.js';
import { GameScene } from './scenes/GameScene.js';

new Phaser.Game({
  type: Phaser.AUTO, 
  parent: 'game', 
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  pixelArt: true, // amplia sem borrar os pixels
  backgroundColor: '#1a1423',
  scale: {
    mode: Phaser.Scale.FIT, // cabe em qualquer tela, sem distorcer
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },

  scene: [BootScene, PreloadScene, MenuScene, SelectScene, GameScene],
});