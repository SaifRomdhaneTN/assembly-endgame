# 🕹️ Assembly Endgame — Programming-Themed Word Guessing Game

<p align="center">
  <strong>A React word-guessing game where every wrong guess brings the programming world closer to Assembly.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Fast-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Game-Hangman_Style-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Scrimba-Learning_Project-blueviolet?style=for-the-badge" />
</p>

---

## 🚀 About the Project

**Assembly Endgame** is a fun programming-themed word guessing game built with **React**.

It is inspired by Hangman, but with a developer twist:

> Guess the hidden word before too many programming languages disappear.
> Lose the game, and the programming world falls back to Assembly.

This project was created as part of the **Learn React** course on Scrimba and focuses on state management, conditional rendering, accessibility, and interactive UI behavior.

---

## 🎮 Game Concept

The player must guess a random word by clicking letters on an on-screen keyboard.

Each wrong guess eliminates one programming language.

The languages include:

* HTML
* CSS
* JavaScript
* React
* TypeScript
* Node.js
* Python
* Ruby
* Assembly

The final goal is simple:

```text
Guess the word in under 8 attempts.
```

---

## ✨ Main Features

### 🔤 Random Word Selection

Each new game starts with a randomly selected word from a word list.

---

### ⌨️ Interactive Keyboard

Players guess letters using an on-screen keyboard.

The keyboard gives instant visual feedback:

* Correct guesses
* Wrong guesses
* Disabled letters after selection

---

### 💀 Programming Language Elimination

Each wrong guess removes one programming language from the stack.

The game displays a farewell message when a language is lost.

Examples:

```text
Farewell, JavaScript
```

```text
Python bites the dust
```

---

### 🎉 Win / Lose States

The game displays a clear result when the player wins or loses.

Winning message:

```text
You win!
Well done!
```

Losing message:

```text
Game over!
You lose! Better start learning Assembly.
```

---

### 🎊 Confetti Celebration

When the player wins, the app celebrates with confetti.

---

### ♿ Accessibility Touches

The game includes accessibility-related text such as:

* Current word state
* Guess feedback
* Button labels
* Disabled states

---

## 🧱 Tech Stack

| Technology         | Role                              |
| ------------------ | --------------------------------- |
| **React 19**       | UI development                    |
| **Vite**           | Development server and build tool |
| **JavaScript**     | Main language                     |
| **clsx**           | Conditional class names           |
| **random-words**   | Word/randomization support        |
| **react-confetti** | Win celebration                   |
| **react-use**      | Window size detection             |
| **CSS**            | Styling and game layout           |

---

## 🧩 How It Works

```text
Random word is selected
        ↓
Player guesses letters
        ↓
Correct letters are revealed
        ↓
Wrong guesses eliminate languages
        ↓
Game ends when the word is guessed or attempts run out
```

---

## 📁 Project Structure

```text
assembly-endgame/
├── public/
├── src/
│   ├── App.jsx
│   ├── Languages.js
│   ├── utils.js
│   ├── words.js
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/SaifRomdhaneTN/assembly-endgame.git
cd assembly-endgame
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🖼️ Preview

Add screenshots here:

```text
public/screenshots/game-start.png
public/screenshots/wrong-guess.png
public/screenshots/win-screen.png
public/screenshots/game-over.png
```

Example:

```md
![Game Start](public/screenshots/game-start.png)
![Win Screen](public/screenshots/win-screen.png)
```

---

## 🧠 What I Learned

This project helped me practice:

* React state management
* Derived state
* Conditional rendering
* Dynamic class names with `clsx`
* Game logic
* Keyboard interaction
* Accessibility-friendly UI text
* Creating a polished mini-game experience

---

## 👨‍💻 Author

**Saif Eddine Romdhane**
Software Engineering Student
Tunisia

```text
Built as the final project of a Scrimba React learning section.
```

---
