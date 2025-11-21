<div align="center">

# 📝 To-Do Task Manager

### A Modern, Full-Stack Task Management Application

[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-5.1-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A fully responsive, feature-rich task management application built with the MERN stack (MongoDB, Express, React, Node.js). Containerized with Docker for seamless deployment.

[Features](#-features) • [Quick Start](#-quick-start-with-docker) • [API Documentation](#-api-documentation) • [Screenshots](#-screenshots)

</div>

---

## ✨ Features

### 🎯 Core Functionality
- ✅ **Full CRUD Operations** - Create, read, update, and delete tasks
- ✅ **Priority Management** - Organize tasks by Low, Medium, or High priority
- ✅ **Status Tracking** - Mark tasks as Pending or Completed
- ✅ **Due Date Management** - Set and track task deadlines
- ✅ **Overdue Detection** - Automatic highlighting of overdue tasks
- ✅ **Advanced Filtering** - Filter by status, priority, or combination
- ✅ **Flexible Sorting** - Sort by creation date, due date, or priority

### 🎨 User Interface
- 🌓 **Dark/Light Mode** - Toggle themes with localStorage persistence
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎭 **Smooth Animations** - Polished transitions and micro-interactions
- 🎨 **Modern Design** - Clean UI with Tailwind CSS and Inter font
- 🔔 **Visual Indicators** - Color-coded priority badges and status icons
- ⚠️ **Overdue Alerts** - Red borders and badges for overdue tasks
- ✅ **Form Validation** - Real-time input validation with error messages
- 🗑️ **Delete Confirmation** - Safety dialogs to prevent accidental deletions

### 🔧 Technical Features
- 🐳 **Docker Support** - One-command deployment with Docker Compose
- 🔒 **Input Validation** - Server-side validation with Joi
- 🛡️ **Error Handling** - Comprehensive error middleware
- 🌐 **CORS Enabled** - Secure cross-origin resource sharing
- ⚡ **Fast Build** - Vite for lightning-fast development
- 📦 **Optimized Production** - Multi-stage Docker builds with Nginx

---

## 🚀 Quick Start with Docker

> **Recommended Method** - Run the entire stack with a single command!

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running

### Launch the Application

```bash
# Clone the repository (if not already done)
git clone <repository-url>
cd todo-task-manager

# Start all services (MongoDB + Backend + Frontend)
docker-compose up --build
```

### Access the Application

| Service | URL | Description |
|---------|-----|-------------|
| 🌐 **Frontend** | http://localhost:3000 | React application |
| 🔌 **Backend API** | http://localhost:5000 | REST API endpoints |
| 🗄️ **MongoDB** | localhost:27017 | Database (internal) |

### Docker Commands

```bash
# Start services in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove all data (including database)
docker-compose down -v

# Rebuild containers after code changes
docker-compose up --build
```

### Container Architecture

```mermaid
graph LR
    A[Frontend Container<br/>React + Nginx<br/>Port 3000] --> B[Backend Container<br/>Node.js + Express<br/>Port 5000]
    B --> C[MongoDB Container<br/>Database<br/>Port 27017]
    D[Docker Network<br/>todo-network] -.-> A
    D -.-> B
    D -.-> C
    E[Volume<br/>mongodb_data] --> C
```

| Container | Name | Base Image | Purpose |
|-----------|------|------------|---------|
| Frontend | `todo-frontend` | `nginx:alpine` | Serves React build (production) |
| Backend | `todo-backend` | `node:20-alpine` | REST API server |
| Database | `todo-mongodb` | `mongo:7.0` | Data persistence |

---

## 💻 Local Development Setup

> **For Development** - Run services individually without Docker

### Prerequisites
- **Node.js** v20 or higher ([Download](https://nodejs.org/))
- **MongoDB** Community Server ([Download](https://www.mongodb.com/try/download/community)) or MongoDB Atlas account

### Installation Steps

#### 1️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in `backend/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/todo-task-manager
PORT=5000
NODE_ENV=development
```

> **Note**: For MongoDB Atlas, replace `MONGODB_URI` with your connection string

#### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
```

### Running Locally

Open **three separate terminals**:

**Terminal 1 - MongoDB** (skip if using Atlas)
```bash
mongod
```

**Terminal 2 - Backend**
```bash
cd backend
npm run dev
```
✅ Backend running at http://localhost:5000

**Terminal 3 - Frontend**
```bash
cd frontend
npm run dev
```
✅ Frontend running at http://localhost:5173

### Development Scripts

#### Backend (`backend/`)
```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
```

#### Frontend (`frontend/`)
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 📋 Get All Tasks
```http
GET /api/tasks
```

**Query Parameters:**
| Parameter | Type | Values | Description |
|-----------|------|--------|-------------|
| `status` | string | `pending`, `completed` | Filter by task status |
| `priority` | string | `low`, `medium`, `high` | Filter by priority level |
| `sortBy` | string | `createdAt`, `dueDate`, `priority` | Sort field |
| `order` | string | `asc`, `desc` | Sort order |

**Example:**
```bash
# Get all high priority pending tasks, sorted by due date
curl "http://localhost:5000/api/tasks?status=pending&priority=high&sortBy=dueDate&order=asc"
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "status": "pending",
    "priority": "high",
    "dueDate": "2025-12-01T00:00:00.000Z",
    "createdAt": "2025-11-20T10:30:00.000Z"
  }
]
```

#### 🔍 Get Single Task
```http
GET /api/tasks/:id
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "status": "pending",
  "priority": "high",
  "dueDate": "2025-12-01T00:00:00.000Z",
  "createdAt": "2025-11-20T10:30:00.000Z"
}
```

#### ➕ Create Task
```http
POST /api/tasks
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New task",
  "description": "Task description (optional)",
  "priority": "medium",
  "dueDate": "2025-12-15T00:00:00.000Z"
}
```

**Validation Rules:**
- `title`: Required, max 200 characters
- `description`: Optional, max 1000 characters
- `priority`: Optional, one of `low`, `medium`, `high` (default: `medium`)
- `status`: Optional, one of `pending`, `completed` (default: `pending`)
- `dueDate`: Optional, valid ISO 8601 date

#### ✏️ Update Task
```http
PUT /api/tasks/:id
Content-Type: application/json
```

**Request Body:** (all fields optional)
```json
{
  "title": "Updated title",
  "status": "completed",
  "priority": "low"
}
```

#### 🗑️ Delete Task
```http
DELETE /api/tasks/:id
```

**Response:**
```json
{
  "message": "Task deleted successfully"
}
```

### Error Responses

```json
{
  "error": "Task not found"
}
```

**HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

---

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| [Node.js](https://nodejs.org/) | 20.x | Runtime environment |
| [Express.js](https://expressjs.com/) | 5.1.x | Web framework |
| [MongoDB](https://www.mongodb.com/) | 7.0 | NoSQL database |
| [Mongoose](https://mongoosejs.com/) | 8.20.x | MongoDB ODM |
| [Joi](https://joi.dev/) | 18.x | Schema validation |
| [CORS](https://www.npmjs.com/package/cors) | 2.8.x | Cross-origin requests |
| [dotenv](https://www.npmjs.com/package/dotenv) | 17.x | Environment variables |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| [React](https://reactjs.org/) | 19.2.x | UI library |
| [Vite](https://vitejs.dev/) | 7.2.x | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.x | Utility-first CSS |
| [Axios](https://axios-http.com/) | 1.13.x | HTTP client |
| [ESLint](https://eslint.org/) | 9.x | Code linting |

### DevOps
| Technology | Purpose |
|------------|---------|
| [Docker](https://www.docker.com/) | Containerization |
| [Docker Compose](https://docs.docker.com/compose/) | Multi-container orchestration |
| [Nginx](https://nginx.org/) | Production web server |

---

## 📁 Project Structure

```
todo-task-manager/
│
├── 📂 backend/                    # Node.js + Express API
│   ├── 📂 controllers/
│   │   └── taskController.js      # CRUD logic
│   ├── 📂 middleware/
│   │   ├── errorHandler.js        # Global error handling
│   │   └── validation.js          # Joi validation middleware
│   ├── 📂 models/
│   │   └── Task.js                # Mongoose schema
│   ├── 📂 routes/
│   │   └── taskRoutes.js          # API routes
│   ├── .env                       # Environment variables
│   ├── .dockerignore
│   ├── Dockerfile                 # Backend container config
│   ├── package.json
│   └── server.js                  # Entry point
│
├── 📂 frontend/                   # React + Vite application
│   ├── 📂 public/
│   ├── 📂 src/
│   │   ├── 📂 components/
│   │   │   ├── AddTaskForm.jsx    # Task creation form
│   │   │   ├── DeleteConfirmDialog.jsx
│   │   │   ├── EditTaskModal.jsx  # Task editing modal
│   │   │   ├── Navbar.jsx         # Header with theme toggle
│   │   │   ├── TaskCard.jsx       # Individual task display
│   │   │   └── TaskList.jsx       # Task grid container
│   │   ├── 📂 services/
│   │   │   └── api.js             # Axios API client
│   │   ├── App.jsx                # Main component
│   │   ├── App.css
│   │   ├── index.css              # Tailwind imports
│   │   └── main.jsx               # React entry point
│   ├── .dockerignore
│   ├── Dockerfile                 # Frontend container config
│   ├── nginx.conf                 # Nginx configuration
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── index.html
│
├── docker-compose.yml             # Multi-container orchestration
├── .gitignore
└── README.md                      # This file
```

---

## 🎨 UI Components

### Component Hierarchy

```mermaid
graph TD
    A[App.jsx] --> B[Navbar]
    A --> C[AddTaskForm]
    A --> D[TaskList]
    D --> E[TaskCard]
    E --> F[EditTaskModal]
    E --> G[DeleteConfirmDialog]
```

### Key Components

#### `Navbar.jsx`
- Application title
- Dark/light mode toggle
- Responsive design

#### `AddTaskForm.jsx`
- Task creation form
- Input validation
- Priority and due date selection

#### `TaskList.jsx`
- Task filtering controls (status, priority)
- Sorting options
- Responsive grid layout

#### `TaskCard.jsx`
- Priority badge (color-coded)
- Status toggle button
- Overdue indicator
- Edit and delete actions

#### `EditTaskModal.jsx`
- Modal overlay for editing
- Pre-filled form fields
- Save/cancel actions

#### `DeleteConfirmDialog.jsx`
- Confirmation modal
- Prevents accidental deletions

---

## 🎨 Screenshots

> **Note**: Add screenshots of your application here

<div align="center">

### Light Mode
![Light Mode](./screenshots/light-mode.png)

### Dark Mode
![Dark Mode](./screenshots/dark-mode.png)

### Mobile Responsive
![Mobile View](./screenshots/mobile-view.png)

</div>

---

## 🔧 Configuration

### Environment Variables

#### Backend (`.env`)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/todo-task-manager

# Server
PORT=5000
NODE_ENV=development
```

#### Frontend (Vite)
API URL is configured in `vite.config.js` and passed as build argument in Docker:
```javascript
// Default: http://localhost:5000/api
```

### Docker Configuration

#### `docker-compose.yml`
- **Networks**: `todo-network` (bridge driver)
- **Volumes**: `mongodb_data` (persistent database storage)
- **Health Checks**: MongoDB health check ensures backend waits for database

#### Port Mapping
| Service | Container Port | Host Port |
|---------|---------------|-----------|
| Frontend | 80 | 3000 |
| Backend | 5000 | 5000 |
| MongoDB | 27017 | 27017 |

---

## 🐛 Troubleshooting

### Common Issues

#### ❌ Docker: Port Already in Use
```bash
Error: bind: address already in use
```
**Solution:**
```bash
# Find process using the port (e.g., 3000)
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # Mac/Linux

# Kill the process or change port in docker-compose.yml
```

#### ❌ MongoDB Connection Failed
```bash
MongoNetworkError: failed to connect to server
```
**Solution:**
- Ensure MongoDB container is healthy: `docker-compose ps`
- Check logs: `docker-compose logs mongodb`
- Verify `MONGODB_URI` in backend `.env`

#### ❌ Frontend Can't Reach Backend
```bash
Network Error / CORS Error
```
**Solution:**
- Verify backend is running: `curl http://localhost:5000/api/tasks`
- Check `VITE_API_URL` in Docker build args
- Ensure CORS is enabled in `server.js`

#### ❌ Changes Not Reflecting in Docker
**Solution:**
```bash
# Rebuild containers
docker-compose up --build

# Or force recreate
docker-compose up --force-recreate
```

#### ❌ Database Data Persists After `docker-compose down`
**Solution:**
```bash
# Remove volumes to clear database
docker-compose down -v
```

### Development Tips

#### Hot Reload in Docker
For development with hot reload, mount source code as volumes:
```yaml
# Add to docker-compose.yml backend service
volumes:
  - ./backend:/app
  - /app/node_modules
```

#### View Container Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

#### Access MongoDB Shell
```bash
docker exec -it todo-mongodb mongosh
```

---

## 🚀 Deployment

### Production Build (Without Docker)

#### Backend
```bash
cd backend
npm install --production
NODE_ENV=production node server.js
```

#### Frontend
```bash
cd frontend
npm run build
# Serve the 'dist' folder with a web server
```

### Docker Production Deployment

The provided Docker setup is production-ready:
- ✅ Multi-stage builds for optimized images
- ✅ Nginx for serving static frontend
- ✅ Health checks for reliability
- ✅ Persistent volumes for data
- ✅ Restart policies (`unless-stopped`)

Deploy to cloud platforms:
- **AWS**: ECS, EC2, or Elastic Beanstalk
- **Azure**: Container Instances or App Service
- **Google Cloud**: Cloud Run or GKE
- **DigitalOcean**: App Platform or Droplets

---

## 🎯 Key Highlights

| Feature | Description |
|---------|-------------|
| 🔴 **Overdue Detection** | Tasks past due date automatically highlighted with red border and "OVERDUE" badge |
| 🎨 **Priority System** | Color-coded badges (🔴 High, 🟡 Medium, 🟢 Low) for visual organization |
| 🌓 **Dark Mode** | Eye-friendly dark theme with smooth transitions, preference saved locally |
| ⚡ **Real-time Updates** | Instant UI refresh after create, update, or delete operations |
| ✅ **Dual Validation** | Client-side (React) + server-side (Joi) validation for data integrity |
| 🛡️ **Error Handling** | Comprehensive error middleware with user-friendly messages |
| 🐳 **One-Command Deploy** | `docker-compose up` launches entire stack in seconds |
| 📱 **Mobile-First** | Fully responsive design tested on all device sizes |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Test thoroughly before submitting
- Update documentation if needed

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 To-Do Task Manager

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

- [MongoDB](https://www.mongodb.com/) - Database platform
- [Express.js](https://expressjs.com/) - Web framework
- [React](https://reactjs.org/) - UI library
- [Node.js](https://nodejs.org/) - Runtime environment
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Docker](https://www.docker.com/) - Containerization platform

---

<div align="center">

### Built with ❤️ using the MERN Stack

**[⬆ Back to Top](#-to-do-task-manager)**

</div>
