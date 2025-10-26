const { v4: uuidv4 } = require('uuid');

// In-memory storage (in production, use a database)
const projects = new Map();

// Create project
module.exports = (req, res) => {
  if (req.method === 'POST') {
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
    res.status(201).json(project);
  } else if (req.method === 'GET') {
    const { id } = req.query;

    if (id) {
      // Get specific project
      const project = projects.get(id);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json(project);
    } else {
      // Get all projects
      res.json(Array.from(projects.values()));
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
};