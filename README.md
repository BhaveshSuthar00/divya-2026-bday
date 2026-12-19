# Happy Birthday, Divya Suthar — Next.js Mini-Site

A mobile-first, birthday-themed interactive story built with **Next.js (App Router)** and ready to deploy on **Vercel**.

## What's Included
- **Passcode Lock Screen** (default passcode: `2012` for 20 Dec — editable in `src/data/content.js`)
- **3D Wax-Seal Birthday Envelope** + typewriter birthday letter with cute stickers
- **Floating Music Player** (`public/song.mp3`)
- **Birthday Hero** with letter-by-letter animation, 20 Dec badge & scroll parallax
- **Our Story Timeline** with scroll-drawing gold line & developing Polaroids with tape/stickers
- **"Open When…" Mini-Envelopes** with cute corner stickers & typewriter letter modals
- **Reasons I Love You** swipeable/tappable card deck with stickers & "Surprise me"
- **Birthday Finale** ("Make a wish, Divya" + blow out the candles + confetti/hearts + live counters)
- **Fixed Tiny Heart Easter Egg** at the bottom (reliable mobile touch + visual feedback on every tap)

## 1. Personalize Your Content
Open **`src/data/content.js`** and edit:
- `passcode` & `passcodeHint`
- `her`, `herShort`, `him`, `birthdayLabel`
- `song` & `songTitle`
- `firstMeet` & `wedding` dates
- `letter`, `chapters`, `letters`, `reasons`, `secret`

## 2. Add Your Photos & Song
Place your media files inside **`public/`**:
- Song: `public/song.mp3`
- Photos: `public/images/first-1.jpg`, `public/images/secret-1.jpg`, etc.

> Missing images are hidden automatically so you can preview immediately.

## 3. Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## 4. Deploy to Vercel
1. Push this folder to GitHub (private or public).
2. Import the repo at [vercel.com/new](https://vercel.com/new) and click **Deploy**.
   Or run `npx vercel` from inside this folder.
