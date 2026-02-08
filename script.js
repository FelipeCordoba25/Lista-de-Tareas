
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = [];
const tareasGuardadas = localStorage.getItem("tasks")

if (tareasGuardadas) {
    tasks = JSON.parse(tareasGuardadas)
    render();
}

    // funciones para Agregar tareas y mostrarlas.
function addTask() {
    let tarea = taskInput.value.trim();

    if (tarea === "") {
        return;
    }
    
    tasks.push({
        tarea: tarea,
        Completada: false
    });
    console.log(tasks)
    guardarTareas();
    render();

    taskInput.value = "";   
};

function render() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, posicion) {
        const listItem = document.createElement("li");

        listItem.textContent = task.tarea;

        listItem.addEventListener("click", function () {
            tasks[posicion].Completada = !tasks[posicion].Completada;
            guardarTareas();
            render();
            });

        //tareas completadas, modificar luego para que no sea solo subrayado
        if (task.Completada) {
            listItem.style.textDecoration = "line-through";
        }
        
        taskList.appendChild(listItem);

            // Boton Eliminar tareas
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            tasks.splice(posicion, 1);
            guardarTareas();
            render();
        });
        
        listItem.appendChild(deleteBtn);
        taskList.appendChild(listItem);

    })
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        addTask();  
    }
});

    // guardar tareas en localStorage
function guardarTareas() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}