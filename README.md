# Thuvo website (React + Vite, frontend only)

    npm install
    npm run dev          # local preview
    npm run build        # production site in dist/ (upload to any static host)

Edit contacts and LinkedIn link: src/data/site.js
Edit packages and prices:        src/data/pricing.js
Edit page text:                  src/pages/*.jsx
Pages use #/about style addresses, so no server settings are needed.
The form has no backend: it opens WhatsApp or the email app with the message filled in.
