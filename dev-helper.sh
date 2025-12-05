#!/bin/bash

# Portfolio Development Helper Script
# This script provides shortcuts for common development tasks

echo "🎨 Portfolio Developer Helper"
echo "=============================="
echo ""

# Function to check if MongoDB is running
check_mongodb() {
    if pgrep -x "mongod" > /dev/null
    then
        echo "✅ MongoDB is running"
        return 0
    else
        echo "❌ MongoDB is not running"
        echo "💡 Start it with: mongod"
        return 1
    fi
}

# Function to check if Node.js is installed
check_node() {
    if command -v node &> /dev/null
    then
        echo "✅ Node.js is installed: $(node --version)"
        return 0
    else
        echo "❌ Node.js is not installed"
        echo "💡 Install from: https://nodejs.org"
        return 1
    fi
}

# Main menu
echo "Choose an option:"
echo "1. Install all dependencies"
echo "2. Seed database"
echo "3. Start backend server"
echo "4. Start frontend server"
echo "5. Start both servers"
echo "6. Build for production"
echo "7. Check system requirements"
echo "8. Reset database"
echo "9. View API endpoints"
echo "0. Exit"
echo ""
read -p "Enter option: " option

case $option in
    1)
        echo "📦 Installing dependencies..."
        cd server && npm install && echo "✅ Backend dependencies installed"
        cd ../client && npm install && echo "✅ Frontend dependencies installed"
        cd ..
        ;;
    2)
        echo "🌱 Seeding database..."
        cd server && npm run seed
        cd ..
        ;;
    3)
        echo "🚀 Starting backend server..."
        cd server && npm run dev
        ;;
    4)
        echo "🚀 Starting frontend server..."
        cd client && npm run dev
        ;;
    5)
        echo "🚀 Starting both servers..."
        echo "Backend will run in this terminal"
        echo "Open a new terminal and run: cd client && npm run dev"
        cd server && npm run dev
        ;;
    6)
        echo "🏗️ Building for production..."
        cd client && npm run build
        echo "✅ Build complete! Files are in client/dist/"
        cd ..
        ;;
    7)
        echo "🔍 Checking system requirements..."
        check_node
        check_mongodb
        ;;
    8)
        echo "⚠️  This will delete all data and reseed the database"
        read -p "Are you sure? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            cd server && npm run seed
            cd ..
        else
            echo "Cancelled"
        fi
        ;;
    9)
        echo "📡 API Endpoints:"
        echo ""
        echo "PUBLIC ENDPOINTS:"
        echo "GET  http://localhost:5000/api/skills"
        echo "GET  http://localhost:5000/api/projects"
        echo "GET  http://localhost:5000/api/achievements"
        echo "POST http://localhost:5000/api/contact"
        echo ""
        echo "ADMIN ENDPOINTS:"
        echo "POST   http://localhost:5000/api/admin/skills"
        echo "PUT    http://localhost:5000/api/admin/skills/:id"
        echo "DELETE http://localhost:5000/api/admin/skills/:id"
        echo "POST   http://localhost:5000/api/admin/projects"
        echo "PUT    http://localhost:5000/api/admin/projects/:id"
        echo "DELETE http://localhost:5000/api/admin/projects/:id"
        echo "POST   http://localhost:5000/api/admin/achievements"
        echo "PUT    http://localhost:5000/api/admin/achievements/:id"
        echo "DELETE http://localhost:5000/api/admin/achievements/:id"
        ;;
    0)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid option"
        ;;
esac
