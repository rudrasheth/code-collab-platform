const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

// In-memory storage (in production, use a database)
const projects = new Map();
const activeUsers = new Map();

// Project management
app.post('/api/projects', (req, res) => {
  const { name, language, initialCode } = req.body;
  const projectId = uuidv4();

  const project = {
    id: projectId,
    name,
    language: language || 'javascript',
    code: initialCode || '// Welcome to CodeCollab!\n// Start coding here...\n',
    collaborators: [],
    createdAt: new Date(),
    lastModified: new Date()
  };

  projects.set(projectId, project);
  res.json(project);
});

app.get('/api/projects/:id', (req, res) => {
  const project = projects.get(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(project);
});

app.get('/api/projects', (req, res) => {
  res.json(Array.from(projects.values()));
});

// Socket.io for real-time collaboration
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-project', (projectId) => {
    socket.join(projectId);

    // Add user to active users
    if (!activeUsers.has(projectId)) {
      activeUsers.set(projectId, new Set());
    }
    activeUsers.get(projectId).add(socket.id);

    // Notify others in the project
    socket.to(projectId).emit('user-joined', { userId: socket.id });

    // Send current project state
    const project = projects.get(projectId);
    if (project) {
      socket.emit('project-state', project);
    }

    // Send active users count
    const userCount = activeUsers.get(projectId).size;
    io.to(projectId).emit('users-count', userCount);
  });

  socket.on('code-change', (data) => {
    const { projectId, code, cursor } = data;

    // Update project code
    const project = projects.get(projectId);
    if (project) {
      project.code = code;
      project.lastModified = new Date();
    }

    // Broadcast to other users in the project
    socket.to(projectId).emit('code-change', {
      code,
      cursor,
      userId: socket.id
    });
  });

  socket.on('cursor-move', (data) => {
    const { projectId, cursor } = data;
    socket.to(projectId).emit('cursor-move', {
      cursor,
      userId: socket.id
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);

    // Remove user from all projects
    activeUsers.forEach((users, projectId) => {
      if (users.has(socket.id)) {
        users.delete(socket.id);
        socket.to(projectId).emit('user-left', { userId: socket.id });
        io.to(projectId).emit('users-count', users.size);
      }
    });
  });
});

const PORT = process.env.PORT || 9999;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Code Collaboration Platform ready!`);
});