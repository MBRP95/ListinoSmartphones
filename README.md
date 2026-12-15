# Device Proposer

A store tool for recommending a smartphone. The customer answers a short set of questions, or searches directly. The proposal only includes models the store is allowed to sell, with the promotions that store has chosen to show.

The name on the screen is **Device Proposer**. This repository is `ListinoSmartphones`.

The interface and the store manual are in Italian.

**Live page:** https://mbrp95.github.io/ListinoSmartphones/

Portfolio: https://mbrp95.github.io/

## Problem

A phone conversation in store fails when it starts from the catalogue instead of the customer. Budget, camera, screen, battery and memory are the usual constraints. At the same time the store cannot offer a model that headquarters has not enabled, or a promotion that this shop has hidden. The assistant needs one path that respects both.

## Solution

Three roles, one application. The manual in `manual/guide.js` is the source for who may do what.

| Role | How they enter | What they can do |
| --- | --- | --- |
| Customer | QR code of the store, then a PIN | Guided questions or direct search, then a proposal they can print or save |
| Store | Username and password (`store` plus the store code) | Turn models on or off for this shop, choose visible promotions, manage the QR and the PIN. The manual says the store does not change general prices or quantities |
| Admin | Username and password | Create stores and accounts, maintain the shared catalogue, specifications, prices, promotions and which stores may sell a model |

The sales sequence in the manual is: the admin prepares the catalogue, the store checks what is visible today, the customer enters with the QR, and the proposal is confirmed only from models that are active and have a visible promotion.

Enablement is not warehouse stock. A model that is on for a store is allowed to be sold there; it is not a count of units on the shelf.

## Main features

- Guided questions, including budget and specification preferences. The manual screenshot shows a seven-step flow.
- Direct search when the customer already knows the direction.
- A result list limited to models enabled for the selected store, with a compatibility reading against the answers given.
- Device detail, promotion and payment method, then a document to print or save as PDF.
- Store controls for active models, visible promotions, QR and PIN.
- Admin controls for accounts, catalogue variants, shared specifications, prices and store enablement.
- A search, for the store, of whether another store has a model. This is a lookup across enabled stores, not a warehouse stock count. A quantity-management module was not verified.

## How it is used

1. The customer opens the store QR and enters the PIN. That session is limited to the store and expires; the Firestore rules check a client session and a store access record.
2. The customer either walks the questions or searches. The page proposes variants that are enabled and have a visible promotion.
3. The store signs in to change what that shop shows, not the national price list.
4. The admin signs in to change the shared catalogue and the accounts.
5. Admin calls that must not run as open client writes are sent on with the user’s Firebase token. `functions/index.js` forwards those calls to a Cloudflare Worker. The worker source is kept in a private repository. Secrets for that worker are set in Cloudflare, not in this public repository.

```text
GitHub Pages
  └─ Browser application (index.html)
        ├─ Customer: QR + PIN
        ├─ Store and admin: Firebase Authentication
        ├─ Firestore: profiles, catalogue, store enablement, client sessions
        └─ Firebase Function (functions/)
              └─ forwards allowed admin calls to the private Cloudflare Worker
```

`firestore.rules` is the access boundary: a seller reads and updates their own shop’s visibility; an admin maintains the shared records; a client session can read the catalogue only while the session is active, unexpired and still the current version for that shop.

## Technologies

Present in the repository:

- HTML, CSS and JavaScript.
- Firebase Authentication, Firestore and a Firebase HTTPS function in `europe-west1`.
- A Cloudflare Worker, source kept private.
- Firestore rules tests and a frontend smoke test (`package.json`).
- GitHub Pages.

The worker code in this public repository (`worker.js`) parses a service-account key at runtime. The key itself is not in the file. Do not add it.

## Screenshots

Public landing page, captured from GitHub Pages.

![Device Proposer public landing page](docs/screenshots/live-home.webp)

From the store manual, using the demonstration interface:

![Guided budget question](manual/shots/quiz.webp)

![Example recommendation cards](manual/shots/results.webp)

The manual figures are demonstration prices and models for the guide. They are not a statement of a current commercial list. The full manual is `Manuale_ListiniSmartphones.pdf` and `manual/guide.js`.

## Installation and demonstration

Live entry page: <https://mbrp95.github.io/ListinoSmartphones/>

The public page loads. Customer and staff areas need a store PIN or an account, so those paths were not exercised while writing this file.

Frontend smoke test, from this folder:

```bash
npm run test:frontend
```

The Firestore rules test needs the Firebase emulator and is separate (`npm run test:rules`).

## Limitations

- Store “availability” in the verified manual is enablement, not a stock quantity.
- The private backend must stay private. This README does not repeat its host name or any credential.
- The public GitHub Pages entry is `index.html`. An unused previous copy of the app was removed from this tree.

## Role

The contribution is the sales process: which question comes first, what the store is allowed to change, and what the customer is allowed to see. The application was specified, checked and coordinated with AI-assisted development.
