// Global variables
let tasks = [];
let currentFilter = 'all';

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');
const progressPercentEl = document.getElementById('progressPercent');

// Event listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});

// Load tasks from server
async function loadTasks() {
    try {
        const response = await fetch('/api/tasks');
        tasks = await response.json();
        renderTasks();
        updateStats();
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

// Add new task
async function addTask() {
    const title = taskInput.value.trim();

    if (!title) {
        taskInput.focus();
        return;
    }

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title })
        });

        if (response.ok) {
            const newTask = await response.json();
            tasks.push(newTask);
            taskInput.value = '';
            taskInput.focus();
            renderTasks();
            updateStats();

            // Animate new task
            setTimeout(() => {
                const newTaskEl = document.querySelector(`[data-id="${newTask.id}"]`);
                if (newTaskEl) newTaskEl.style.animation = 'slideIn 0.4s ease-out';
            }, 0);
        }
    } catch (error) {
        console.error('Error adding task:', error);
    }
}

// Toggle task completion
async function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed: !task.completed })
        });

        if (response.ok) {
            task.completed = !task.completed;
            renderTasks();
            updateStats();
        }
    } catch (error) {
        console.error('Error toggling task:', error);
    }
}

// Edit task
async function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const newTitle = prompt('Edit task:', task.title);
    if (newTitle === null || newTitle.trim() === '') return;

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title: newTitle.trim() })
        });

        if (response.ok) {
            task.title = newTitle.trim();
            renderTasks();
            updateStats();
        }
    } catch (error) {
        console.error('Error editing task:', error);
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            tasks = tasks.filter(t => t.id !== id);
            renderTasks();
            updateStats();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// Filter tasks based on current filter
function getFilteredTasks() {
    switch (currentFilter) {
        case 'active':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        case 'all':
        default:
            return tasks;
    }
}

// Render tasks
function renderTasks() {
    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '';
        emptyState.style.display = currentFilter === 'all' && tasks.length === 0 ? 'block' : 'none';
        return;
    }

    emptyState.style.display = 'none';
    tasksList.innerHTML = filteredTasks.map(task => `
    <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
      <input 
        type="checkbox" 
        class="task-checkbox" 
        ${task.completed ? 'checked' : ''}
        onchange="toggleTask(${task.id})"
      >
      <div class="task-text">${escapeHtml(task.title)}</div>
      <div class="task-actions">
        <button class="task-btn btn-edit" onclick="editTask(${task.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="task-btn btn-delete" onclick="deleteTask(${task.id})">
          <i class="bi bi-trash"></i> Delete
        </button>
      </div>
    </div>
  `).join('');
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;
    progressPercentEl.textContent = progress + '%';

    // Update progress ring
    const circle = document.querySelector('.progress-ring circle:last-child');
    if (circle) {
        const circumference = 2 * Math.PI * 27; // radius = 27
        const offset = circumference - (progress / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
