// Configuração da API
// URL corrigida para a API
const API_BASE_URL = 'https://task-manager-api-not39.vercel.app';

// Verificar se a API está disponível
async function checkApiAvailability() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // Timeout de 5 segundos
        
        const response = await fetch(`${API_BASE_URL}/tasks?sessionId=test`, {
            method: 'GET',
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return response.ok;
    } catch (error) {
        console.warn('API indisponível:', error);
        return false;
    }
}

// Variável para controlar se estamos em modo offline
let isOfflineMode = false;

// Verificar disponibilidade da API ao iniciar
checkApiAvailability().then(available => {
    isOfflineMode = !available;
    if (isOfflineMode) {
        console.warn('Aplicação funcionando em modo offline. Usando dados do localStorage.');
    }
});
let SESSION_ID = localStorage.getItem('sessionId');

// Gerar um ID de sessão aleatório se não existir
if (!SESSION_ID) {
    SESSION_ID = Math.random().toString(36).substring(2, 15);
    localStorage.setItem('sessionId', SESSION_ID);
}

// Funções de API
async function fetchTasks() {
    try {
        // Se estiver em modo offline, use dados do localStorage
        if (isOfflineMode) {
            console.log('Usando dados locais para buscar tarefas (modo offline)');
            return loadTasksFromLocalStorage();
        }
        
        // Adicionar timeout para evitar espera infinita
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(`${API_BASE_URL}/tasks?sessionId=${SESSION_ID}`, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`Erro ao buscar tarefas: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        // Salvar no localStorage como backup
        localStorage.setItem('tasks', JSON.stringify(data));
        return data;
    } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
        // Em caso de erro, tentar usar dados do localStorage
        const localTasks = loadTasksFromLocalStorage();
        if (localTasks.length > 0) {
            console.log('Usando dados locais após falha na API');
            return localTasks;
        }
        return [];
    }
}

// Função para carregar tarefas do localStorage
function loadTasksFromLocalStorage() {
    try {
        const tasksJson = localStorage.getItem('tasks');
        return tasksJson ? JSON.parse(tasksJson) : [];
    } catch (error) {
        console.error('Erro ao carregar tarefas do localStorage:', error);
        return [];
    }
}

// Função para salvar tarefas no localStorage
function saveTasksToLocalStorage(tasks) {
    try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Erro ao salvar tarefas no localStorage:', error);
    }
}

async function fetchTask(taskId) {
    try {
        // Se estiver em modo offline, use dados do localStorage
        if (isOfflineMode) {
            console.log('Usando dados locais para buscar tarefa (modo offline)');
            const tasks = loadTasksFromLocalStorage();
            return tasks.find(task => task.id === taskId) || null;
        }
        
        // Adicionar timeout para evitar espera infinita
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}?sessionId=${SESSION_ID}`, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`Erro ao buscar tarefa: ${response.status} ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar tarefa:', error);
        // Em caso de erro, tentar usar dados do localStorage
        if (isOfflineMode || error.name === 'AbortError') {
            const tasks = loadTasksFromLocalStorage();
            const task = tasks.find(task => task.id === taskId);
            if (task) {
                console.log('Usando dados locais após falha na API');
                return task;
            }
        }
        return null;
    }
}

async function createTask(title, description = '') {
    try {
        // Se estiver em modo offline, crie localmente
        if (isOfflineMode) {
            console.log('Criando tarefa localmente (modo offline)');
            const tasks = loadTasksFromLocalStorage();
            const newTask = {
                id: `local_${Date.now()}`,
                title,
                description,
                completed: false,
                createdAt: new Date().toISOString()
            };
            tasks.push(newTask);
            saveTasksToLocalStorage(tasks);
            return newTask;
        }
        
        // Adicionar timeout para evitar espera infinita
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(`${API_BASE_URL}/tasks?sessionId=${SESSION_ID}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, description }),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`Erro ao criar tarefa: ${response.status} ${response.statusText}`);
        }
        
        const newTask = await response.json();
        
        // Atualizar o localStorage com a nova tarefa
        const tasks = loadTasksFromLocalStorage();
        tasks.push(newTask);
        saveTasksToLocalStorage(tasks);
        
        return newTask;
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        
        // Se for um erro de timeout ou conexão, criar localmente
        if (isOfflineMode || error.name === 'AbortError' || error.message.includes('Failed to fetch')) {
            console.log('Criando tarefa localmente após falha na API');
            const tasks = loadTasksFromLocalStorage();
            const newTask = {
                id: `local_${Date.now()}`,
                title,
                description,
                completed: false,
                createdAt: new Date().toISOString()
            };
            tasks.push(newTask);
            saveTasksToLocalStorage(tasks);
            return newTask;
        }
        return null;
    }
}

async function updateTask(taskId, data) {
    try {
        // Se estiver em modo offline, atualizar localmente
        if (isOfflineMode) {
            console.log('Atualizando tarefa localmente (modo offline)');
            const tasks = loadTasksFromLocalStorage();
            const taskIndex = tasks.findIndex(task => task.id === taskId);
            
            if (taskIndex !== -1) {
                tasks[taskIndex] = { ...tasks[taskIndex], ...data };
                saveTasksToLocalStorage(tasks);
                return tasks[taskIndex];
            }
            return null;
        }
        
        // Adicionar timeout para evitar espera infinita
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}?sessionId=${SESSION_ID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`Erro ao atualizar tarefa: ${response.status} ${response.statusText}`);
        }
        
        const updatedTask = await response.json();
        
        // Atualizar no localStorage
        const tasks = loadTasksFromLocalStorage();
        const taskIndex = tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            tasks[taskIndex] = updatedTask;
            saveTasksToLocalStorage(tasks);
        }
        
        return updatedTask;
    } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
        
        // Se for um erro de timeout ou conexão, atualizar localmente
        if (isOfflineMode || error.name === 'AbortError' || error.message.includes('Failed to fetch')) {
            console.log('Atualizando tarefa localmente após falha na API');
            const tasks = loadTasksFromLocalStorage();
            const taskIndex = tasks.findIndex(task => task.id === taskId);
            
            if (taskIndex !== -1) {
                tasks[taskIndex] = { ...tasks[taskIndex], ...data };
                saveTasksToLocalStorage(tasks);
                return tasks[taskIndex];
            }
        }
        
        return null;
    }
}

async function deleteTask(taskId) {
    try {
        // Se estiver em modo offline, excluir localmente
        if (isOfflineMode) {
            console.log('Excluindo tarefa localmente (modo offline)');
            const tasks = loadTasksFromLocalStorage();
            const filteredTasks = tasks.filter(task => task.id !== taskId);
            saveTasksToLocalStorage(filteredTasks);
            return true;
        }
        
        // Adicionar timeout para evitar espera infinita
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}?sessionId=${SESSION_ID}`, {
            method: 'DELETE',
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`Erro ao excluir tarefa: ${response.status} ${response.statusText}`);
        }
        
        // Remover do localStorage também
        const tasks = loadTasksFromLocalStorage();
        const filteredTasks = tasks.filter(task => task.id !== taskId);
        saveTasksToLocalStorage(filteredTasks);
        
        return true;
    } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
        
        // Se for um erro de timeout ou conexão, excluir localmente
        if (isOfflineMode || error.name === 'AbortError' || error.message.includes('Failed to fetch')) {
            console.log('Excluindo tarefa localmente após falha na API');
            const tasks = loadTasksFromLocalStorage();
            const filteredTasks = tasks.filter(task => task.id !== taskId);
            saveTasksToLocalStorage(filteredTasks);
            return true;
        }
        
        return false;
    }
}

// Manipulação do DOM
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const taskTemplate = document.getElementById('task-template');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const clearAllBtn = document.getElementById('clear-all-btn');

let currentFilter = 'all';
let tasks = [];

// Carregar tarefas ao iniciar
async function loadTasks() {
    // Tentar buscar tarefas da API, com fallback para localStorage
    tasks = await fetchTasks();
    
    // Se não conseguiu buscar tarefas (array vazio) e não estamos em modo offline,
    // verificar novamente a disponibilidade da API
    if (tasks.length === 0 && !isOfflineMode) {
        isOfflineMode = !(await checkApiAvailability());
        if (isOfflineMode) {
            console.warn('API indisponível. Usando dados do localStorage.');
            tasks = loadTasksFromLocalStorage();
        }
    }
    
    renderTasks();
}

// Renderizar tarefas na tela
function renderTasks() {
    taskList.innerHTML = '';
    
    const filteredTasks = filterTasks(tasks, currentFilter);
    
    filteredTasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });
}

// Filtrar tarefas
function filterTasks(tasks, filter) {
    switch (filter) {
        case 'pending':
            return tasks.filter(task => !task.completed);
        case 'completed':
            return tasks.filter(task => task.completed);
        default:
            return tasks;
    }
}

// Criar elemento de tarefa
function createTaskElement(task) {
    const taskClone = document.importNode(taskTemplate.content, true);
    const taskItem = taskClone.querySelector('.task-item');
    const taskText = taskClone.querySelector('.task-text');
    
    taskItem.dataset.id = task.id;
    taskText.textContent = task.title;
    
    if (task.completed) {
        taskItem.classList.add('completed');
    }
    
    // Adicionar eventos
    const checkButton = taskClone.querySelector('.task-check');
    const editButton = taskClone.querySelector('.edit-task-btn');
    const deleteButton = taskClone.querySelector('.delete-task-btn');
    
    checkButton.addEventListener('click', () => toggleTaskStatus(task.id));
    editButton.addEventListener('click', () => startEditTask(task.id));
    deleteButton.addEventListener('click', () => removeTask(task.id));
    
    return taskItem;
}

// Adicionar nova tarefa
async function addTask(title) {
    const newTask = await createTask(title);
    if (newTask) {
        tasks.push(newTask);
        // Já salvamos no localStorage dentro da função createTask
        renderTasks();
    }
}

// Iniciar edição de tarefa
async function startEditTask(taskId) {
    const taskItem = document.querySelector(`.task-item[data-id="${taskId}"]`);
    const taskText = taskItem.querySelector('.task-text');
    const currentText = taskText.textContent;
    
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.className = 'edit-task-input';
    
    taskText.replaceWith(input);
    input.focus();
    
    input.addEventListener('blur', () => finishEditTask(taskId, input));
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            finishEditTask(taskId, input);
        }
    });
}

// Finalizar edição de tarefa
async function finishEditTask(taskId, input) {
    const newTitle = input.value.trim();
    
    if (newTitle) {
        const updatedTask = await updateTask(taskId, { title: newTitle });
        
        if (updatedTask) {
            const taskIndex = tasks.findIndex(task => task.id === taskId);
            if (taskIndex !== -1) {
                tasks[taskIndex] = updatedTask;
                saveTasksToLocalStorage(tasks);
            }
        }
    }
    
    renderTasks();
}

// Alternar status da tarefa (concluída/pendente)
async function toggleTaskStatus(taskId) {
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    
    if (taskIndex !== -1) {
        const task = tasks[taskIndex];
        const newStatus = !task.completed;
        
        const updatedTask = await updateTask(taskId, { completed: newStatus });
        
        if (updatedTask) {
            tasks[taskIndex] = updatedTask;
            saveTasksToLocalStorage(tasks);
            renderTasks();
        }
    }
}

// Remover tarefa
async function removeTask(taskId) {
    const success = await deleteTask(taskId);
    
    if (success) {
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasksToLocalStorage(tasks);
        renderTasks();
    }
}

// Limpar tarefas concluídas
async function clearCompletedTasks() {
    const completedTasks = tasks.filter(task => task.completed);
    let allSuccess = true;
    
    for (const task of completedTasks) {
        const success = await deleteTask(task.id);
        if (!success) {
            allSuccess = false;
        }
    }
    
    if (allSuccess) {
        tasks = tasks.filter(task => !task.completed);
        saveTasksToLocalStorage(tasks);
        renderTasks();
    }
}

// Limpar todas as tarefas
async function clearAllTasks() {
    let allSuccess = true;
    
    for (const task of tasks) {
        const success = await deleteTask(task.id);
        if (!success) {
            allSuccess = false;
        }
    }
    
    if (allSuccess) {
        tasks = [];
        saveTasksToLocalStorage(tasks);
        renderTasks();
    }
}

// Estas funções já foram definidas anteriormente no arquivo
// Mantendo apenas como referência para evitar duplicação
// As funções loadTasksFromLocalStorage e saveTasksToLocalStorage já estão definidas acima

// Sincronizar tarefas locais com a API
async function syncTasks() {
    const localTasks = loadTasksFromLocalStorage();
    const apiTasks = await fetchTasks();
    
    // Usar as tarefas da API, mas manter as locais se a API falhar
    tasks = apiTasks.length > 0 ? apiTasks : localTasks;
    
    // Atualizar o localStorage
    saveTasksToLocalStorage(tasks);
    
    renderTasks();
}

// Event Listeners
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = taskInput.value.trim();
    
    if (title) {
        addTask(title);
        taskInput.value = '';
    }
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});

clearCompletedBtn.addEventListener('click', clearCompletedTasks);
clearAllBtn.addEventListener('click', clearAllTasks);

// Inicializar a aplicação
document.addEventListener('DOMContentLoaded', () => {
    syncTasks();
});