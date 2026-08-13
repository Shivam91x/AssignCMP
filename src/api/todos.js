const BASE_URL = "https://jsonplaceholder.typicode.com";

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchTodos(limit = 10) {
  const res = await fetch(`${BASE_URL}/todos?_limit=${limit}`);
  return handleResponse(res);
}

export async function fetchTodoById(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`);
  return handleResponse(res);
}

export async function createTodo(title) {
  const res = await fetch(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false, userId: 1 }),
  });
  return handleResponse(res);
}

export async function updateTodo(id, changes) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  return handleResponse(res);
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, { method: "DELETE" });
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return true;
}
