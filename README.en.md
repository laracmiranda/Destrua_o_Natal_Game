# <img width="32" height="32" alt="Game icon" src="./destrua-o-natal/public/assets/favicon.png" /> Destroy Christmas!

*Leia em [português](README.md).*

<p align="left">

![Phaser](https://img.shields.io/badge/Phaser-3.90-c8323c.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-c8323c.svg)
![Vite](https://img.shields.io/badge/Vite-7-c8323c.svg)
![Pixel Art](https://img.shields.io/badge/Pixel%20Art-2D-c8323c.svg)
![Status](https://img.shields.io/badge/Status-Complete-c8323c.svg)

A pixel art Christmas game (original title: *Destrua o Natal!*), made with love for the best time of the year! You play as a cat with a single goal: destroy Christmas without getting caught by your owner (me) 🐈🎄

> *Link to play online not available yet*

---

## 📸 Preview

**Synopsis:** Lara fell asleep on the couch, and the living room is all decorated for Christmas. Choose between **Eros** and **Gambá** and destroy everything before time runs out. But be careful: she might wake up!

### Main Menu
<img src="./docs/menu-en.png" alt="Main menu of the game" width="480"/>

### Gameplay
<img src="./docs/minigame-en.png" alt="Minigame about knocking down the tree ornaments" width="480"/>

---

## 🐾 Inspiration

The main characters are real! Eros and Gambá are my cats, and they inspired the game. 💜

| Eros | Gambá |
| :---: | :---: |
| <img src="./docs/eros.jpeg" alt="Photo of Eros, a white and brown cat wearing a red bow tie" width="220"/> | <img src="./docs/gamba.jpeg" alt="Photo of Gambá, a brown cat with an orange stripe on her face" width="220"/> |
| <img src="./docs/eros-pixel.png" alt="Eros in pixel art" width="128"/> | <img src="./docs/gamba-pixel.png" alt="Gambá in pixel art" width="128"/> |

---

## 🎮 How to Play

Complete all **4 tasks in a minute and a half**, in any order you like:

| Mess | Where to tap | What to do |
| ---- | ------------ | ---------- |
| 🎄 Tree | The tree | Tap the ornaments to knock them down |
| 🎁 Presents | The presents | Drag your finger to shred the paper |
| 💡 Lights | The plug | Trace the circles to tangle the wire |
| 🍞 French toast | The table | Tap repeatedly to take bites |

* See the **"!"**? Lara is about to wake up! Tap the **rug** to make the cat run back
* If she sees you off the rug, you lose
* If you go back before finishing, the task starts over

On a computer, use the mouse. On a phone, play in landscape mode.

---

## ✨ Features

* 2 playable cats: Eros and Gambá
* 4 minigames, each with a different gesture
* An owner who wakes up at random moments in every match
* 3 different endings: victory, caught in the act and time's up
* A room that changes as you make a mess
* Night lighting made with code
* Music and sound effects
* Available in Portuguese and English
* Full screen mode

---

## 🛠️ Technologies

* **Phaser 3** - Game engine
* **JavaScript (Vanilla)** - Game logic
* **Vite** - Development environment and build
* **HTML5 + CSS3** - Page and "rotate your phone" notice
* **Piskel** - Pixel art and animations

---

## 📦 Installation

You need **Node.js 20.19+** or **22.12+**.

1. Clone the repository

```bash
git clone https://github.com/laracmiranda/Destrua_o_Natal_Game.git
cd Destrua_o_Natal_Game/destrua-o-natal
```

2. Install the dependencies

```bash
npm install
```

3. Run it locally

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

To test on your phone, connect it to the same Wi-Fi and open the address shown next to `Network` in the terminal.

---

## 🧠 About the Project

Destroy Christmas! was developed with a focus on:

* Simple gameplay, with touch as the only control
* Game state management
* Frame-by-frame animations
* Adapting to different screens
* Code organization for 2D games

---

## 📂 Project Structure

```bash
destrua-o-natal/
├── public/
│   └── assets/        # Pixel art and sounds
├── src/
│   ├── audio/         # Music and sound effects
│   ├── minigames/     # The 4 tasks
│   ├── objects/       # Owner, glows and lighting
│   ├── scenes/        # Game screens
│   ├── systems/       # Random schedule for the owner waking up
│   ├── ui/            # Buttons, timer, modal and full screen
│   ├── constants.js   # Times, positions and colors
│   ├── i18n.js        # Portuguese and English texts
│   └── main.js        # Game entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 📃 License

Copyright (c) 2026 Lara Corsini

This project was developed for personal, creative and educational purposes. See the [full license](LICENSE.en.md).

---

> 🎄 *"CHAOS is the only option."*