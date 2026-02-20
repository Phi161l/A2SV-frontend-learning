var todos = [];
var nextId = 1;
// Add task
function addTodo(task) {
    var newTodo = {
        id: nextId++,
        task: task,
        completed: false
    };
    todos.push(newTodo);
    console.log("Task added!");
}
// Edit task
function editTodo(id, newTask) {
    var todo = todos.find(function (t) { return t.id === id; });
    if (todo) {
        todo.task = newTask;
        console.log("Task updated!");
    }
    else {
        console.log("Task not found!");
    }
}
// Delete task
function deleteTodo(id) {
    todos = todos.filter(function (t) { return t.id !== id; });
    console.log("Task deleted!");
}
// Display tasks
function displayTodos() {
    console.log("\nTodo List:");
    todos.forEach(function (todo) {
        console.log("".concat(todo.id, ". ").concat(todo.task, " - ").concat(todo.completed ? "Completed" : "Pending"));
    });
}
// ----- Testing -----
addTodo("Learn TypeScript");
addTodo("Build a project");
displayTodos();
editTodo(1, "Master TypeScript");
deleteTodo(2);
displayTodos();
