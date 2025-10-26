# 📝 待办事项应用

一个简洁优雅的待办事项管理应用，使用原生 HTML、CSS 和 JavaScript 开发。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ 功能特性

### 核心功能
- ✅ **添加任务** - 快速添加新的待办事项
- ✔️ **完成标记** - 标记任务为已完成/未完成
- 🗑️ **删除任务** - 删除不需要的任务
- 💾 **数据持久化** - 使用 localStorage 本地存储，刷新不丢失

### 高级功能
- 🔍 **智能筛选** - 查看全部/未完成/已完成任务
- 📊 **任务统计** - 实时显示任务总数
- 🧹 **批量操作** - 清除已完成/清空所有
- 📱 **响应式设计** - 完美适配桌面端和移动端

### 设计亮点
- 🎨 **现代渐变背景** - 紫色渐变视觉效果
- 💫 **流畅动画** - 悬停效果和交互动画
- 🔘 **自定义复选框** - 圆形复选框带对勾动画
- 🎯 **用户友好** - 操作确认提示，防止误删除

## 🚀 快速开始

### 在线访问
直接用浏览器打开 `index.html` 文件即可使用。

### 本地部署
```bash
# 克隆项目
git clone https://github.com/nikk909/todo-app.git

# 进入项目目录
cd todo-app

# 使用任意 HTTP 服务器运行（可选）
# 方法1: 使用 Python
python -m http.server 8000

# 方法2: 使用 Node.js
npx serve

# 方法3: 直接双击 index.html 打开
```

访问 `http://localhost:8000` 或直接打开 `index.html`

## 📁 项目结构

```
work2/
├── index.html          # 主页面 - 应用的 HTML 结构
├── style.css           # 样式文件 - 所有 CSS 样式
├── script.js           # 脚本文件 - 应用逻辑和交互
└── README.md           # 项目说明文档
```

### 文件说明

#### `index.html` - 页面结构
- 定义应用的 HTML 结构
- 包含表单、任务列表、筛选按钮等元素
- 引入 CSS 和 JavaScript 文件

#### `style.css` - 样式设计
- 渐变背景和卡片式布局
- 自定义复选框和按钮样式
- 动画效果和响应式设计
- 移动端适配（@media 查询）

#### `script.js` - 业务逻辑
- 任务的增删改查（CRUD）操作
- localStorage 数据持久化
- 筛选和批量操作功能
- 事件绑定和状态管理

## 💡 使用指南

### 添加任务
1. 在输入框中输入任务内容
2. 点击 **"添加 +"** 按钮或按 `Enter` 键
3. 任务会出现在列表顶部

### 管理任务
- **标记完成**: 点击任务左侧的圆形复选框或右侧的 **"完成"** 按钮
- **取消完成**: 再次点击复选框或 **"取消完成"** 按钮
- **删除任务**: 鼠标悬停在任务上，点击 **"删除"** 按钮

### 筛选任务
- **全部** - 显示所有任务
- **未完成** - 只显示待办任务
- **已完成** - 只显示已完成的任务

### 批量操作
- **清除已完成** - 删除所有已完成的任务
- **清空所有** - 清空所有任务（需确认）

## 🛠️ 技术实现

### 数据存储
使用浏览器的 `localStorage` API 进行数据持久化：

```javascript
// 保存数据
localStorage.setItem('todos_data', JSON.stringify(todos));

// 读取数据
const data = localStorage.getItem('todos_data');
todos = JSON.parse(data);
```

### 任务数据结构
```javascript
{
  id: 1234567890,              // 唯一标识（时间戳）
  text: "任务内容",            // 任务文本
  completed: false,            // 完成状态
  createdAt: "2025-10-26..."   // 创建时间
}
```

### 核心功能实现

#### 添加任务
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

#### 切换完成状态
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

#### 筛选任务
```javascript
if (currentFilter === 'active') {
    filteredTodos = todos.filter(t => !t.completed);
} else if (currentFilter === 'completed') {
    filteredTodos = todos.filter(t => t.completed);
}
```

## 🎨 样式特点

### 配色方案
- **主色调**: 渐变紫色 `#667eea` → `#764ba2`
- **完成按钮**: 绿色 `#48bb78`
- **删除按钮**: 红色 `#fc8181`
- **文字颜色**: 深灰 `#2d3748`

### 动画效果
- 任务添加时的滑入动画
- 按钮悬停时的放大效果
- 卡片悬停时的阴影变化
- 复选框对勾的淡入淡出

### 响应式断点
```css
@media (max-width: 640px) {
  /* 移动端样式 */
}
```

## 🔒 安全性

### XSS 防护
所有用户输入都经过 HTML 转义处理：

```javascript
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
```

### 错误处理
localStorage 操作使用 try-catch 包裹，防止存储异常：

```javascript
try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
} catch (e) {
    console.error('保存失败:', e);
}
```

## 📱 浏览器兼容性

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ 移动端浏览器（iOS Safari, Chrome Mobile）

### 依赖的浏览器特性
- localStorage API
- ES6+ 语法（箭头函数、模板字符串、解构等）
- CSS Grid / Flexbox
- CSS 动画和过渡

## 🚧 已知限制

1. **存储容量**: localStorage 通常限制在 5-10MB
2. **跨设备同步**: 数据仅存储在本地，不支持云同步
3. **多标签同步**: 多个标签页之间的数据不会实时同步

## 🔮 未来计划

- [ ] 添加任务编辑功能
- [ ] 支持任务优先级
- [ ] 添加任务分类/标签
- [ ] 任务到期时间提醒
- [ ] 拖拽排序功能
- [ ] 导入/导出数据
- [ ] 深色模式切换
- [ ] 数据云端同步

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 开源协议

本项目采用 MIT 协议开源 - 详见 [LICENSE](LICENSE) 文件

## 👨‍💻 作者

- 开发者：nikk909
- GitHub：https://github.com/nikk909
- 邮箱：yinghua253659@163.com
- 项目地址：https://github.com/nikk909/todo-app

## 🙏 致谢

- 设计灵感来自现代化的待办事项应用
- 使用原生 JavaScript 实现，无任何框架依赖
- 感谢所有贡献者的支持

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！

**祝你使用愉快！📝✨**

