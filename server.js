const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// In-memory database
let tasks = [
    { id: 1, title: 'Learn Node.js', completed: false, createdAt: new Date() },
    { id: 2, title: 'Build a To-Do App', completed: false, createdAt: new Date() },
    { id: 3, title: 'Master Express.js', completed: true, createdAt: new Date() }
];

let nextId = 4;

// Routes
// GET all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// GET single task
app.get('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
});

// POST new task
app.post('/api/tasks', (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
        id: nextId++,
        title: req.body.title,
        completed: false,
        createdAt: new Date()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT update task
app.put('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (req.body.title) task.title = req.body.title;
    if (typeof req.body.completed !== 'undefined') task.completed = req.body.completed;

    res.json(task);
});

// DELETE task
app.delete('/api/tasks/:id', (req, res) => {
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Task not found' });

    const deletedTask = tasks.splice(index, 1);
    res.json(deletedTask[0]);
});

// Serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to quit');
});
