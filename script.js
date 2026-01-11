// Estado de la aplicación
let tasks = [];
let currentEditingTaskId = null;
let currentPriorityFilter = 'all';

// Referencias a elementos del DOM
const btnAddTask = document.getElementById('btnAddTask');
const taskModal = document.getElementById('taskModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskDescription = document.getElementById('taskDescription');
const taskPriority = document.getElementById('taskPriority');
const taskDueDate = document.getElementById('taskDueDate');
const taskId = document.getElementById('taskId');
const modalTitle = document.getElementById('modalTitle');
const priorityFilter = document.getElementById('priorityFilter');

// Contenedores de tareas
const tasksTodo = document.getElementById('tasks-todo');
const tasksInProgress = document.getElementById('tasks-in-progress');
const tasksCompleted = document.getElementById('tasks-completed');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
    setupEventListeners();
    setupDragAndDrop();
});

// Event Listeners
function setupEventListeners() {
    btnAddTask.addEventListener('click', () => openModal());
    closeModal.addEventListener('click', closeModalHandler);
    cancelBtn.addEventListener('click', closeModalHandler);
    taskForm.addEventListener('submit', handleFormSubmit);
    priorityFilter.addEventListener('change', (e) => {
        currentPriorityFilter = e.target.value;
        renderTasks();
    });
    
    // Cerrar modal al hacer clic fuera
    taskModal.addEventListener('click', (e) => {
        if (e.target === taskModal) {
            closeModalHandler();
        }
    });
}

// Abrir modal para nueva tarea
function openModal(task = null) {
    if (task) {
        modalTitle.textContent = 'Editar Tarea';
        taskId.value = task.id;
        taskTitle.value = task.title;
        taskDescription.value = task.description || '';
        taskPriority.value = task.priority || 'media';
        taskDueDate.value = task.dueDate || '';
        currentEditingTaskId = task.id;
    } else {
        modalTitle.textContent = 'Nueva Tarea';
        taskId.value = '';
        taskTitle.value = '';
        taskDescription.value = '';
        taskPriority.value = 'media';
        taskDueDate.value = '';
        currentEditingTaskId = null;
    }
    taskModal.classList.add('active');
    taskTitle.focus();
}

// Cerrar modal
function closeModalHandler() {
    taskModal.classList.remove('active');
    taskForm.reset();
    currentEditingTaskId = null;
}

// Manejar envío del formulario
function handleFormSubmit(e) {
    e.preventDefault();
    
    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();
    const priority = taskPriority.value;
    const dueDate = taskDueDate.value;
    
    if (!title) {
        alert('Por favor, ingresa un título para la tarea');
        return;
    }
    
    if (currentEditingTaskId) {
        // Editar tarea existente
        const task = tasks.find(t => t.id === currentEditingTaskId);
        if (task) {
            task.title = title;
            task.description = description;
            task.priority = priority;
            task.dueDate = dueDate || null;
        }
    } else {
        // Crear nueva tarea
        const newTask = {
            id: Date.now().toString(),
            title: title,
            description: description,
            status: 'todo',
            priority: priority,
            dueDate: dueDate || null
        };
        tasks.push(newTask);
    }
    
    saveTasks();
    renderTasks();
    closeModalHandler();
}

// Renderizar todas las tareas
function renderTasks() {
    // Limpiar contenedores
    tasksTodo.innerHTML = '';
    tasksInProgress.innerHTML = '';
    tasksCompleted.innerHTML = '';
    
    // Filtrar tareas por prioridad si hay un filtro activo
    let filteredTasks = tasks;
    if (currentPriorityFilter !== 'all') {
        filteredTasks = tasks.filter(t => (t.priority || 'media') === currentPriorityFilter);
    }
    
    // Filtrar y renderizar tareas por estado
    const todoTasks = filteredTasks.filter(t => t.status === 'todo');
    const inProgressTasks = filteredTasks.filter(t => t.status === 'in-progress');
    const completedTasks = filteredTasks.filter(t => t.status === 'completed');
    
    todoTasks.forEach(task => renderTask(task, tasksTodo));
    inProgressTasks.forEach(task => renderTask(task, tasksInProgress));
    completedTasks.forEach(task => renderTask(task, tasksCompleted));
    
    // Actualizar contadores (mostrar contadores filtrados)
    updateCounters();
}

// Renderizar una tarea
function renderTask(task, container) {
    const taskCard = document.createElement('div');
    const priority = task.priority || 'media';
    taskCard.className = `task-card priority-${priority}`;
    taskCard.draggable = true;
    taskCard.dataset.taskId = task.id;
    
    const statusOrder = ['todo', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(task.status);
    
    const priorityLabels = {
        'alta': 'Alta',
        'media': 'Media',
        'baja': 'Baja'
    };
    
    // Formatear y verificar fecha límite
    let dueDateHtml = '';
    if (task.dueDate) {
        const dueDate = new Date(task.dueDate + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffTime = dueDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        const formattedDate = formatDate(dueDate);
        let dateClass = 'task-due-date';
        let dateIcon = '📅';
        
        if (diffDays < 0) {
            dateClass += ' overdue';
            dateIcon = '⚠️';
        } else if (diffDays === 0) {
            dateClass += ' today';
            dateIcon = '⏰';
        } else if (diffDays <= 3) {
            dateClass += ' soon';
            dateIcon = '⏳';
        }
        
        dueDateHtml = `<div class="${dateClass}">${dateIcon} ${formattedDate}</div>`;
    }
    
    taskCard.innerHTML = `
        <div class="task-header">
            <div class="task-title" data-task-id="${task.id}">${escapeHtml(task.title)}</div>
            <div class="task-actions">
                <button class="btn-icon btn-edit" onclick="editTaskTitle('${task.id}')" title="Editar título">
                    ✏️
                </button>
                <button class="btn-icon btn-delete" onclick="deleteTask('${task.id}')" title="Eliminar">
                    🗑️
                </button>
            </div>
        </div>
        <div class="task-meta">
            <div class="task-priority priority-${priority}">${priorityLabels[priority] || 'Media'}</div>
            ${dueDateHtml}
        </div>
        ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
        <div class="task-move-buttons">
            ${currentIndex > 0 ? `<button class="btn-move" onclick="moveTask('${task.id}', '${statusOrder[currentIndex - 1]}')">← ${getStatusLabel(statusOrder[currentIndex - 1])}</button>` : ''}
            ${currentIndex < statusOrder.length - 1 ? `<button class="btn-move" onclick="moveTask('${task.id}', '${statusOrder[currentIndex + 1]}')">${getStatusLabel(statusOrder[currentIndex + 1])} →</button>` : ''}
        </div>
    `;
    
    container.appendChild(taskCard);
}

// Actualizar contadores
function updateCounters() {
    // Filtrar tareas por prioridad si hay un filtro activo
    let filteredTasks = tasks;
    if (currentPriorityFilter !== 'all') {
        filteredTasks = tasks.filter(t => (t.priority || 'media') === currentPriorityFilter);
    }
    
    document.getElementById('count-todo').textContent = filteredTasks.filter(t => t.status === 'todo').length;
    document.getElementById('count-in-progress').textContent = filteredTasks.filter(t => t.status === 'in-progress').length;
    document.getElementById('count-completed').textContent = filteredTasks.filter(t => t.status === 'completed').length;
}

// Mover tarea entre columnas
function moveTask(taskId, newStatus) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.status = newStatus;
        saveTasks();
        renderTasks();
    }
}

// Editar título de tarea (inline)
function editTaskTitle(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    const titleElement = document.querySelector(`.task-title[data-task-id="${taskId}"]`);
    if (!titleElement) return;
    
    const currentTitle = task.title;
    titleElement.contentEditable = true;
    titleElement.classList.add('editing');
    titleElement.focus();
    
    // Seleccionar todo el texto
    const range = document.createRange();
    range.selectNodeContents(titleElement);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    
    const finishEditing = () => {
        titleElement.contentEditable = false;
        titleElement.classList.remove('editing');
        
        const newTitle = titleElement.textContent.trim();
        if (newTitle && newTitle !== currentTitle) {
            task.title = newTitle;
            saveTasks();
        } else if (!newTitle) {
            titleElement.textContent = currentTitle;
        }
    };
    
    titleElement.addEventListener('blur', finishEditing, { once: true });
    titleElement.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            finishEditing();
        } else if (e.key === 'Escape') {
            titleElement.textContent = currentTitle;
            finishEditing();
        }
    }, { once: true });
}

// Eliminar tarea
function deleteTask(taskId) {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasks();
        renderTasks();
    }
}

// Drag and Drop
function setupDragAndDrop() {
    const columns = document.querySelectorAll('.column');
    const tasksContainers = document.querySelectorAll('.tasks-container');
    
    // Event listeners para las tarjetas
    document.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('task-card')) {
            e.target.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', e.target.outerHTML);
            e.dataTransfer.setData('text/plain', e.target.dataset.taskId);
        }
    });
    
    document.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('task-card')) {
            e.target.classList.remove('dragging');
        }
    });
    
    // Event listeners para los contenedores
    tasksContainers.forEach(container => {
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            
            const dragging = document.querySelector('.dragging');
            if (dragging) {
                const afterElement = getDragAfterElement(container, e.clientY);
                if (afterElement == null) {
                    container.appendChild(dragging);
                } else {
                    container.insertBefore(dragging, afterElement);
                }
            }
        });
        
        container.addEventListener('drop', (e) => {
            e.preventDefault();
            const taskId = e.dataTransfer.getData('text/plain');
            const column = container.closest('.column');
            const newStatus = column.dataset.status;
            
            moveTask(taskId, newStatus);
        });
    });
    
    // Event listeners para las columnas (zona de drop alternativa)
    columns.forEach(column => {
        column.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });
        
        column.addEventListener('drop', (e) => {
            e.preventDefault();
            const taskId = e.dataTransfer.getData('text/plain');
            const newStatus = column.dataset.status;
            
            moveTask(taskId, newStatus);
        });
    });
}

// Función auxiliar para determinar posición en drag and drop
function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.task-card:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Funciones de utilidad
function getStatusLabel(status) {
    const labels = {
        'todo': 'Por hacer',
        'in-progress': 'En progreso',
        'completed': 'Completado'
    };
    return labels[status] || status;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Formatear fecha para mostrar
function formatDate(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Persistencia con localStorage
function saveTasks() {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem('kanban-tasks');
    if (saved) {
        try {
            tasks = JSON.parse(saved);
            // Asegurar que todas las tareas tengan prioridad (para compatibilidad con tareas antiguas)
            tasks.forEach(task => {
                if (!task.priority) {
                    task.priority = 'media';
                }
            });
        } catch (e) {
            console.error('Error al cargar tareas:', e);
            tasks = [];
        }
    } else {
        tasks = [];
    }
}
