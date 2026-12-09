# OM Ekdantay Electricals

Company website with a full admin dashboard for managing services, projects, products,
contact details and customer enquiries.

## Tech stack

- **Frontend:** React 19, Vite, Tailwind CSS 4, React Router, Axios, lucide-react
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, Multer uploads
- **Database:** uses `MONGODB_URI` if provided; otherwise it auto-starts a bundled local
  MongoDB instance and stores data in `backend/.data/db`

## Project structure

```
frontend/        React website + /admin dashboard
backend/         Express API + MongoDB models, routes and seed data
```

## Running locally

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

The API starts on `http://localhost:5000`. On first run it creates the admin account
and seeds the initial services, projects, products and contact details.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

- Website: `http://localhost:5173`
- Admin panel: `http://localhost:5173/admin`

### Admin login

```
Email:    admin
Password: admin
```

Change the password from **Admin → Admin Account** after the first sign-in.

## Admin features

- **Dashboard** – content counts, new enquiries and recent messages
- **Services** – create, edit, reorder, publish/hide and delete services
- **Projects** – manage the project portfolio with categories, location and scope
- **Products** – manage the product catalogue, categories and features
- **Enquiries** – read contact-form submissions, update status, add internal notes,
  reply via WhatsApp/email and delete
- **Contact Details** – company name, address, principal contact, phones, emails,
  WhatsApp number, working hours, Google Maps embed and IndiaMART link
- **Image uploads** – upload JPG/PNG/WEBP/GIF/SVG images (max 5 MB) or pick from the
  bundled image library

All website pages read their content from the API. If the API is unavailable, the
public pages fall back to the bundled static content so the site keeps working.

## Environment variables

Copy `backend/.env.example` to `backend/.env` to override defaults:

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | API port |
| `ADMIN_EMAIL` | `admin` | Admin login created on first seed |
| `ADMIN_PASSWORD` | `admin` | Admin password created on first seed |
| `JWT_SECRET` | dev secret | Token signing secret – change in production |
| `JWT_EXPIRES_IN` | `7d` | Login session lifetime |
| `MONGODB_URI` | bundled local DB | External MongoDB connection string |
| `CLIENT_URL` | – | Extra allowed frontend origin(s) for CORS |

## Production build

```bash
cd frontend
npm run build
cd ../backend
npm start
```

When `frontend/dist` exists, the Express server serves the built website and the API
together on `http://localhost:5000`.
