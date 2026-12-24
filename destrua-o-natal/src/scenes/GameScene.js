// A cena principal: monta a sala, recebe os toques e move o gato.
import Phaser from 'phaser';
import { P, FONT, ART_SCALE, LAYOUT, RULES, TASKS, TASK_ORDER, CAT_SPEED, hex } from '../constants.js';
import { addGoldGlow } from '../objects/goldGlow.js';
import { addMoonlight, addNight } from '../objects/nightLight.js';
import { Owner } from '../objects/Owner.js';
import { createSoundButton } from '../ui/SoundButton.js';
import { Timer } from '../ui/Timer.js';
import { TaskModal } from '../ui/TaskModal.js';
import { MINIGAMES } from '../minigames/index.js';
import { t } from '../i18n.js';
import { playSfx, startMusic, stopMusic } from '../audio/sfx.js';
import { closeIris } from '../ui/iris.js';
import { createFullscreenButton } from '../ui/fullscreen.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  // init roda toda vez que a cena começa: aqui zeramos a partida.
  init(data) {
    this.catId = data.cat ?? 'eros';
    this.catKey = `cat-${this.catId}`;
    this.done = new Set(); // tarefas concluídas
    this.activeTask = null; // qual tarefa o gato foi fazer
    this.catState = 'home'; // home, going, working ou returning
    this.elapsed = 0; // tempo de partida, em milissegundos
    this.over = false; // a partida acabou?
    this.modal = null; // janelinha aberta (null = nenhuma)
  }

  create() {
    startMusic(this); 
    this.createRoom();
    this.createTasks();
    this.treeGlow = addNight(this);
    this.createCat();
    this.createTaskList();
    this.timer = new Timer(this);
    createSoundButton(this, 104, 22);
    createFullscreenButton(this, 142, 22);
  }

  // Roda umas 60 vezes por segundo. delta = tempo desde o último quadro.
  update(time, delta) {
    this.treeGlow.setFrame(this.props.tree.frame.name); // brilho = lâmpadas
    this.shadow.setPosition(this.cat.x, this.cat.y - 2);
    if (this.over) return;
    this.elapsed += delta;
    this.timer.show(RULES.matchTime - this.elapsed);
    this.owner.tick(this.elapsed);

    // As duas formas de perder.
    if (this.owner.isLooking && this.catState !== 'home') this.lose('caught');
    else if (this.elapsed >= RULES.matchTime) this.lose('time');
  }

  // ---------------------------------------------------------- cenário
  // O que é criado depois aparece na frente do que veio antes.
  createRoom() {
    this.add.image(0, 0, 'room').setOrigin(0).setScale(ART_SCALE);
    addMoonlight(this);
    this.owner = new Owner(this);
  }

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

  // ---------------------------------------------------------- gato
  createCat() {
    // Tocar no tapete faz o gato desistir e voltar correndo.
    this.add
      .image(LAYOUT.rug.x, LAYOUT.rug.y, 'rug')
      .setOrigin(0)
      .setScale(ART_SCALE)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.cancelTask());
    this.shadow = this.add.rectangle(0, 0, 66, 4, P.outline, 0.35);
    this.cat = this.add
      .sprite(LAYOUT.catHome.x, LAYOUT.catHome.y, this.catKey)
      .setOrigin(0.5, 1)
      .setScale(ART_SCALE)
      .play(`${this.catKey}-idle`);
  }

  /** Corre até (x, y) e, quando chega, chama onArrive. */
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

  // ---------------------------------------------------------- tarefas
  startTask(id) {
    // Ignora o toque se a partida acabou, se o gato está ocupado ou se a
    // tarefa já foi feita.
    if (this.over || this.catState !== 'home' || this.done.has(id)) return;
    this.activeTask = id;
    this.catState = 'going';

    const { catSpot, catAnim } = TASKS[id];
    this.runTo(catSpot.x, catSpot.y, () => {
      this.catState = 'working';
      this.cat.setFlipX(catSpot.flip).play(`${this.catKey}-${catAnim}`);
      this.openModal(id);
    });
  }

  openModal(id) {
    this.modal = new TaskModal(this, {
      title: t(`task.${id}.title`),
      Minigame: MINIGAMES[id],
      onFinish: () => this.finishTask(),
      onClose: () => this.cancelTask(),
    });

    // Só a rabanada avisa mordidas: o gato da sala come junto.
    // Os quadros 21 a 26 vão da fatia inteira até o gato satisfeito.
    this.modal.minigame.on('bite', (bites) => {
      const step = Math.floor(((bites - 1) / MINIGAMES.rabanada.totalTaps) * 6);
      this.cat.stop().setFrame(21 + step);
    });
  }

  closeModal() {
    this.modal?.destroy();
    this.modal = null;
  }

  /** Desiste da tarefa: o gato volta e o progresso se perde. */
  cancelTask() {
    if (this.over || (this.catState !== 'going' && this.catState !== 'working')) return;
    if (this.modal?.minigame.completed) return; // já conseguiu, só falta fechar
    this.closeModal();
    this.goHome();
  }

  finishTask() {
    this.closeModal();
    this.done.add(this.activeTask);
    this.updateProps();
    this.updateTaskList();
    this.cameras.main.shake(140, 0.006);
    playSfx(this, 'done');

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

  // ---------------------------------------------------------- fim da partida
  win() {
    this.over = true; // para o relógio: a Lara não pega mais o gato
    stopMusic(this);
    this.time.delayedCall(1500, () => this.showEnd('win'));
  }

  lose(result) {
    this.over = true;
    stopMusic(this);
    this.closeModal();
    // Congela o gato onde ele está.
    this.tweens.killTweensOf(this.cat);
    this.cat.stop();
    if (result === 'caught') this.cameras.main.flash(250, 200, 50, 60); // clarão vermelho
    this.time.delayedCall(1200, () => this.showEnd(result));
  }

  /** Fecha o círculo no rosto da Lara e só depois troca de cena. */
  showEnd(result) {
    const face = LAYOUT.ownerFace[this.owner.state];
    closeIris(this, face, () => this.scene.start('End', { result, cat: this.catId }));
  }

  /** Mostra o estrago: escolhe o quadro certo de cada objeto. */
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

  // ---------------------------------------------------------- lista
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