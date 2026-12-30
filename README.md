# Zerodha Clone

A full-stack Zerodha-style clone with three separate apps:

- `frontend` - public landing pages built with React.
- `dashboard` - trading dashboard built with React, Chart.js, and Material UI.
- `backend` - Express and MongoDB API for holdings, positions, and orders.

## Project Structure

```text
ZERODHA CLONE/
  backend/      Express API and MongoDB models
  dashboard/    Trading dashboard React app
  frontend/     Public Zerodha landing page React app
```

## Requirements

- Node.js
- npm
- MongoDB connection string

## Backend Setup

Create `backend/.env`:

```env
MONGO_URL=your_mongodb_connection_string
PORT=3002
```

Install and start:

```bash
cd backend
npm install
npm start
```

The API runs on `http://localhost:3002`.

## Dashboard Setup

```bash
cd dashboard
npm install
npm start
```

The dashboard runs on `http://localhost:3000` by default.

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

If the dashboard is already using port `3000`, React will ask to use another port.

## Useful Commands

Build dashboard:

```bash
cd dashboard
npm run build
```

Build frontend:

```bash
cd frontend
npm run build
```

Check backend syntax:

```bash
cd backend
node --check index.js
```

## Notes

- Start the backend before opening the dashboard if you want live holdings and order data.
- The dashboard is responsive and supports desktop and mobile layouts.
- The frontend build has been cleaned so it compiles without warnings.
