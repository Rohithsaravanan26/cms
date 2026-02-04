# Render Backend Deployment Guide

## Quick Start

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your repository
4. Configure as follows:

## Render Settings

| Setting | Value |
|---------|-------|
| **Name** | `cms-backend` (or your choice) |
| **Region** | Choose nearest to your users |
| **Branch** | `main` |
| **Root Directory** | (leave empty) |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |

## Environment Variables

Set these in Render Dashboard → Environment:

### Required
```
NODE_ENV=production
PORT=3000

# Database (use Render PostgreSQL or external)
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=canteen_management
DB_USER=your-user
DB_PASSWORD=your-password
DB_SSL=true

# Security
JWT_SECRET=your-secure-jwt-secret-min-32-chars
SESSION_SECRET=your-secure-session-secret

# CORS - Your Vercel frontend URL
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Optional (Redis)
```
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password
REDIS_TLS=true
```

## Database Options

### Option 1: Render PostgreSQL (Recommended)
1. Render Dashboard → New → PostgreSQL
2. Copy the "Internal Database URL" for same-region performance
3. Or use "External Database URL" for external access

### Option 2: Neon (Free tier)
1. Create at [neon.tech](https://neon.tech)
2. Copy connection details

### Option 3: Supabase
1. Create at [supabase.com](https://supabase.com)
2. Use connection details from Settings → Database

## After Deployment

1. Copy your Render backend URL (e.g., `https://cms-backend.onrender.com`)
2. Update your Vercel frontend's environment variables:
   - `VITE_API_URL=https://cms-backend.onrender.com/api/v1`
   - `VITE_WS_URL=wss://cms-backend.onrender.com`

## Health Check

After deployment, verify at:
```
https://your-app.onrender.com/health
```

Should return:
```json
{"status":"ok","timestamp":"...","environment":"production"}
```
