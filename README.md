# Modern Developer Portfolio 2025

A minimal, elegant, and professional developer portfolio built with modern technologies.

## 🚀 Tech Stack

### Frontend

- **Vite + React** - Fast, modern build tool and UI library
- **Tailwind CSS v3** - Utility-first CSS framework with soft, pastel color scheme
- **Framer Motion** - Smooth, subtle animations
- **Axios** - HTTP client for API calls

### Backend

- **Node.js + Express** - Server and API
- **MongoDB + Mongoose** - Database and ODM
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
portfolio/
├── client/                 # Frontend (Vite + React)
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── sections/      # Page sections
│   │   ├── services/      # API calls
│   │   ├── assets/        # Images, fonts, etc.
│   │   └── App.jsx        # Main app component
│   ├── public/
│   └── package.json
│
├── server/                # Backend (Node + Express)
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── controllers/      # Route controllers
│   ├── seeds/            # Sample data
│   └── server.js         # Server entry point
│
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to server directory:

```bash
cd server
npm install
```

2. Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
```

3. Seed the database (optional):

```bash
node seeds/seed.js
```

4. Start the server:

```bash
npm run dev
```

### Frontend Setup

1. Navigate to client directory:

```bash
cd client
npm install
```

2. Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:

```bash
npm run dev
```

## 🎨 Design Philosophy

- **Soft & Subtle**: Neutral color palette (gray, slate, zinc)
- **Smooth Animations**: Framer Motion for elegant transitions
- **Glassmorphism**: Subtle transparency effects
- **2025 Minimal**: Clean, spacious, premium feel
- **No Bright Colors**: Calm, professional aesthetic
- **Dark/Light Mode**: System preference detection with manual toggle

## 📌 Features

- ✅ Dynamic content from MongoDB
- ✅ Smooth scroll animations
- ✅ Responsive design
- ✅ Dark/Light theme switching with persistence
- ✅ Contact form with backend integration
- ✅ Skills showcase with categories
- ✅ Project portfolio with hover effects
- ✅ Achievements section
- ✅ Freelance collaboration CTA
- ✅ **Full Admin Panel for Dynamic Content Management**

## 🔐 Admin Panel

Access the admin panel to manage your portfolio content dynamically without re-deploying!

### Access Admin Panel

1. Navigate to `/admin/login`
2. Use credentials:
   - **Username**: `deepak`
   - **Password**: `admin123`
3. After login, you'll be redirected to `/admin`

### Admin Features

- **Skills Management**

  - Add, edit, and delete skill categories
  - Manage skill items within categories
  - Set display order

- **Projects Management**

  - Create and edit projects
  - Upload project images (use relative paths like `/src/project_img/image.png`)
  - Add tags, GitHub links, and live URLs
  - Mark projects as featured
  - Control display order

- **Achievements Management**
  - Add new achievements
  - Edit titles, descriptions, and dates
  - Choose icon types (trophy, star, academic)
  - Manage display order

### Admin Routes

**Frontend Routes:**

- `GET /admin/login` - Admin login page
- `GET /admin` - Admin dashboard (protected)

**Backend API Routes:**

- Skills:

  - `POST /api/admin/skills` - Create new skill
  - `PUT /api/admin/skills/:id` - Update skill
  - `DELETE /api/admin/skills/:id` - Delete skill

- Projects:

  - `POST /api/admin/projects` - Create new project
  - `PUT /api/admin/projects/:id` - Update project
  - `DELETE /api/admin/projects/:id` - Delete project

- Achievements:
  - `POST /api/admin/achievements` - Create new achievement
  - `PUT /api/admin/achievements/:id` - Update achievement
  - `DELETE /api/admin/achievements/:id` - Delete achievement

### Security Notes

⚠️ **Important**: The current authentication is client-side only for demonstration. For production deployment:

1. Implement JWT-based authentication on the backend
2. Add password hashing (bcrypt)
3. Implement rate limiting
4. Use environment variables for credentials
5. Add HTTPS for secure transmission

## 🔗 API Endpoints

**Public Endpoints:**

- `GET /api/skills` - Fetch all skills
- `GET /api/projects` - Fetch all projects
- `GET /api/achievements` - Fetch achievements
- `POST /api/contact` - Submit contact form

**Admin Endpoints:**

- `POST /api/admin/skills` - Add new skill
- `PUT /api/admin/skills/:id` - Update skill
- `DELETE /api/admin/skills/:id` - Delete skill
- `POST /api/admin/projects` - Add new project
- `PUT /api/admin/projects/:id` - Update project
- `DELETE /api/admin/projects/:id` - Delete project
- `POST /api/admin/achievements` - Add new achievement
- `PUT /api/admin/achievements/:id` - Update achievement
- `DELETE /api/admin/achievements/:id` - Delete achievement

**Health Check:**

- `GET /health` - Server health check for monitoring (UptimeRobot)

## 📊 Monitoring with UptimeRobot

To monitor your deployed portfolio:

1. Sign up at [UptimeRobot](https://uptimerobot.com)
2. Create a new monitor with these settings:
   - **Monitor Type**: HTTP(s)
   - **URL**: `https://your-domain.com/health`
   - **Monitoring Interval**: 5 minutes (free tier)
3. The `/health` endpoint returns:
   ```json
   {
     "status": "OK",
     "timestamp": "2025-12-05T10:30:00.000Z",
     "uptime": 12345.67
   }
   ```

## 📝 License

MIT License - Feel free to use for your own portfolio!
