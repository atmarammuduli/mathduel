# ⚔️ Math Duel ⚔️

A 3D math battle game where you solve problems to defeat enemies.

## Features
- **3D Graphics:** Blocky stickman fighters in a vibrant 3D arena.
- **NCERT Curriculum:** Standards 1 to 12 with various subjects and topics.
- **Dynamic Combat:** Smooth animations and effects.
- **Offline Support:** Works even when opened directly from the filesystem (embedded fallback).

## How to Run

### Option 1: Local Server (Recommended)
Running a local server ensures that the game can load external data files like `questions.csv` for easy customization.

1. Open your terminal in the game folder.
2. Run one of the following commands:
   - **Python 3:** `python3 -m http.server`
   - **Node.js (http-server):** `npx http-server`
3. Open your browser and go to `http://localhost:8000` (or the port specified).

### Option 2: Direct Open
You can simply double-click `index.html` to play.
- Note: Due to browser security (CORS), it may fail to load the external `questions.csv` file.
- The game includes an **embedded fallback** in `script.js`, so all 12 Standards will still work!

## Customizing Questions
You can edit `questions.csv` using a text editor or Excel. The format is:
`standard|subject|topic|question|answer|choices|difficulty`

- Use `|` as the column separator.
- Use `::` to separate answer choices.
- Difficulty is a scale of 1 to 5 (affects jump height during attacks!).

To regenerate the entire question bank, run:
`python3 generate_questions.py`
