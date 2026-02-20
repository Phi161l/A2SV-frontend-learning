interface Todo {
  id: number;
  task: string;
  completed: boolean;
}

let todos: Todo[] = [];
let nextId: number = 1;

// Add task
function addTodo(task: string): void {
  const newTodo: Todo = {
    id: nextId++,
    task: task,
    completed: false
  };

  todos.push(newTodo);
  console.log("Task added!");
}

// Edit task
function editTodo(id: number, newTask: string): void {
  const todo = todos.find(t => t.id === id);

  if (todo) {
    todo.task = newTask;
    console.log("Task updated!");
  } else {
    console.log("Task not found!");
  }
}

// Delete task
function deleteTodo(id: number): void {
  todos = todos.filter(t => t.id !== id);
  console.log("Task deleted!");
}

// Display tasks
function displayTodos(): void {
  console.log("\nTodo List:");
  todos.forEach(todo => {
    console.log(`${todo.id}. ${todo.task} - ${todo.completed ? "Completed" : "Pending"}`);
  });
}

// ----- Testing -----
addTodo("Learn TypeScript");
addTodo("Build a project");
displayTodos();

editTodo(1, "Master TypeScript");
deleteTodo(2);
displayTodos();