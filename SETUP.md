# Quick Setup Guide for CodeCollab

## 🚀 Simple Setup Instructions

The application is having some port conflicts. Here's how to get it running:

### Step 1: Install Dependencies
```bash
cd code-collab-platform
npm install
cd client
npm install
cd ..
```

### Step 2: Start the Backend Server
```bash
# Open a new terminal window
cd code-collab-platform
node server/index.js
```

If you get a port error, the server will try to use port 5555 by default.

### Step 3: Start the Frontend (in another terminal)
```bash
# Open another terminal window
cd code-collab-platform/client
npm start
```

The frontend will run on http://localhost:3000

## 🔧 Port Configuration

The current configuration uses:
- **Frontend**: http://localhost:3000 (React)
- **Backend**: http://localhost:5555 (Node.js + Socket.io)

## 📱 How to Use

1. **Open your browser** and go to http://localhost:3000
2. **Create a new project** by clicking "Create" in the navigation
3. **Choose a programming language** and template
4. **Start coding** - the editor supports real-time collaboration
5. **Share the project URL** with others to collaborate

## 🎯 Features to Try

- ✅ Create projects with different language templates
- ✅ Real-time code editing with Monaco Editor
- ✅ Share projects with team members
- ✅ See active collaborators in real-time
- ✅ Professional code editing experience

## 🐛 Troubleshooting

### If ports are already in use:
1. Close all other applications using those ports
2. Or change the port in `server/index.js` (line 125)
3. Update the corresponding port numbers in the client files

### If you see connection errors:
1. Make sure both servers are running
2. Check that the ports match between client and server
3. Try refreshing the browser

## 📋 Project Files Created

The project includes:
- ✅ **React Frontend** with TypeScript
- ✅ **Node.js Backend** with Express and Socket.io
- ✅ **Monaco Editor** integration (VS Code editor)
- ✅ **Real-time collaboration** features
- ✅ **Modern UI** with responsive design
- ✅ **Project management** system

## 🎨 Resume Highlights

This project demonstrates:
- **Full-stack development** (React + Node.js)
- **Real-time features** with WebSockets
- **Professional code editor** integration
- **Modern development practices** (TypeScript, ES6+, etc.)
- **Responsive design** and UX best practices
- **API design** and state management

Perfect for front-end development interviews! 🚀