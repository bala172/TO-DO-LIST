# Attractive To-Do List

A beautiful, feature-rich to-do list application built with Node.js, Express.js, and modern HTML/CSS.

## Features

✨ **Modern UI**
- Beautiful gradient design with smooth animations
- Responsive layout for desktop, tablet, and mobile
- Clean, intuitive interface with Bootstrap icons

📊 **Statistics Dashboard**
- Total tasks counter
- Completed tasks tracker
- Pending tasks indicator
- Visual progress ring showing completion percentage

✅ **Task Management**
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as complete/incomplete
- Filter tasks by status (All, Active, Completed)

🎨 **Design Features**
- Smooth transitions and animations
- Hover effects for better UX
- Color-coded task states
- Empty state messaging
- Mobile-responsive design

## Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS with Bootstrap icons
- **Database**: In-memory storage (can be extended with SQLite)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (usually comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd project
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

### Usage

1. **Add a Task**: Type in the input field and click "Add Task" or press Enter
2. **Mark as Complete**: Click the checkbox next to a task
3. **Edit a Task**: Click the "Edit" button and update the task text
4. **Delete a Task**: Click the "Delete" button to remove a task
5. **Filter Tasks**: Use the filter buttons to view All, Active, or Completed tasks
6. **Track Progress**: Watch the statistics update in real-time

## Project Structure

```
project/
├── package.json          # Project dependencies and scripts
├── server.js             # Express server and API routes
├── public/
│   ├── index.html        # Main HTML file
│   ├── style.css         # Stylesheet with animations
│   └── script.js         # Frontend JavaScript
└── README.md             # This file
```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Future Enhancements

- [ ] Database integration (SQLite/MongoDB)
- [ ] User authentication
- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Dark mode
- [ ] Export/import functionality
- [ ] Keyboard shortcuts
- [ ] Task priorities

## License

MIT License

## Author

Created with ❤️ using Node.js and Express
