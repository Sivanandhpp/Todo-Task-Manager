# 🐳 Docker Deployment Guide

## Quick Start

Run the entire MERN stack with a single command:

```bash
docker-compose up --build
```

Then access:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: localhost:27017

## Architecture

The Docker setup consists of three services:

### 1. MongoDB (Database)
- **Image**: `mongo:7.0`
- **Container**: `todo-mongodb`
- **Port**: 27017
- **Volume**: `mongodb_data` (persistent storage)
- **Health Check**: Ensures MongoDB is ready before starting backend

### 2. Backend (Express API)
- **Build**: Custom Dockerfile from `./backend`
- **Container**: `todo-backend`
- **Port**: 5000
- **Environment**:
  - `MONGODB_URI=mongodb://mongodb:27017/todo-task-manager`
  - `PORT=5000`
  - `NODE_ENV=production`
- **Dependencies**: Waits for MongoDB health check

### 3. Frontend (React + Nginx)
- **Build**: Multi-stage Dockerfile (build + serve)
- **Container**: `todo-frontend`
- **Port**: 3000 (mapped to nginx port 80)
- **Server**: Nginx serving production build
- **Dependencies**: Waits for backend to start

## Docker Commands

### Start Services
```bash
# Build and start all services
docker-compose up --build

# Start in detached mode (background)
docker-compose up -d --build

# Start without rebuilding
docker-compose up
```

### Stop Services
```bash
# Stop all services (keeps data)
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v
```

### View Logs
```bash
# All services
docker-compose logs

# Follow logs (live)
docker-compose logs -f

# Specific service
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongodb
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart backend
```

### Check Status
```bash
# List running containers
docker-compose ps

# View resource usage
docker stats
```

## Networking

All services are connected via a custom bridge network called `todo-network`. This allows:
- Services to communicate using container names (e.g., `mongodb`, `backend`)
- Isolated network from other Docker containers
- Automatic DNS resolution

## Data Persistence

MongoDB data is stored in a Docker volume named `mongodb_data`:
- Data persists across container restarts
- Located in Docker's volume directory
- Can be backed up or removed

### Backup MongoDB Data
```bash
# Export database
docker exec todo-mongodb mongodump --out /backup

# Copy backup to host
docker cp todo-mongodb:/backup ./mongodb-backup
```

### Clear Database
```bash
# Remove volume (deletes all data)
docker-compose down -v
```

## Development vs Production

### Development Mode
The current setup uses `npm run dev` for hot-reloading during development:
- Backend: nodemon watches for changes
- Frontend: Built as production bundle served by nginx

### For Production Deployment
1. Update backend Dockerfile to use `CMD ["npm", "start"]`
2. Set `NODE_ENV=production`
3. Consider using Docker secrets for sensitive data
4. Add reverse proxy (nginx/traefik) for SSL
5. Use Docker Swarm or Kubernetes for orchestration

## Troubleshooting

### Port Already in Use
If ports 3000, 5000, or 27017 are already in use:

**Option 1**: Stop conflicting services
```bash
# Stop local dev servers
# Then run Docker
```

**Option 2**: Change ports in `docker-compose.yml`
```yaml
ports:
  - "3001:80"    # Frontend (change 3000 to 3001)
  - "5001:5000"  # Backend (change 5000 to 5001)
  - "27018:27017" # MongoDB (change 27017 to 27018)
```

### Container Won't Start
```bash
# Check logs
docker-compose logs [service-name]

# Rebuild from scratch
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

### MongoDB Connection Failed
```bash
# Check MongoDB health
docker-compose ps

# Verify MongoDB is running
docker exec -it todo-mongodb mongosh

# Check backend logs
docker-compose logs backend
```

### Frontend Can't Connect to Backend
- Ensure backend is running: `docker-compose ps`
- Check backend logs: `docker-compose logs backend`
- Verify API URL in browser console
- Check CORS settings in backend

## File Structure

```
todo-task-manager/
├── docker-compose.yml          # Orchestration config
├── backend/
│   ├── Dockerfile              # Backend container
│   ├── .dockerignore           # Exclude files
│   └── ...
└── frontend/
    ├── Dockerfile              # Frontend container (multi-stage)
    ├── nginx.conf              # Nginx config
    ├── .dockerignore           # Exclude files
    └── ...
```

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://mongodb:27017/todo-task-manager
PORT=5000
NODE_ENV=production
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## Best Practices

1. **Use .dockerignore**: Exclude `node_modules`, `.env`, logs
2. **Health Checks**: Ensure services are ready before dependencies start
3. **Named Volumes**: Use for persistent data
4. **Multi-stage Builds**: Reduce image size (frontend uses this)
5. **Environment Variables**: Configure via docker-compose
6. **Networks**: Isolate services in custom networks

## Monitoring

### View Container Stats
```bash
docker stats
```

### Inspect Containers
```bash
docker inspect todo-backend
docker inspect todo-frontend
docker inspect todo-mongodb
```

### Access Container Shell
```bash
# Backend
docker exec -it todo-backend sh

# MongoDB
docker exec -it todo-mongodb mongosh

# Frontend (nginx)
docker exec -it todo-frontend sh
```

## Cleanup

### Remove Everything
```bash
# Stop and remove containers, networks, volumes
docker-compose down -v

# Remove images
docker rmi $(docker images -q todo-task-manager*)

# Clean up unused resources
docker system prune -a
```

---

## Summary

✅ **Single Command Deployment**: `docker-compose up --build`
✅ **Automatic MongoDB Setup**: No manual installation needed
✅ **Isolated Environment**: All services in containers
✅ **Data Persistence**: MongoDB volume survives restarts
✅ **Production Ready**: Nginx serves optimized React build

The Docker setup makes it incredibly easy to run the entire MERN stack without installing MongoDB, Node.js, or any dependencies on your host machine!
