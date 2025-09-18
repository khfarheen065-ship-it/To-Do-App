const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
function showTasks(filter = 'all') {
  taskList.innerHTML = ''; 

  tasks.forEach((task, index) => {
    if (
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed)
    ) {
      const li = document.createElement('li');

      const taskText = document.createElement('span');
      taskText.textContent = task.text;
      taskText.classList.add('task-text');
      if (task.completed) {
        taskText.classList.add('completed');
      }

      const actions = document.createElement('div');
      actions.className = 'task-actions';

      // Complete Btn
      const completeBtn = document.createElement('button');
      completeBtn.textContent = 'Complete';
      completeBtn.addEventListener('click', () => toggleComplete(index));

      // Edit Btn
      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => editTask(index)); 

      // Delete Btn
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => deleteTask(index));

      actions.appendChild(completeBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);
      li.appendChild(taskText);
      li.appendChild(actions);
      taskList.appendChild(li);
    }
  });
}

// Add new task
function addTask() {
  const text = taskInput.value.trim();
  if (text !== '') {
    tasks.push({ text, completed: false });
    taskInput.value = '';
    saveTasks();
    showTasks();
  }
}

// Toggle task complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  showTasks();
}

// Edit task
function editTask(index) {
  const newText = prompt('Edit your task:', tasks[index].text);

  if (newText !== null) {
    const trimmedText = newText.trim();
    if (trimmedText !== '') {
      tasks[index].text = trimmedText;
      saveTasks();
      showTasks();
    } else {
      alert("Task can't be empty.");
    }
  }
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  showTasks();
}

// Save tasks
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

// Filter buttons
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].onclick = function(event) {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove('active');
    }
    const clickedBtn = event.target;
    clickedBtn.classList.add('active');
    const filter = clickedBtn.getAttribute('data-filter');
    showTasks(filter);
  };
}
// Initial display
showTasks();