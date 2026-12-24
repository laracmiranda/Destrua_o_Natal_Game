# <img width="32" height="32" alt="Ícone do jogo" src="./destrua-o-natal/public/assets/favicon.png" /> Destrua o Natal!

*Read this in [English](README.en.md).*

<p align="left">

![Phaser](https://img.shields.io/badge/Phaser-3.90-c8323c.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-c8323c.svg)
![Vite](https://img.shields.io/badge/Vite-7-c8323c.svg)
![Pixel Art](https://img.shields.io/badge/Pixel%20Art-2D-c8323c.svg)
![Status](https://img.shields.io/badge/Status-Concluído-c8323c.svg)

Jogo de Natal em pixel art, feito com carinho para a melhor época do ano! Nele, você é um gato com um só objetivo: destruir o Natal sem ser pego pela dona (eu) 🐈🎄

> *Link para jogar online ainda não disponível*

---

## 📸 Preview

**Sinopse:** A Lara dormiu no sofá, e a sala está toda decorada para o Natal. Escolha entre **Eros** e **Gambá** e destrua tudo antes que o tempo acabe. Mas cuidado: ela pode acordar!

### Tela Inicial
<img src="./docs/menu.png" alt="Tela inicial do jogo" width="480"/>

### Gameplay
<img src="./docs/minigame.png" alt="Minigame de derrubar os enfeites da árvore" width="480"/>


---

## 🐾 Inspirações

Os protagonistas existem de verdade! Eros e Gambá são os meus gatinhos, e foram eles que inspiraram o jogo. 💜

| Eros | Gambá |
| :---: | :---: |
| <img src="./docs/eros.jpeg" alt="Foto do Eros, gato branco e marrom de gravata vermelha" width="220"/> | <img src="./docs/gamba.jpeg" alt="Foto da Gambá, gata marrom com uma faixa laranja no rosto" width="220"/> |
| <img src="./docs/eros-pixel.png" alt="Eros em pixel art" width="128"/> | <img src="./docs/gamba-pixel.png" alt="Gambá em pixel art" width="128"/> |

---

## 🎮 Como Jogar

Complete as **4 tarefas em 1 minuto e meio**, na ordem que quiser:

| Bagunça | Onde tocar | O que fazer |
| ------- | ---------- | ----------- |
| 🎄 Árvore | Na árvore | Toque nos enfeites para derrubar |
| 🎁 Presentes | Nos presentes | Arraste o dedo para rasgar o papel |
| 💡 Pisca-pisca | Na tomada | Contorne os círculos para enrolar o fio |
| 🍞 Rabanada | Na mesa | Toque várias vezes para morder |

* Apareceu o **"!"**? A Lara vai acordar! Toque no **tapete** para o gato voltar correndo
* Se ela te vir fora do tapete, você perde
* Se voltar antes de terminar, a tarefa recomeça

No computador, use o mouse. No celular, jogue com a tela deitada.

---

## ✨ Funcionalidades

* 2 gatos jogáveis: Eros e Gambá
* 4 minigames, cada um com um gesto diferente
* Dona que acorda em momentos sorteados a cada partida
* 3 finais diferentes: vitória, pego no flagra e tempo esgotado
* Cenário que muda conforme a bagunça
* Iluminação noturna feita por código
* Trilha sonora e efeitos sonoros
* Disponível em português e inglês
* Modo tela cheia

---

## 🛠️ Tecnologias

* **Phaser 3** - Motor do jogo
* **JavaScript (Vanilla)** - Lógica do jogo
* **Vite** - Ambiente de desenvolvimento e build
* **HTML5 + CSS3** - Página e aviso de girar o celular
* **Piskel** - Pixel art e animações

---

## 📦 Instalação

É preciso ter o **Node.js 20.19+** ou **22.12+**.

1. Clone o repositório

```bash
git clone https://github.com/laracmiranda/Destrua_o_Natal_Game.git
cd Destrua_o_Natal_Game/destrua-o-natal
```

2. Instale as dependências

```bash
npm install
```

3. Rode localmente

```bash
npm run dev
```

4. Build para produção

```bash
npm run build
```

Para testar no celular, conecte-o no mesmo Wi-Fi e abra o endereço que aparece em `Network` no terminal.

---

## 🧠 Sobre o Projeto

Destrua o Natal! foi desenvolvido com foco em:

* Jogabilidade simples, com toque como único controle
* Controle de estados do jogo
* Animações frame-by-frame
* Adaptação para diferentes telas
* Organização de código para jogos 2D

---

## 📂 Estrutura do Projeto

```bash
destrua-o-natal/
├── public/
│   └── assets/        # Pixel art e sons
├── src/
│   ├── audio/         # Música e efeitos sonoros
│   ├── minigames/     # As 4 tarefas
│   ├── objects/       # Dona, brilhos e iluminação
│   ├── scenes/        # Telas do jogo
│   ├── systems/       # Sorteio de quando a dona acorda
│   ├── ui/            # Botões, cronômetro, modal e tela cheia
│   ├── constants.js   # Tempos, posições e cores
│   ├── i18n.js        # Textos em português e inglês
│   └── main.js        # Início do jogo
├── index.html
├── package.json
└── vite.config.js
```

---

## 📃 Licença

Copyright (c) 2026 Lara Corsini

Este projeto foi desenvolvido para fins pessoais, criativos e educacionais. Veja a [licença completa](LICENSE.md).

---

> 🎄 *"A única opção é o CAOS."*
