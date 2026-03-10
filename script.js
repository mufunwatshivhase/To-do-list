const inputBox = document.getElementById('todo-input');
const listContainer = document.getElementById('list-container');

const addButton = document.getElementById('add-btn');

function addTask(){
    if (inputBox.value === '') {
        alert('Please enter a task!');
        return;
    }
    else {
        let li = document.createElement('li');
        li.innerText = inputBox.value;
        listContainer.appendChild(li);
        inputBox.value = '';
        saveData();

        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
    }
    inputBox.value = '';
}
listContainer.addEventListener('click', function(e){
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
    }
        else if (e.target.tagName === 'SPAN') {
            e.target.parentElement.remove();
            saveData();
        }
});
function saveData() {
    const tasks = [];
    listContainer.querySelectorAll('li').forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            checked: li.classList.contains('checked')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function showTask() {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    listContainer.innerHTML = '';
    savedTasks.forEach(task => {
        let li = document.createElement('li');
        li.innerText = task.text;
        if (task.checked) li.classList.add('checked');

        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);

        listContainer.appendChild(li);
    });
}


showTask();
