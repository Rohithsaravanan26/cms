# Vercel Deployment Guide

## Quick Start

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
cd d:\cms
vercel
```

## Environment Variables

Set these in Vercel Dashboard → Settings → Environment Variables:

### Required
| Variable | Description | Example |
|----------|-------------|---------|
| `DB_HOST` | PostgreSQL host | `ep-xxx.us-east-2.aws.neon.tech` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_NAME` | Database name | `canteen_management` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `your-password` |
| `DB_SSL` | Enable SSL | `true` |
| `JWT_SECRET` | JWT signing key | `your-secret-key` |
| `SESSION_SECRET` | Session key | `your-session-secret` |
| `CORS_ORIGIN` | Frontend URL | `https://your-app.vercel.app` |

### Optional
| Variable | Description | Default |
|----------|-------------|---------|
| `REDIS_HOST` | Redis host | (disabled if not set) |
| `REDIS_PORT` | Redis port | `6379` |
| `REDIS_PASSWORD` | Redis password | - |
| `REDIS_TLS` | Enable TLS | `false` |

## Database Setup

### Option 1: Neon (Recommended - Free)
1. Create account at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string to environment variables

### Option 2: Supabase
1. Create account at [supabase.com](https://supabase.com)
2. Create new project with PostgreSQL
3. Use connection string from Settings → Database

### Option 3: Render PostgreSQL
1. Create PostgreSQL instance at [render.com](https://render.com)
2. Use external connection string

## Limitations

> ⚠️ **WebSocket Not Supported**: Vercel serverless functions don't support persistent WebSocket connections. Real-time features (Socket.io) won't work.

**For full functionality**, deploy:
- **Frontend** → Vercel
- **Backend** → Render.com or Railway.app (supports WebSockets)

## Frontend-Only Deployment

If deploying frontend separately:

1. Update `client/.env.production`:
```
VITE_API_URL=https://your-backend.onrender.com
VITE_WS_URL=wss://your-backend.onrender.com
```

2. Deploy just the client:
```bash
cd client
vercel
```

## Troubleshooting

### Cold Start Issues
- First request may be slow (1-3s) due to serverless cold starts
- Database connections are optimized for serverless

### CORS Errors
- Ensure `CORS_ORIGIN` includes your frontend URL
- Can use comma-separated values: `https://app1.vercel.app,https://app2.vercel.app`

### Database Connection Failed
- Verify `DB_SSL=true` for cloud databases
- Check connection string credentials
