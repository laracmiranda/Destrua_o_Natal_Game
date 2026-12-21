// Cena principal do jogo
import Phaser from 'phaser';
import { P, FONT, ART_SCALE, LAYOUT, TASKS, TASK_ORDER, CAT_SPEED, hex } from '../constants.js';
import { addGoldGlow } from '../objects/goldGlow.js';
import { t } from '../i18n.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  // init roda toda vez que a cena começa
  init(data) {
    this.catKey = `cat-${data.cat ?? 'eros'}`;
    this.done = new Set(); // tarefas concluídas
    this.activeTask = null; // tarefa em andamento (null = gato no tapete)
  }

  create() {
    this.createRoom();
    this.createTasks();
    this.createCat();
    this.createTaskList();
  }

  // -- CENÁRIO --

  // Cria a sala e a dona dormindo no sofá
  createRoom() {
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE);
    this.add.sprite(LAYOUT.owner.x, LAYOUT.owner.y, 'owner').setOrigin(0).play('owner-sleep');
  }

  // Cria os objetos de interação do jogo
  createTasks() {
    this.props = {};
    for (const id of TASK_ORDER) {
      const task = TASKS[id];
      addGoldGlow(this, task);
      this.props[id] = this.add.sprite(task.x, task.y, task.texture, 0).setOrigin(0).setScale(ART_SCALE);

      // Área de toque invisível, maior que o desenho.
      const { x, y, w, h } = task.zone;
      this.add
        .zone(x, y, w, h)
        .setOrigin(0)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.startTask(id));
    }
    this.props.tree.play('tree-lights');
  }

  // -- GATOS --

  // Cria o gato na posição inicial no tapete
  createCat() {
    this.add.image(LAYOUT.rug.x, LAYOUT.rug.y, 'rug').setOrigin(0).setScale(ART_SCALE);
    this.cat = this.add
      .sprite(LAYOUT.catHome.x, LAYOUT.catHome.y, this.catKey)
      .setOrigin(0.5, 1)
      .setScale(ART_SCALE)
      .play(`${this.catKey}-idle`);
  }

  // Faz o gato correr até a posição (x, y) e chama onArrive quando chegar
  runTo(x, y, onArrive) {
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

  // -- TASKS --

  // Começa uma task
  startTask(id) {
    // Ignora o toque se o gato está ocupado ou se a tarefa já acabou.
    if (this.activeTask || this.done.has(id)) return;
    this.activeTask = id;

    const { catSpot, catAnim } = TASKS[id];
    this.runTo(catSpot.x, catSpot.y, () => {
      this.cat.setFlipX(catSpot.flip).play(`${this.catKey}-${catAnim}`);
      // PROVISÓRIO: no Dia 2, o modal do minigame abre aqui.
      this.time.delayedCall(1800, () => this.finishTask());
    });
  }

  // Termina a task atual
  finishTask() {
    this.done.add(this.activeTask);
    this.updateProps();
    this.updateTaskList();
    this.cameras.main.shake(140, 0.006);

    // Volta o gato para o tapete
    this.runTo(LAYOUT.catHome.x, LAYOUT.catHome.y, () => {
      this.activeTask = null; // de volta ao tapete
      this.cat.setFlipX(false).play(`${this.catKey}-idle`);
    });
  }

  // Atualiza os sprites dos objetos de acordo com as tarefas concluídas
  updateProps() {
    const { tree, gifts, lights, rabanada } = this.props;
    gifts.setFrame(this.done.has('gifts') ? 1 : 0);
    lights.setFrame(this.done.has('lights') ? 1 : 0);
    rabanada.setFrame(this.done.has('rabanada') ? 1 : 0);

    // A árvore depende de duas tarefas: enfeites e pisca-pisca.
    const broken = this.done.has('tree');
    if (this.done.has('lights')) tree.stop().setFrame(broken ? 5 : 2);
    else tree.play(broken ? 'tree-lights-broken' : 'tree-lights', true);
  }

  // -- LISTA --

  // Cria a lista de tarefas no canto superior direito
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

  // Atualiza a lista conforme as tarefas vão sendo concluídas
  updateTaskList() {
    for (const id of TASK_ORDER) {
      const done = this.done.has(id);
      this.taskTexts[id]
        .setText(`${done ? '■' : '□'} ${t(`task.${id}.name`)}`)
        .setColor(hex(done ? P.gold : P.cream));
    }
  }
}