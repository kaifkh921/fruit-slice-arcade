# CrazyGames submission notes

## Build
Run `bun install --frozen-lockfile` and `bun run build:crazygames`.
The command creates `fruit-slice-arcade-crazygames.zip`, containing a standalone game entry as `index.html` and its bundled assets.

## Portal metadata draft
- Title: Fruit Slice Arcade
- Category: Arcade
- Genre: Casual / Skill
- Players: Single player
- Short description: Slice flying fruits, build combos, and avoid bombs in a fast 60-second arcade challenge.
- Description: Test your timing and precision in Fruit Slice Arcade. Swipe across flying fruits to score points, chain three or more hits for combo bonuses, collect rare golden starfruits for extra points, and avoid bombs. Each round lasts 60 seconds. Your best score is saved locally in your browser.
- Controls: Desktop: click and hold the left mouse button, then move across fruits. Mobile: touch and drag your finger across fruits. Avoid bombs.
- Orientation: Portrait-friendly; responsive layout.
- Language: English.

## Before submitting
- Test the ZIP in CrazyGames Preview / QA on desktop Chrome and a mobile device.
- Confirm first load reaches the title/game screen in under 20 seconds.
- Confirm no external ad code or third-party ad network is present in the game build. Basic Launch does not allow ads.
- Verify the archive contains `index.html` at its root.
- Upload original cover art and screenshots in the Developer Portal. Do not use copied or trademarked artwork.
- Do not claim approval or monetization until CrazyGames confirms it.

The generated upload ZIP excludes the main website sitemap, robots file, Search Console verification file, redirects, and any AdSense ads.txt file. The Search Console verification file remains untouched in the website repository.
