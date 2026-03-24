# Drum Kit Web Page

A simple JavaScript-based drum kit with clickable buttons and keyboard control, built as a practice project in HTML, CSS, and JavaScript.

## 🎯 Overview

- `index.html`: page layout and button matrix.
- `styles.css`: visual styles, button designs, and pressed animation.
- `index.js`: event capture and audio playback logic.
- `sounds/`: sound file assets (`tom-1.mp3`, `tom-2.mp3`, `tom-3.mp3`, `tom-4.mp3`, `snare.mp3`, `crash.mp3`, `kick-bass.mp3`).
- `images/`: optional drum icon graphics used as button backgrounds.

## ▶️ How it works

- Click any drum button (`w`, `a`, `s`, `d`, `j`, `k`, `l`) to play the corresponding drum sound.
- Press any of those keys on the keyboard to play sound and trigger a short button animation.
- `buttonAnimation` toggles `.pressed` class for 100ms.

## 🕹️ Controls

- `w` → tom-1
- `a` → tom-2
- `s` → tom-3
- `d` → tom-4
- `j` → snare
- `k` → crash
- `l` → kick bass

## 🛠️ Run locally

1. Clone or copy the folder:

   ```bash
   git clone <repo-url>
   cd "Self_made_projects/HTML:JS/Drum Kit Web page"
   ```

2. Open in browser:
   - Double-click `index.html`, or
   - `open index.html` (macOS), or
   - use a local server:

   ```bash
   python3 -m http.server 8000
   open http://localhost:8000
   ```

## 🧩 Suggested enhancements

- Add volume control.
- Add a `mousedown` effect while holding buttons.
- Add a beat-record/playback mode.
- Add a mobile touch-friendly UI.

## 📝 Notes

- This is a try out project from a front-end course to brush up skills.
- Ensure the `sounds/` directory is present and accessible to play audio.
