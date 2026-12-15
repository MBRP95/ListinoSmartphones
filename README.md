# Device Proposer

A guided smartphone recommendation tool designed to support the sales process in telecommunications stores.

It helps customers identify suitable devices based on their needs and preferences, while ensuring that recommendations reflect the models and promotions enabled by the selected store.

**Repository:** `ListinoSmartphones`

**Live application:** https://mbrp95.github.io/ListinoSmartphones/

The interface and store manual are in Italian.

## The Problem

Recommending a smartphone is not simply a matter of showing the available catalogue.

Customers have different budgets and priorities: camera quality, display, battery life, memory and other technical specifications can all influence their decision.

At the same time, each store must operate within the commercial conditions defined centrally. Not every model is necessarily enabled for every store, and not every promotion needs to be visible at every location.

The challenge was to create a tool that connects customer needs with the products and commercial offers that the store is actually allowed to propose.

## The Solution

Device Proposer provides a guided recommendation process with three distinct user roles.

- **Customer:** accesses the application using the store QR code and PIN. They can answer a series of questions or search directly for a device, then view suitable recommendations.
- **Store:** manages which models and promotions are visible in its own location, as well as its access QR code and PIN.
- **Administrator:** manages the shared catalogue, device specifications, prices, promotions, store accounts and model enablement across stores.

This separation keeps the commercial catalogue under central control while allowing each store to manage its own selection of products and visible promotions.

## Main Features

- **Guided Questionnaire:** a seven-step recommendation flow that collects budget and device preferences.
- **Direct Search:** allows customers who already know what they want to search without completing the questionnaire.
- **Device Recommendations:** presents models enabled for the selected store, with compatibility information based on customer answers.
- **Device Details:** displays relevant specifications, available promotions and payment methods.
- **Printable Proposals:** allows customers to print or save their recommendations as PDF.
- **Store Configuration:** controls enabled models, visible promotions, QR code and customer access PIN.
- **Central Catalogue Management:** allows administrators to manage device variants, specifications, prices and promotions.
- **Store Enablement:** controls which models each store is authorized to offer.
- **Cross-Store Lookup:** allows store personnel to check whether another store has a model enabled for sale.

## How It Works

The application follows a centralized catalogue and distributed store configuration model.

1. The administrator maintains the shared smartphone catalogue, specifications, prices and promotions.
2. The administrator enables the relevant models for individual stores.
3. Each store selects which enabled models and promotions it wants to show customers.
4. The customer scans the store QR code and enters the PIN.
5. The customer completes the guided questionnaire or searches directly.
6. The application displays suitable models that are enabled for that store, together with the relevant commercial information.
7. The customer can print or save the resulting proposal.

## User Roles and Permissions

| Role | Main responsibilities |
|---|---|
| Customer | Browse recommendations and view device proposals |
| Store | Manage local model visibility, promotions and customer access |
| Administrator | Manage the shared catalogue, prices, specifications, promotions, accounts and store enablement |

An important distinction: store-level availability means that a model is enabled for sale at that location. It does not represent the physical quantity of devices in stock.

## Architecture

```text
GitHub Pages
  └─ Browser application
        ├─ Customer access: QR code + PIN
        ├─ Store access: Firebase Authentication
        ├─ Admin access: Firebase Authentication
        └─ Cloud Firestore
              ├─ Shared device catalogue
              ├─ Specifications and prices
              ├─ Promotions
              ├─ Store configuration
              └─ Customer sessions

Firebase HTTPS Function
  └─ Cloudflare Worker (private backend)
        └─ Protected administrative operations
```

Firebase Authentication and Firestore handle authentication and application data.

A Firebase HTTPS Function forwards authorized administrative operations to a Cloudflare Worker. The Worker source is maintained separately in a private repository.

Firestore security rules enforce access restrictions between customers, stores and administrators.

## Technologies

- HTML, CSS and JavaScript
- Firebase Authentication
- Cloud Firestore
- Firebase HTTPS Functions
- Cloudflare Workers
- GitHub Pages
- Firestore security rules
- Frontend smoke tests and Firestore rules tests

## Screenshots

Public application entry page:

![Device Proposer landing page](docs/screenshots/live-home.webp)

Guided customer questionnaire:

![Guided budget question](manual/shots/quiz.webp)

Example recommendation results:

![Smartphone recommendation results](manual/shots/results.webp)

The questionnaire and results screenshots use demonstration models and prices. They do not represent a current commercial price list.

## Demonstration and Limitations

**Live application:** https://mbrp95.github.io/ListinoSmartphones/

The public entry page is available. Customer and staff workflows require a valid store PIN or account.

The public repository contains the frontend and documentation. The protected backend implementation is maintained separately.

The application manages store-level product enablement, not physical warehouse inventory. Cross-store lookup checks enabled models and does not provide stock quantities.

## Project Contribution

My contribution focused on translating real sales requirements into an application workflow.

I defined the customer questionnaire, the criteria used to present recommendations, the distinction between store-level and central administration, and the permissions associated with each user role.

I also designed the commercial workflow and coordinated AI-assisted development, checking the resulting functionality against the intended store operations.
