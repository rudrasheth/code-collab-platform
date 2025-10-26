# CodeCollab - Real-time Code Collaboration Platform

A modern, feature-rich web application that enables real-time collaborative coding. Built with React, Node.js, Socket.io, and Monaco Editor - the same editor that powers VS Code.

## 🚀 Features

### Core Functionality
- **Real-time Collaboration**: Multiple users can edit the same code simultaneously
- **Syntax Highlighting**: Support for 8+ programming languages with Monaco Editor
- **Project Management**: Create, organize, and manage multiple coding projects
- **Live Cursor Tracking**: See other users' cursor positions in real-time
- **Instant Code Sync**: Changes are instantly synchronized across all connected users

### Supported Languages
- JavaScript
- TypeScript
- Python
- Java
- C++
- HTML
- CSS
- JSON

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Project Templates**: Quick-start templates for different languages
- **Code Statistics**: Track lines of code, project statistics, and collaboration metrics

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Monaco Editor** (VS Code editor)
- **Socket.io Client** for real-time communication
- **React Router** for navigation
- **CSS3** with modern animations and transitions

### Backend
- **Node.js** with Express
- **Socket.io** for WebSocket connections
- **CORS** enabled for cross-origin requests
- **RESTful API** for project management

### Development Tools
- **TypeScript** for type safety
- **ESLint** for code quality
- **Concurrently** for running multiple processes
- **Nodemon** for development auto-restart

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Clone and Install
```bash
# Clone the repository
git clone <your-repo-url>
cd code-collab-platform

# Install dependencies for both client and server
npm run install-all

# Or install manually
npm install
cd client
npm install
cd ..
```

### Start the Application
```bash
# Start both client and server concurrently
npm start

# Or start individually
npm run server  # Starts backend on port 5000
npm run client  # Starts frontend on port 3000
```

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🎯 How to Use

### 1. Create a New Project
- Click "Create" in the navigation
- Enter a project name
- Select programming language
- Choose a template or start from scratch
- Click "Create Project"

### 2. Collaborate in Real-time
- Open any project to enter the code editor
- Share the project URL with team members
- See changes instantly as others type
- View active users and their cursors

### 3. Manage Projects
- View all projects on the dashboard
- Filter by programming language
- See project statistics and metadata
- Open projects directly from the dashboard

## 🏗️ Project Structure

```
code-collab-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── CodeEditor.tsx
│   │   │   ├── ProjectList.tsx
│   │   │   └── CreateProject.tsx
│   │   ├── App.tsx         # Main app component
│   │   ├── App.css         # Global styles
│   │   └── index.tsx       # App entry point
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── server/                 # Node.js backend
│   └── index.js           # Express server and Socket.io
├── package.json           # Root dependencies and scripts
└── README.md              # This file
```

## 🔧 API Endpoints

### Projects
- `POST /api/projects` - Create a new project
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get a specific project

### Socket.io Events
- `join-project` - Join a project room
- `code-change` - Broadcast code changes
- `cursor-move` - Share cursor position
- `users-count` - Update active user count

## 🎨 Features Demonstrated for Resume

### Frontend Development
- **React Hooks**: useState, useEffect, useRef for state management
- **TypeScript**: Type-safe development with interfaces and generics
- **Component Architecture**: Reusable, modular React components
- **Routing**: Client-side navigation with React Router
- **State Management**: Efficient state handling and data flow

### Backend Development
- **RESTful APIs**: Well-designed API endpoints
- **Real-time Communication**: WebSocket implementation with Socket.io
- **Data Management**: In-memory storage with Map data structures
- **Event-driven Architecture**: Event handling and broadcasting

### Modern Web Technologies
- **WebSocket**: Real-time bidirectional communication
- **Responsive Design**: Mobile-first, cross-device compatibility
- **Modern CSS**: Flexbox, Grid, animations, and transitions
- **Code Editor Integration**: Monaco Editor configuration and customization

### Development Best Practices
- **Error Handling**: Comprehensive error management
- **User Experience**: Loading states, smooth animations, feedback
- **Code Organization**: Clean, maintainable project structure
- **Performance**: Optimized rendering and efficient algorithms

## 🧪 Testing

```bash
# Run frontend tests
cd client
npm test

# Run tests in watch mode
npm run test:watch

# Generate test coverage
npm run test:coverage
```

## 🚀 Deployment

### Build for Production
```bash
# Build the React application
npm run build

# The build files will be in client/build/
```

### Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📈 Future Enhancements

- [ ] User authentication and profiles
- [ ] Code execution sandbox
- [ ] Version control integration (Git)
- [ ] File system operations (create, delete, rename files)
- [ ] Voice/video chat integration
- [ ] Code completion and IntelliSense
- [ ] Dark/light theme toggle
- [ ] Code sharing and embedding
- [ ] Team management features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Interview Talking Points

### Technical Questions You Can Answer:

1. **How does real-time collaboration work?**
   - Socket.io for WebSocket connections
   - Event-driven architecture for instant updates
   - Room-based communication for project isolation

2. **How did you handle state management?**
   - React hooks for local component state
   - Socket.io events for cross-client synchronization
   - Optimistic updates for better UX

3. **What challenges did you face?**
   - Real-time conflict resolution
   - Performance optimization for large code files
   - Cross-browser compatibility

4. **How is the project structured?**
   - Component-based architecture
   - Separation of concerns (frontend/backend)
   - RESTful API design principles

5. **What makes this project unique?**
   - Real-time collaboration features
   - Professional code editing experience
   - Modern, responsive design
   - Production-ready architecture

## 📞 Contact

Feel free to reach out if you have questions or want to discuss the project!

- **GitHub**: [Your GitHub Profile]
- **LinkedIn**: [Your LinkedIn Profile]
- **Email**: [Your Email]

---

**Built with ❤️ for developers who love collaborative coding!**