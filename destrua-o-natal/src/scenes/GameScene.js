// Tela principal
import Phaser from 'phaser';
import { P, FONT, ART_SCALE, LAYOUT, RULES, TASKS, TASK_ORDER, CAT_SPEED, hex } from '../constants.js';
import { addGoldGlow } from '../objects/goldGlow.js';
import { Owner } from '../objects/Owner.js';
import { Timer } from '../ui/Timer.js';
import { t } from '../i18n.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  // Zera a partida
  init(data) {
    this.catId = data.cat ?? 'eros';
    this.catKey = `cat-${this.catId}`;
    this.done = new Set(); // tarefas concluídas
    this.activeTask = null; // qual tarefa o gato foi fazer
    this.catState = 'home'; // home, going, working ou returning
    this.elapsed = 0; // tempo de partida
    this.over = false; 
  }

  create() {
    this.createRoom();
    this.createTasks();
    this.createCat();
    this.createTaskList();
    this.timer = new Timer(this);
  }

  update(time, delta) {
    if (this.over) return;
    this.elapsed += delta;
    this.timer.show(RULES.matchTime - this.elapsed);
    this.owner.tick(this.elapsed);

    if (this.owner.isLooking && this.catState !== 'home') this.lose('caught');
    else if (this.elapsed >= RULES.matchTime) this.lose('time');
  }

  // -- Cenário --
  // O que é criado depois aparece na frente do que veio antes
  createRoom() {
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE);
    this.owner = new Owner(this);
  }

  createTasks() {
    this.props = {};
    for (const id of TASK_ORDER) {
      const task = TASKS[id];
      addGoldGlow(this, task);
      this.props[id] = this.add.sprite(task.x, task.y, task.texture, 0).setOrigin(0).setScale(ART_SCALE);

      // Área de toque invisível para o mobile
      const { x, y, w, h } = task.zone;
      this.add
        .zone(x, y, w, h)
        .setOrigin(0)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.startTask(id));
    }
    this.props.tree.play('tree-lights');
  }

  // -- Gato --
  createCat() {
    this.add
      .image(LAYOUT.rug.x, LAYOUT.rug.y, 'rug')
      .setOrigin(0)
      .setScale(ART_SCALE)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.cancelTask());
    this.cat = this.add
      .sprite(LAYOUT.catHome.x, LAYOUT.catHome.y, this.catKey)
      .setOrigin(0.5, 1)
      .setScale(ART_SCALE)
      .play(`${this.catKey}-idle`);
  }

  runTo(x, y, onArrive) {
    this.tweens.killTweensOf(this.cat); // cancela a corrida anterior
    const distance = Phaser.Math.Distance.Between(this.cat.x, this.cat.y, x, y);
    this.cat.setFlipX(x < this.cat.x).play(`${this.catKey}-run`);
    this.tweens.add({
      targets: this.cat,
      x,
      y,
      duration: (distance / CAT_SPEED) * 1000,
      onComplete: onArrive,
    });
  }

  // -- Taks --
  startTask(id) {

    if (this.over || this.catState !== 'home' || this.done.has(id)) return;
    this.activeTask = id;
    this.catState = 'going';

    const { catSpot, catAnim } = TASKS[id];
    this.runTo(catSpot.x, catSpot.y, () => {
      this.catState = 'working';
      this.cat.setFlipX(catSpot.flip).play(`${this.catKey}-${catAnim}`);
      // PROVISÓRIO
      this.work = this.time.delayedCall(1800, () => this.finishTask());
    });
  }

  // Cancela a tarefa em andamento e retorna o gato para o tapete
  cancelTask() {
    if (this.over || (this.catState !== 'going' && this.catState !== 'working')) return;
    this.work?.remove(); // cancela a espera, se já começou
    this.goHome();
  }

  finishTask() {
    this.done.add(this.activeTask);
    this.updateProps();
    this.updateTaskList();
    this.cameras.main.shake(140, 0.006);

    if (this.done.size === TASK_ORDER.length) this.win();
    this.goHome();
  }

  goHome() {
    this.catState = 'returning';
    this.runTo(LAYOUT.catHome.x, LAYOUT.catHome.y, () => {
      this.catState = 'home'; // de volta ao tapete, a salvo
      this.activeTask = null;
      this.cat.setFlipX(false).play(`${this.catKey}-idle`);
    });
  }

  // -- Final da Partida --

  win() {
    this.over = true; // para o relógio
    this.time.delayedCall(1500, () => this.showEnd('win'));
  }

  lose(result) {
    this.over = true;
    // Congela o gato onde ele está
    this.work?.remove();
    this.tweens.killTweensOf(this.cat);
    this.cat.stop();
    if (result === 'caught') this.cameras.main.flash(250, 200, 50, 60); // clarão vermelho
    this.time.delayedCall(1200, () => this.showEnd(result));
  }

  showEnd(result) {
    this.scene.start('End', { result, cat: this.catId });
  }

  // Atualiza os objetos de acordo com as tasks concluídas
  updateProps() {
    const { tree, gifts, lights, rabanada } = this.props;
    gifts.setFrame(this.done.has('gifts') ? 1 : 0);
    lights.setFrame(this.done.has('lights') ? 1 : 0);
    rabanada.setFrame(this.done.has('rabanada') ? 1 : 0);

    // A árvore depende de 2 tasks
    const broken = this.done.has('tree');
    if (this.done.has('lights')) tree.stop().setFrame(broken ? 5 : 2);
    else tree.play(broken ? 'tree-lights-broken' : 'tree-lights', true);
  }

  // -- Lista de Tarefas --
  createTaskList() {
    this.add.rectangle(634, 6, 126, 78, P.outline, 0.8).setOrigin(1, 0);
    this.taskTexts = {};
    TASK_ORDER.forEach((id, i) => {
      this.taskTexts[id] = this.add.text(516, 11 + i * 17, '', {
        fontFamily: FONT,
        fontSize: '13px',
        fontStyle: 'bold',
      });
    });
    this.updateTaskList();
  }

  updateTaskList() {
    for (const id of TASK_ORDER) {
      const done = this.done.has(id);
      this.taskTexts[id]
        .setText(`${done ? '■' : '□'} ${t(`task.${id}.name`)}`)
        .setColor(hex(done ? P.gold : P.cream));
    }
  }
}