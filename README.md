# SNIPER BOT — compact floating overlay

This package rebuilds the supplied reference as a compact floating widget intended to sit over a trading page. The video is a phone recording at an angle, so exact pixel-for-pixel measurement is not possible; use the included responsive layout as a close implementation baseline.

## Included
- Small draggable floating logo; tap to open the compact panel.
- Dashboard constrained to 80vw and 58vh on mobile, with a small header logo.
- 1m Standard manual demo signal mode.
- 5s Auto Mode with Start/Stop and a five-second repeating demo cycle.
- Candle/scanner/wave animation, latest UP/DOWN demo output.
- Server-side access-key verification; the key is not stored in frontend files.
- Market/pair is not selected inside this widget: it reads as an overlay on the currently open trading page.

## Critical trading limitation
This package does **not** connect to the broker's live market data and does **not** place real trades. The displayed UP/DOWN result is a random demo placeholder, not a prediction. 5s Auto repeats the demo signal cycle only. Real automatic trading requires a broker-authorized API, account authorization, explicit order/risk limits, and a secure server-side integration. Do not treat demo signals as financial advice.

## Render deployment
1. Push the extracted folder contents to a GitHub repository.
2. Create a Render Web Service for the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add Render Environment Variable `ACCESS_KEY` and set its value to the private key you choose. Do not commit the key to GitHub.
6. Deploy and test `/health`.

## Bookmarklet
The `bookmarklet.txt` is configured for `https://coco-3om9.onrender.com`. If your service URL changes, replace the domain in that one-line bookmarklet. The widget loads its CSS and logo from the same origin as `widget.js`.

## Customization
- Logo: `public/sniper-logo.png`
- UI: `public/style.css`
- Behavior: `public/widget.js`
- Access verification: `server.js`


## Glass UI revision
The compact overlay now uses a translucent glass surface, stronger backdrop blur/saturation, subtle cyan glass borders, transparent scanner and result panels, and compact dimensions. It remains a floating panel over the trading page, not a full-screen bottom dashboard.
