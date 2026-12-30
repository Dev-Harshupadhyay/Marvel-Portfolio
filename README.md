# Harsh Upadhyay — Cinematic Portfolio

A superhero-film-inspired developer portfolio built with **Vite**, **React**, **TypeScript**, **Three.js**, and **Vanilla CSS**.

## Opening Sequence
1. **Act I — Comic Origin**: 6 custom graphic-novel panels matching Harsh Upadhyay's likeness with golden-light cross-dissolves and comic sound words (`CLACK!`, `THUD!`, `ZAP!`, `SHIP!`).
2. **Act II — Monitor Portal**: Over-the-shoulder comic shot with a transparent screen window — the camera glides straight through the glowing monitor into the live 3D scene.
3. **Act III — 3D Metal Title & Corridor**: Extruded brushed-silver **`HARSH`** cutout plate with glowing project panels lining the inside walls, paired with solid extruded **`PORTFOLIO`** letters on a `#D4121A` crimson backdrop. One smooth `CatmullRomCurve3` spline flight.
4. **Act IV — Hero Reveal**: Real studio cutout of Harsh Upadhyay enters from the left with drop shadow; the metallic `HARSH` mark docks to the top-left navbar, `PORTFOLIO` swings shut, and `FULL STACK WEB DEVELOPER` swings open in brushed metal.

## Controls
- **Skip intro** button (bottom right during playback)
- Press **`R`** anytime to replay the intro from frame 1
- Press **`Ctrl+K`** / **`Cmd+K`** to open the Command Palette
- Respects `prefers-reduced-motion`

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```

## Optional Real-Video Walk Upgrade
If you generate a 6-second green-screen `walk.mp4` using Google Flow, place it at `public/video/walk.mp4` and run:
```bash
python3 scripts/process_walk.py
```
