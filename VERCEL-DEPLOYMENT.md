# Desserto Original — Vercel deployment

## Architecture

- React/Vite frontend builds into `public/`.
- Existing product images in `public/images/` are preserved.
- Root `server.js` is the Vercel Express entry point.
- Existing Express routes remain in `backend/server.js`.
- API requests use the same domain and keep their `/api` prefix.

## Vercel project settings

- Root Directory: `.` (repository root)
- Framework Preset: Express
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: leave blank (Express serves static files from `public/`)
- Node.js: 22.x

If the Vercel dashboard has an old Framework Preset override set to Vite, change it to Express (or Other if Express is not offered) and clear any Output Directory override such as `dist`.

## Required Vercel environment variables

Set these under Project → Settings → Environment Variables:

- `MONGODB_URI`
- `MONGODB_DB` (normally `desserto`)
- `JWT_SECRET` (private random string, at least 32 characters)
- `CLIENT_ORIGIN` (the production site origin, e.g. `https://your-domain.vercel.app`)

Do not commit `.env` files or paste secrets into source code.

## Local commands

```bash
npm install
npm run build
npm run check:backend
```

For the separate local API server, use the backend's own `.env` and run:

```bash
npm --prefix backend install
npm --prefix backend start
```

## API smoke tests after deployment

- `GET /api/health`
- `POST /api/auth/user/register`
- `POST /api/auth/user/login`
- `POST /api/auth/vendor/register`
- `POST /api/auth/vendor/login`

Registration JSON body:

```json
{
  "fullName": "Test User",
  "email": "test@example.com",
  "password": "use-a-strong-password"
}
```
