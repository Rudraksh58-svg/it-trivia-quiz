# 🖥️ IT Trivia Quiz

A timed, interactive IT trivia quiz app built with React 19 + Vite — styled with a custom **"ops console" terminal-dashboard** theme. Tests knowledge across Networking, Security, Databases, Cloud, OS/CLI, and Programming.

## 🔗 Live Demo
[👉 View Live](https://YOUR_USERNAME.github.io/it-trivia-quiz/) <!-- Replace YOUR_USERNAME after deploying -->

## ✨ Features

- **Timed Questions** — 20 seconds per question; urgent flicker animation in the last 5s
- **Boot Sequence Intro** — typewriter terminal log animation on the start screen
- **Streak Tracking** — live streak badge displayed during an active run
- **Web Audio Sound Effects** — synthesized in-browser with the Web Audio API (no audio files — correct / wrong / tick / start / finish tones)
- **Local Leaderboard** — top 10 scores persisted in `localStorage`, displayed as a process-table-style ranking
- **Keyboard Shortcuts** — press `1`–`4` or `A`–`D` to answer, `Enter` to advance
- **Accessible & Responsive** — visible focus states, `prefers-reduced-motion` respected, scales to mobile

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite |
| Styling | Bootstrap 5 + CSS Custom Properties |
| Sound | Web Audio API (zero external assets) |
| Persistence | localStorage (custom `useLeaderboard` hook) |

## 📁 Project Structure

```
src/
  components/
    StartScreen.jsx     # Landing screen with leaderboard teaser
    QuizScreen.jsx      # Question loop with timer
    QuestionCard.jsx    # Single question + options
    ResultScreen.jsx    # Final score + leaderboard entry
    Leaderboard.jsx     # Top 10 scores table
    TitleBar.jsx        # Terminal-style top bar
    BootSequence.jsx    # Typewriter boot animation
    Icon.jsx            # Category icons
  data/
    questions.js        # 10-question bank (6 categories)
  hooks/
    useSound.js         # Web Audio API synthesized tones
    useLeaderboard.js   # localStorage leaderboard management
  styles/
    theme.css           # Design tokens (CSS custom properties)
    quiz.css            # Quiz screen styles
    result.css          # Result screen styles
    start.css           # Start screen styles
    leaderboard.css     # Leaderboard table styles
    animations.css      # Keyframe animations
```

## 🚀 Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/it-trivia-quiz.git
cd it-trivia-quiz

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build for Production

```bash
npm run build      # Output goes to dist/
npm run preview    # Preview the production build locally
```

## 🚢 Deploy to GitHub Pages

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys automatically on every push to `main`.

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or re-run the workflow from the **Actions** tab). The site will publish to `https://YOUR_USERNAME.github.io/it-trivia-quiz/`.

No extra config is needed — `vite.config.js` uses a relative `base: './'`, so the build works from any subpath.

## ✏️ Editing Questions

Open `src/data/questions.js`. Each question follows this shape:

```js
{
  id: 'unique-id',
  cat: 'Networking',       // Networking | Security | Databases | Cloud | OS/CLI | Programming
  q: 'Question text?',
  options: ['A', 'B', 'C', 'D'],
  answer: 0,               // index of the correct option (0-based)
  exp: 'Explanation shown after answering.',
}
```

The quiz length, progress bar, and timer all adapt automatically when you add or remove questions. `QUESTION_TIME` (seconds per question) is also in `questions.js`.

## 📄 License

MIT
