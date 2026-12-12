# Marketlens

Marketlens is a responsive stock-market overview with email/password sign-in, email verification during signup, and a watchlist dashboard.

## Run locally

```sh
npm install
npm run dev
```

By default, the frontend sends requests to same-origin `/login`, `/adduser`, and `/checkotp`. To use a separate API origin, set `VITE_API_BASE_URL` in a local `.env` file:

```env
VITE_API_BASE_URL=https://your-api.example.com
```

Do not put Supabase service-role keys or other private credentials in frontend environment variables.

## Authentication API

- `POST /login` receives `{ "email": "...", "password": "..." }`. Any successful 2xx response redirects to `/dashboard`.
- `POST /adduser` receives `{ "name": "...", "email": "...", "password": "..." }` and should send an OTP to the email address.
- After the user enters the OTP, `POST /checkotp` receives `{ "email": "...", "otp": "..." }`. Any successful 2xx response redirects to `/dashboard`.

Non-2xx responses are shown as form errors. The API should return a readable response body when possible.
