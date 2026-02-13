// DOM
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");

let tasks = [];
let filtroActual = "todas";

// Cargar tareas guardadas
const tareasGuardadas = localStorage.getItem("tasks");
if (tareasGuardadas) {
    tasks = JSON.parse(tareasGuardadas);
    render();
}

// Función para agregar tareas
function addTask() {
    let tarea = taskInput.value.trim();

    if (tarea === "") {
        alert("Por favor escribe una tarea");
        return;
    }
    
    tasks.push({
        tarea: tarea,
        completada: false
    });
    
    guardarTareas();
    render();
    taskInput.value = "";
    taskInput.focus();
}

// Función para renderizar tareas
function render() {
    taskList.innerHTML = "";
    
    // Filtrar tareas según la selección
    const tareasFiltradas = tasks.filter(task => {
        if (filtroActual === "completadas") return task.completada;
        if (filtroActual === "pendientes") return !task.completada;
        return true; // "todas"
    });

    // Si no hay tareas que mostrar
    if (tareasFiltradas.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.className = "no-tasks";
        mensaje.textContent = filtroActual === "todas" 
            ? "No hay tareas. ¡Agrega una!" 
            : `No hay tareas ${filtroActual}`;
        taskList.appendChild(mensaje);
        return;
    }

    // Renderizar cada tarea
    tareasFiltradas.forEach(function(task) {
        const posicion = tasks.indexOf(task);
        
        // Crear elemento de lista
        const listItem = document.createElement("li");
        if (task.completada) {
            listItem.classList.add("completada");
        }

        // Texto de la tarea
        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.tarea;
        if (task.completada) {
            taskText.classList.add("tachado");
        }

        // Contenedor de botones
        const buttonsContainer = document.createElement("div");
        buttonsContainer.className = "task-buttons";

        // Botón de completar/descompletar
        const checkBtn = document.createElement("button");
        checkBtn.className = "btn-check";
        checkBtn.innerHTML = task.completada 
            ? '<i class="bi bi-arrow-counterclockwise"></i>' 
            : '<i class="bi bi-check-lg"></i>';
        checkBtn.title = task.completada ? "Marcar como pendiente" : "Marcar como completada";
        
        checkBtn.addEventListener("click", function() {
            tasks[posicion].completada = !tasks[posicion].completada;
            guardarTareas();
            render();
        });

        // Botón de eliminar
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn-delete";
        deleteBtn.innerHTML = '<i class="bi bi-trash-fill"></i>';
        deleteBtn.title = "Eliminar tarea";
        
        deleteBtn.addEventListener("click", function(event) {
            event.stopPropagation();
            if (confirm("¿Estás seguro de eliminar esta tarea?")) {
                tasks.splice(posicion, 1);
                guardarTareas();
                render();
            }
        });

        // Ensamblar todo
        buttonsContainer.appendChild(checkBtn);
        buttonsContainer.appendChild(deleteBtn);
        
        listItem.appendChild(taskText);
        listItem.appendChild(buttonsContainer);
        
        taskList.appendChild(listItem);
    });
}

// Guardar tareas en localStorage
function guardarTareas() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Event Listeners
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

filterSelect.addEventListener("change", function() {
    filtroActual = this.value;
    render();
});

// Inicializar
render();