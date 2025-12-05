# Admin Panel Setup Guide

## 📋 Overview

The admin panel allows you to manage your portfolio content (Skills, Projects, Achievements) dynamically without needing to redeploy or reseed the database.

## 🚀 Quick Start

### 1. Install Dependencies

First, make sure you have `react-router-dom` installed:

```bash
cd client
npm install react-router-dom
```

### 2. Access the Admin Panel

1. Start your development servers (both backend and frontend)
2. Navigate to: `http://localhost:5173/admin/login`
3. Login with:
   - **Username**: `deepak`
   - **Password**: `admin123`

### 3. Start Managing Content

After login, you'll see three tabs:

- **Skills** - Manage skill categories and items
- **Projects** - Add/edit your projects
- **Achievements** - Manage your achievements

## 📝 How to Use Each Section

### Skills Management

1. Click "Add New Skill" button
2. Fill in the form:
   - **Category**: Name of the skill category (e.g., "Frontend Development")
   - **Items**: Comma-separated list of skills (e.g., "React, Vue.js, Angular")
   - **Order**: Display order (1 = first)
3. Click "Create" to save

**Edit/Delete**: Use the Edit and Delete buttons on each skill card

### Projects Management

1. Click "Add New Project" button
2. Fill in the comprehensive form:
   - **Title**: Project name
   - **Description**: Brief description of the project
   - **Tags**: Comma-separated tags (e.g., "React, Node.js, MongoDB")
   - **Image Path**: Relative path to project image (e.g., `/src/project_img/project.png`)
   - **Live URL**: Deployed project link
   - **GitHub URL**: Repository link
   - **Featured**: Check to mark as featured project
   - **Order**: Display order
3. Click "Create" to save

**Note**: For images, place them in `client/src/project_img/` and use the path format above.

### Achievements Management

1. Click "Add New Achievement" button
2. Fill in the form:
   - **Icon Type**: Choose from Trophy, Star, or Academic
   - **Date**: When the achievement occurred (e.g., "2025" or "2024-Present")
   - **Title**: Achievement title
   - **Description**: Details about the achievement
   - **Order**: Display order
3. Click "Create" to save

## 🔐 Authentication Flow

The current implementation uses simple client-side authentication:

1. Login stores `adminAuth=true` in localStorage
2. Protected routes check for this flag
3. Logout removes the flag and redirects to login

## ⚠️ Production Deployment Checklist

Before deploying to production, implement these security measures:

### Backend Security

1. **JWT Authentication**:

```javascript
// Install jsonwebtoken
npm install jsonwebtoken bcryptjs

// Create a User model with hashed passwords
// Implement JWT token generation on login
// Add middleware to verify JWT on admin routes
```

2. **Environment Variables**:

```env
JWT_SECRET=your-secret-key-here
ADMIN_USERNAME=your-username
ADMIN_PASSWORD_HASH=bcrypt-hashed-password
```

3. **Rate Limiting**:

```javascript
npm install express-rate-limit

// Add to server.js
const rateLimit = require('express-rate-limit');
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5 // limit each IP to 5 requests per windowMs
});
```

### Frontend Security

1. **Update AdminLogin.jsx** to call backend authentication API
2. **Store JWT token** securely (httpOnly cookies preferred)
3. **Add token refresh** mechanism
4. **Implement proper logout** that invalidates tokens

### Server Configuration

1. Enable **HTTPS** on your deployment
2. Set secure **CORS** policies
3. Add **helmet.js** for security headers
4. Implement **input validation** on all admin endpoints

## 📂 File Structure

```
client/src/
├── pages/
│   ├── Admin.jsx              # Main admin dashboard with tabs
│   └── AdminLogin.jsx         # Login page
├── components/admin/
│   ├── AdminSkills.jsx        # Skills CRUD interface
│   ├── AdminProjects.jsx      # Projects CRUD interface
│   └── AdminAchievements.jsx  # Achievements CRUD interface
└── services/
    └── adminApi.js            # API service for admin operations
```

## 🛠️ Troubleshooting

### Cannot access /admin route

**Solution**: Make sure `react-router-dom` is installed:

```bash
cd client
npm install react-router-dom
```

### Authentication not working

**Solution**: Check that:

1. Username is exactly `deepak`
2. Password is exactly `admin123`
3. localStorage is enabled in your browser

### API calls failing

**Solution**:

1. Verify backend server is running on port 5000
2. Check `client/.env` has correct API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

3. Check browser console for CORS errors

### Changes not appearing on main portfolio

**Solution**:

1. Refresh the main portfolio page (/)
2. Check browser console for API errors
3. Verify data was saved by checking MongoDB database

## 🎯 Best Practices

1. **Regular Backups**: Export your MongoDB data regularly
2. **Image Optimization**: Compress images before uploading
3. **Consistent Ordering**: Use incremental order numbers (1, 2, 3...)
4. **Test Before Publishing**: Always test changes in development first
5. **Keep Credentials Secure**: Never commit credentials to version control

## 📞 Need Help?

If you encounter issues:

1. Check the browser console for errors
2. Check the backend server logs
3. Verify MongoDB is running
4. Review the API endpoints in `server/routes/`

---

**Remember**: This is a development setup. Implement proper authentication and security before deploying to production!
