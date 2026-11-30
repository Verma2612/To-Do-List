document.addEventListener("DOMContentLoaded", () =>{
    const storedTasks  = JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks){
        storedTasks.forEach((task) => tasks.push(task))
        updateTaskList();
        updateStats();
    }
})

let tasks =[];


const saveTasks = () =>{
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

const addTask = () =>{
   const taskInput = document.getElementById('taskInput');
   const text = taskInput.value.trim();

    if (text === "") {
        taskInput.focus();
        return;
    }

   
 if (editingIndex !== null) {
        tasks[editingIndex].text = text;
        editingIndex = null;
        document.getElementById('newTask').textContent = '+';
    } else {
        tasks.push({
            text: text,
            completed: false
        });
    }

    taskInput.value = "";
    updateTaskList();
     saveTasks();
    taskInput.focus();
   
};

const updateTaskList = () =>{
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<li class="empty-message">No tasks yet. Add your first task!</li>';
    }

    tasks.forEach((task,index) => {
        const listItem = document.createElement('li');

        listItem.innerHTML = `
         <div class="taskItem">
         <div class="task ${task.completed ? 'completed' : ''}">
        <input type="checkbox"
               ${task.completed ? 'checked' : ''}
               onchange="toggleTaskComplete(${index})"/>

        <p>
            ${escapeHTML(task.text)}
        </p>
        </div>

    <div class="icons">
        <div class="edit-btn" onClick =" editTask(${index})">
            <i class="bx bx-edit"></i>
        </div>

        <div class="delete-btn" onClick ="deleteTask(${index})">
            <i class="bx bx-trash"></i>
        </div>
    </div>
    </div>
        `;
    
        taskList.appendChild(listItem);
        
        
    });
    updateStats();
};
const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();
    saveTasks();
};
let editingIndex = null;

const editTask = (index) => {
     const taskInput = document.getElementById('taskInput');

    taskInput.value = tasks[index].text;
    taskInput.focus();

    editingIndex = index;

    document.getElementById('newTask').textContent = '✓';
};
const deleteTask = (index) => {
    tasks.splice(index, 1);
    if (editingIndex === index) {
        editingIndex = null;
        document.getElementById('taskInput').value = '';
        document.getElementById('newTask').textContent = '+';
    } else if (editingIndex !== null && index < editingIndex) {
        editingIndex--;
    }


    updateTaskList();
     saveTasks();
};
function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    document.getElementById("number").textContent =
        `${completedTasks} / ${totalTasks}`;

    const percentage = totalTasks === 0
        ? 0
        : (completedTasks / totalTasks) * 100;

    document.getElementById("progress").style.width =
        `${percentage}%`;

    if(tasks.length && completedTasks === totalTasks){
        blaskConfetti();
    }
};

// Handle form submission
document.getElementById("taskForm").addEventListener(
    "submit",
    function (event) {
        event.preventDefault();
        addTask();
    }
);

// Show the correct initial state
updateTaskList();

const blaskConfetti = () =>{
    const count = 200,
  defaults = { origin: { y: .7 } };

function fire(particleRatio, opts) {
  confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) }));
}
fire(.25, {
  spread: 26,
  startVelocity: 55
});
fire(.2, { spread: 60 });
fire(.35, {
  spread: 100,
  decay: .91,
  scalar: .8
});
fire(.1, {
  spread: 120,
  startVelocity: 25,
  decay: .92,
  scalar: 1.2
});
fire(.1, {
  spread: 120,
  startVelocity: 45
});
}