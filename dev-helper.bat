@echo off
REM Portfolio Development Helper Script (Windows)
REM This script provides shortcuts for common development tasks

echo 🎨 Portfolio Developer Helper
echo ==============================
echo.

:menu
echo Choose an option:
echo 1. Install all dependencies
echo 2. Seed database
echo 3. Start backend server
echo 4. Start frontend server
echo 5. Build for production
echo 6. Reset database
echo 7. View API endpoints
echo 0. Exit
echo.
set /p option="Enter option: "

if "%option%"=="1" goto install
if "%option%"=="2" goto seed
if "%option%"=="3" goto backend
if "%option%"=="4" goto frontend
if "%option%"=="5" goto build
if "%option%"=="6" goto reset
if "%option%"=="7" goto endpoints
if "%option%"=="0" goto exit
goto invalid

:install
echo 📦 Installing dependencies...
cd server
call npm install
echo ✅ Backend dependencies installed
cd ..\client
call npm install
echo ✅ Frontend dependencies installed
cd ..
pause
goto menu

:seed
echo 🌱 Seeding database...
cd server
call npm run seed
cd ..
pause
goto menu

:backend
echo 🚀 Starting backend server...
cd server
call npm run dev
cd ..
pause
goto menu

:frontend
echo 🚀 Starting frontend server...
cd client
call npm run dev
cd ..
pause
goto menu

:build
echo 🏗️ Building for production...
cd client
call npm run build
echo ✅ Build complete! Files are in client/dist/
cd ..
pause
goto menu

:reset
echo ⚠️  This will delete all data and reseed the database
set /p confirm="Are you sure? (y/n): "
if /i "%confirm%"=="y" (
    cd server
    call npm run seed
    cd ..
)
pause
goto menu

:endpoints
echo 📡 API Endpoints:
echo.
echo PUBLIC ENDPOINTS:
echo GET  http://localhost:5000/api/skills
echo GET  http://localhost:5000/api/projects
echo GET  http://localhost:5000/api/achievements
echo POST http://localhost:5000/api/contact
echo.
echo ADMIN ENDPOINTS:
echo POST   http://localhost:5000/api/admin/skills
echo PUT    http://localhost:5000/api/admin/skills/:id
echo DELETE http://localhost:5000/api/admin/skills/:id
echo POST   http://localhost:5000/api/admin/projects
echo PUT    http://localhost:5000/api/admin/projects/:id
echo DELETE http://localhost:5000/api/admin/projects/:id
echo POST   http://localhost:5000/api/admin/achievements
echo PUT    http://localhost:5000/api/admin/achievements/:id
echo DELETE http://localhost:5000/api/admin/achievements/:id
echo.
pause
goto menu

:invalid
echo ❌ Invalid option
pause
goto menu

:exit
echo 👋 Goodbye!
exit /b
