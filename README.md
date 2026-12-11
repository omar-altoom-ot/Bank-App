# Bank App

A React practice project for listing, adding, and deleting sample bank accounts. It uses React Router for navigation, Context for shared state, and Axios to call a JSON Server REST API.

## Run locally

Use Node.js 20 or newer. Install dependencies, then start the API and frontend in separate terminals.

```sh
npm ci
npm run server
```

```sh
npm run dev
```

Open the URL Vite prints. The API starts at `http://127.0.0.1:3001` and stores changes in `db.json`. Set `VITE_API_URL` before starting Vite to use another API address.

## Pages

- **Home** lists all accounts as cards, with a delete button on each card.
- **Add Account** validates the form, saves the account, and returns to Home.
- **About** explains the app and its data storage.

The header count reflects the loaded accounts and updates after successful changes.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/accounts` | Load the account list |
| POST | `/accounts` | Create an account |
| DELETE | `/accounts/:id` | Delete an account |

Run `npm run build` to create the production frontend in `dist/`.
