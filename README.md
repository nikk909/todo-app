# 📝 Todo App

A clean and elegant todo list application built with native HTML, CSS, and JavaScript.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Quick add new todo items
- ✔️ **Mark Complete** - Toggle tasks between complete/incomplete
- 🗑️ **Delete Tasks** - Remove unwanted tasks
- 💾 **Data Persistence** - LocalStorage saves your data across sessions

### Advanced Features
- 🔍 **Smart Filters** - View all/active/completed tasks
- 📊 **Task Statistics** - Real-time task count display
- 🧹 **Batch Operations** - Clear completed/clear all
- 📱 **Responsive Design** - Perfect on desktop and mobile

### Design Highlights
- 🎨 **Modern Gradient Background** - Beautiful purple gradient
- 💫 **Smooth Animations** - Hover effects and transitions
- 🔘 **Custom Checkbox** - Round checkbox with checkmark animation
- 🎯 **User Friendly** - Confirmation dialogs prevent accidental deletion

## 🚀 Quick Start

### Online Access
Simply open `index.html` in your browser.

### Local Deployment
```bash
# Clone the repository
git clone https://github.com/nikk909/todo-app.git

# Navigate to project directory
cd todo-app

# Run with any HTTP server (optional)
# Method 1: Using Python
python -m http.server 8000

# Method 2: Using Node.js
npx serve

# Method 3: Direct open
# Double-click index.html to open
```

Visit `http://localhost:8000` or open `index.html` directly

## 📁 Project Structure

```
todo-app/
├── index.html          # Main page - HTML structure
├── style.css           # Stylesheet - All CSS styles
├── script.js           # Script file - Logic and interactions
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

### File Description

#### `index.html` - Page Structure
- Defines the HTML structure
- Contains form, task list, filter buttons, etc.
- Links CSS and JavaScript files

#### `style.css` - Style Design
- Gradient background and card layout
- Custom checkbox and button styles
- Animation effects and responsive design
- Mobile adaptation (@media queries)

#### `script.js` - Business Logic
- CRUD operations for tasks
- LocalStorage data persistence
- Filter and batch operation features
- Event binding and state management

## 💡 User Guide

### Adding Tasks
1. Type task content in the input field
2. Click **"Add +"** button or press `Enter`
3. Task appears at the top of the list

### Managing Tasks
- **Mark Complete**: Click the round checkbox or **"Complete"** button
- **Unmark**: Click checkbox or **"Undo"** button again
- **Delete Task**: Hover over task and click **"Delete"** button

### Filtering Tasks
- **All** - Show all tasks
- **Active** - Show only incomplete tasks
- **Completed** - Show only completed tasks

### Batch Operations
- **Clear Completed** - Remove all completed tasks
- **Clear All** - Remove all tasks (requires confirmation)

## 🛠️ Technical Implementation

### Data Storage
Uses browser's `localStorage` API for data persistence:

```javascript
// Save data
localStorage.setItem('todos_data', JSON.stringify(todos));

// Load data
const data = localStorage.getItem('todos_data');
todos = JSON.parse(data);
```

### Task Data Structure
```javascript
{
  id: 1234567890,              // Unique identifier (timestamp)
  text: "Task content",        // Task text
  completed: false,            // Completion status
  createdAt: "2025-10-26..."   // Creation time
}
```

### Core Function Implementation

#### Add Task
```javascript
function handleAddTodo(e) {
    e.preventDefault();
    const text = input.value.trim();
    
    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.unshift(todo);
    saveToStorage();
    renderTodos();
}
```

#### Toggle Completion
```javascript
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveToStorage();
        renderTodos();
    }
}
```

#### Filter Tasks
```javascript
if (currentFilter === 'active') {
    filteredTodos = todos.filter(t => !t.completed);
} else if (currentFilter === 'completed') {
    filteredTodos = todos.filter(t => t.completed);
}
```

## 🎨 Style Features

### Color Scheme
- **Primary**: Gradient purple `#667eea` → `#764ba2`
- **Complete Button**: Green `#48bb78`
- **Delete Button**: Red `#fc8181`
- **Text Color**: Dark gray `#2d3748`

### Animation Effects
- Slide-in animation when adding tasks
- Scale effect on button hover
- Shadow changes on card hover
- Fade in/out for checkbox checkmark

### Responsive Breakpoint
```css
@media (max-width: 640px) {
  /* Mobile styles */
}
```

## 🔒 Security

### XSS Protection
All user input is HTML-escaped:

```javascript
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
```

### Error Handling
LocalStorage operations wrapped in try-catch:

```javascript
try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
} catch (e) {
    console.error('Save failed:', e);
}
```

## 📱 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### Required Browser Features
- localStorage API
- ES6+ syntax (arrow functions, template literals, destructuring, etc.)
- CSS Grid / Flexbox
- CSS animations and transitions

## 🚧 Known Limitations

1. **Storage Capacity**: localStorage typically limited to 5-10MB
2. **Cross-Device Sync**: Data only stored locally, no cloud sync
3. **Multi-Tab Sync**: Data doesn't sync in real-time between tabs

## 🔮 Future Plans

- [ ] Add task editing feature
- [ ] Support task priority levels
- [ ] Add task categories/tags
- [ ] Task due date reminders
- [ ] Drag-and-drop sorting
- [ ] Import/export data
- [ ] Dark mode toggle
- [ ] Cloud data synchronization

## 🤝 Contributing

Issues and Pull Requests are welcome!

1. Fork this repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details

## 👨‍💻 Author

- Developer: nikk909
- GitHub: https://github.com/nikk909
- Email: yinghua253659@163.com
- Project URL: https://github.com/nikk909/todo-app

## 🙏 Acknowledgments

- Design inspired by modern todo applications
- Built with vanilla JavaScript, no frameworks
- Thanks to all contributors for their support

---

⭐ If this project helps you, please give it a Star!

**Happy Organizing! 📝✨**
