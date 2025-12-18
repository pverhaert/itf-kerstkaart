# PLAN.md - 3D Christmas Card Project

## Context
Build a high-quality, production-ready 3D Christmas card website using Vite, Tailwind v4, and Canvas. The experience features a card that flips on hover, revealing a random holiday message, playing music, and triggering a snowfall effect.

**Assets Required:**
- `public/images/kaart_1.webp` through `kaart_6.webp`
- `public/mp3/Little_Drummer_Boy.mp3`
- `public/data/messages.json` (containing 20 holiday quotes in Dutch)

---

## 1. Setup & Foundation
- 
- [x] **Step 1.1:** Initialize Vite project (Vanilla JS).
- [x] **Step 1.2:** Install and configure Tailwind CSS v4.
- [x] **Step 1.3:** Create project folder structure (`public/data/messages.json`).
- [x] **Step 1.3:** Create 20 messages (in Dutch) and save the in `public/data/messages.json`.
- [x] **Step 1.4:** Define the "Warm Christmas" color palette in the Tailwind `@theme` block.

## 2. Data & Asset Management
- [x] **Step 2.1:** Create `public/data/messages.json` with 20 festive quotes.
- [x] **Step 2.2:** Implement a utility function to pick a random card image (1-6) and a random message from the JSON.
- [x] **Step 2.3:** Setup the Audio controller to preload `Little_Drummer_Boy.mp3`.

## 3. The 3D Card UI
- [x] **Step 3.1:** Create the HTML structure for the card container with `perspective` settings.
- [x] **Step 3.2:** Build the card "inner" div with `preserve-3d`.
- [x] **Step 3.3:** Style the **Front Face**: Display the random `kaart_x.webp`.
- [x] **Step 3.4:** Style the **Back Face**: Create a cozy parchment/paper look to display the random message.
- [x] **Step 3.5:** Implement the CSS `hover` transition (Y-axis rotation).
- [x] **Verification:** Test flip smoothness and ensure "Light Mode" aesthetics are consistent.

## 4. Canvas Snowfall System
- [x] **Step 4.1:** Create a `Snowflake` class in JavaScript to manage particle physics (wind, gravity, drift).
- [x] **Step 4.2:** Initialize a full-screen `<canvas>` element behind the card.
- [x] **Step 4.3:** Link the animation loop to the card's hover state (snow starts/intensifies when the card flips).
- [x] **Verification:** Ensure the canvas resizes correctly with the window and doesn't lag.

## 5. Interaction & Audio Logic
- [x] **Step 5.1:** Add Event Listeners for `mouseenter` and `mouseleave` on the card.
- [x] **Step 5.2:** Trigger Audio Play/Pause on hover (handle browser autoplay policies gracefully with a "Click to Unmute" or initial interaction if needed).
- [x] **Step 5.3:** Synchronize the snow intensity with the hover duration.

## 6. Final Polish & Deployment
- [x] **Step 6.1:** Add subtle "Merry Christmas" typography and warm background gradients.
- [x] **Step 6.2:** Optimize images and ensure the layout is responsive for mobile/tablet.
- [x] **Step 6.3:** Prepare `netlify.toml` or configuration for Netlify deployment.
- [x] **Verification:** Full end-to-end test of the "Hover -> Flip -> Music -> Snow" flow.

## 7. GitHub Repo
- [x] **Step 7.1:** Create a .gitignore file and commit the project files.
- [x] **Step 7.2:** Create a README.md file with a brief description of the project.
