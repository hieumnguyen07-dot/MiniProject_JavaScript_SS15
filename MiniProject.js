
let tasks = [];
let editingId = null;

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const completedCountEl = document.getElementById('completedCount');
const totalCountEl = document.getElementById('totalCount');
const footer = document.querySelector('.footer');

function renderTasks() {
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <div class="empty-state-text">Chưa có công việc nào. Hãy thêm công việc mới!</div>
            </div>
        `;
    } else {
        taskList.innerHTML = '';
        tasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.dataset.id = task.id;

            if (editingId === task.id) {
                taskItem.classList.add('editing');
                taskItem.innerHTML = `
                    <input type="text" class="task-edit-input" value="${task.text}" id="editInput">
                    <div class="task-actions">
                        <button class="btn-save" onclick="saveEdit(${task.id})">Lưu</button>
                        <button class="btn-cancel" onclick="cancelEdit()">Hủy</button>
                    </div>
                `;
                setTimeout(() => document.getElementById('editInput').focus(), 0);
                
                const editInput = taskItem.querySelector('#editInput');
                editInput.onkeydown = (e) => {
                    if (e.key === 'Enter') saveEdit(task.id);
                    if (e.key === 'Escape') cancelEdit();
                };
            } else {
                
                taskItem.innerHTML = `
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                           onclick="toggleTask(${task.id})">
                    <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
                    <div class="task-actions">
                        <button class="btn-edit" onclick="startEdit(${task.id})">✏️ Sửa</button>
                        <button class="btn-delete" onclick="deleteTask(${task.id})">🗑️ Xóa</button>
                    </div>
                `;
            }
            taskList.appendChild(taskItem);
        });
    }
    updateFooter();
}

function addTask() {
    const text = taskInput.value.trim();
    
    if (text === "") {
        alert("Vui lòng nhập tên công việc!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

function deleteTask(id) {
    if (confirm("Bạn có chắc chắn muốn xóa công việc này không?")) {
        tasks = tasks.filter(task => task.id !== id);
        renderTasks();
    }
}

function startEdit(id) {
    editingId = id;
    renderTasks();
}

function cancelEdit() {
    editingId = null;
    renderTasks();
}

function saveEdit(id) {
    const editInput = document.getElementById('editInput');
    const newText = editInput.value.trim();

    if (newText === "") {
        alert("Tên công việc không được để trống!");
        return;
    }

    tasks = tasks.map(task => 
        task.id === id ? { ...task, text: newText } : task
    );
    editingId = null;
    renderTasks();
}

function updateFooter() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    completedCountEl.textContent = completed;
    totalCountEl.textContent = total;

    const oldBadge = document.querySelector('.completion-badge');
    if (oldBadge) oldBadge.remove();

    if (total > 0 && completed === total) {
        const badge = document.createElement('div');
        badge.className = 'completion-badge';
        badge.innerHTML = `<span class="check-icon">✓</span> Hoàn thành tất cả`;
        footer.appendChild(badge);
    }
}
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});
renderTasks();