// 待办事项应用
(function() {
    'use strict';

    // DOM 元素
    const form = document.getElementById('todo-form');
    const input = document.getElementById('new-todo');
    const todoList = document.getElementById('todo-list');
    const emptyState = document.getElementById('empty-state');
    const totalCount = document.getElementById('total-count');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clearCompletedBtn = document.getElementById('clear-completed');
    const clearAllBtn = document.getElementById('clear-all');

    // 状态管理
    let todos = [];
    let currentFilter = 'all';
    const STORAGE_KEY = 'todos_data';

    // 初始化
    function init() {
        loadFromStorage();
        renderTodos();
        bindEvents();
    }

    // 绑定事件
    function bindEvents() {
        // 添加任务
        form.addEventListener('submit', handleAddTodo);

        // 筛选按钮
        filterBtns.forEach(btn => {
            btn.addEventListener('click', handleFilter);
        });

        // 清除按钮
        clearCompletedBtn.addEventListener('click', clearCompleted);
        clearAllBtn.addEventListener('click', clearAll);
    }

    // 添加任务
    function handleAddTodo(e) {
        e.preventDefault();
        const text = input.value.trim();
        
        if (text === '') return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        todos.unshift(todo); // 新任务放在最前面
        input.value = '';
        input.focus();
        
        saveToStorage();
        renderTodos();
    }

    // 切换完成状态
    function toggleTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            saveToStorage();
            renderTodos();
        }
    }

    // 删除任务
    function deleteTodo(id) {
        todos = todos.filter(t => t.id !== id);
        saveToStorage();
        renderTodos();
    }

    // 筛选处理
    function handleFilter(e) {
        const filter = e.target.dataset.filter;
        currentFilter = filter;

        // 更新按钮状态
        filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        renderTodos();
    }

    // 清除已完成
    function clearCompleted() {
        if (!confirm('确定要清除所有已完成的任务吗？')) return;
        
        todos = todos.filter(t => !t.completed);
        saveToStorage();
        renderTodos();
    }

    // 清空所有
    function clearAll() {
        if (!confirm('确定要清空所有任务吗？此操作不可恢复！')) return;
        
        todos = [];
        saveToStorage();
        renderTodos();
    }

    // 渲染任务列表
    function renderTodos() {
        // 筛选任务
        let filteredTodos = todos;
        if (currentFilter === 'active') {
            filteredTodos = todos.filter(t => !t.completed);
        } else if (currentFilter === 'completed') {
            filteredTodos = todos.filter(t => t.completed);
        }

        // 更新统计
        totalCount.textContent = todos.length;

        // 显示/隐藏空状态
        if (filteredTodos.length === 0) {
            todoList.innerHTML = '';
            emptyState.classList.add('show');
            return;
        }

        emptyState.classList.remove('show');

        // 渲染列表
        todoList.innerHTML = filteredTodos.map(todo => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <div class="todo-checkbox" onclick="app.toggleTodo(${todo.id})"></div>
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                <div class="todo-actions">
                    <button class="btn-complete" onclick="app.toggleTodo(${todo.id})">
                        ${todo.completed ? '取消完成' : '完成'}
                    </button>
                    <button class="btn-delete" onclick="app.deleteTodo(${todo.id})">删除</button>
                </div>
            </li>
        `).join('');
    }

    // 本地存储
    function saveToStorage() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch (e) {
            console.error('保存失败:', e);
        }
    }

    function loadFromStorage() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                todos = JSON.parse(data);
            } else {
                // 首次使用，添加示例数据
                todos = [
                    {
                        id: Date.now() + 1,
                        text: '上课',
                        completed: false,
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: Date.now() + 2,
                        text: '上课',
                        completed: true,
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: Date.now() + 3,
                        text: '看书',
                        completed: false,
                        createdAt: new Date().toISOString()
                    }
                ];
                saveToStorage();
            }
        } catch (e) {
            console.error('加载失败:', e);
            todos = [];
        }
    }

    // HTML 转义（防止 XSS）
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // 暴露公共方法
    window.app = {
        toggleTodo,
        deleteTodo
    };

    // 启动应用
    document.addEventListener('DOMContentLoaded', init);

})();

