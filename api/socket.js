const { Server } = require('socket.io');
const { v4: uuidv4 } = require('uuid');

// In-memory storage (in production, use a database)
const projects = new Map();
const activeUsers = new Map();

let io;

module.exports = (req, res) => {
  if (!io) {
    io = new Server(res.socket.server, {
      path: '/api/socket',
      addTrailingSlash: false,
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });

    res.socket.server.io = io;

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
  }

  res.end();
};

// Export functions for API routes
module.exports.projects = projects;
module.exports.activeUsers = activeUsers;