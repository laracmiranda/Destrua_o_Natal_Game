import Phaser from 'phaser';
import './style.css';
import { GAME_WIDTH, GAME_HEIGHT } from './constants.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { SelectScene } from './scenes/SelectScene.js';
import { GameScene } from './scenes/GameScene.js';
import { EndScene } from './scenes/EndScene.js';
import { setupRotateScreen } from './ui/fullscreen.js';
import { setupScreenSize } from './ui/screenSize.js';

setupScreenSize();
setupRotateScreen();

const game = new Phaser.Game({
  type: Phaser.AUTO, 
  parent: 'game', 
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  pixelArt: true, 
  backgroundColor: '#1a1423',
  scale: {
    mode: Phaser.Scale.FIT, // cabe em qualquer tela, sem distorcer
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, PreloadScene, MenuScene, SelectScene, GameScene, EndScene],
});

if (import.meta.env.DEV) window.game = game;