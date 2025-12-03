function addTask() {
    const time = document.getElementById('task-time').value;
    const name = document.getElementById('task-name').value;
  
    if (!time || !name) {
      alert("Please fill in both fields.");
      return;
    }
  
    const list = document.getElementById('task-list');
    const item = document.createElement('li');
    item.innerHTML = `
      <span>${time} - ${name}</span>
      <div class="actions">
        <button onclick="editTask(this)">Edit</button>
        <button onclick="deleteTask(this)">Delete</button>
      </div>
    `;
    list.appendChild(item);
  
    document.getElementById('task-time').value = '';
    document.getElementById('task-name').value = '';
  }
  
  function deleteTask(button) {
    const li = button.closest('li');
    li.remove();
  }
  
  function editTask(button) {
    const li = button.closest('li');
    const text = li.querySelector('span').textContent;
    const [time, ...nameParts] = text.split(' - ');
    const name = nameParts.join(' - ');
  
    document.getElementById('task-time').value = time.trim();
    document.getElementById('task-name').value = name.trim();
  
    li.remove();
  }
  
  function clearTasks() {
    document.getElementById('task-list').innerHTML = '';
  }
  