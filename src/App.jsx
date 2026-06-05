import { useState } from "react";
import TodoItem from "@/components/TodoItem";
import Form from "@/components/Form";
import { todos as initialTodos, LIMIT } from "@/mockData";
import Page from "@/components/Page";
import { Button } from "@/components/ui/button";
import Filter from "@/components/Filter";


function App() {
  const [todos, setTodos] = useState(initialTodos);
  const [nextId, setNextId] = useState(initialTodos.length + 1);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [editingTodo, setEditingTodo] = useState(null)

  const [key, setKey] = useState(0);

  const handleSubmit = (payload) => {
    if (editingTodo) {
      handleUpdateTodo(editingTodo.id, payload);
    } else {
      handleAddTodo(payload);
    }
  };

  const handleAddTodo = (todo) => {
    //thêm lên đầu
    setTodos((previousTodos) => [
      { id: nextId, ...todo },
      ...previousTodos,
    ]);
    setNextId((id) => id + 1);
    setPage(1);
  };

  const handleUpdateTodo = (id, updates) => {
    setTodos((previousTodos) =>
      previousTodos.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    setEditingTodo(null);
    setOpen(false);
  };

  const handleStatusChange = (id, newStatus) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, status: newStatus, completed: newStatus === "Done" }
          : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  };

  const openEditTodo = (todo) => {
    setKey((prev) => prev + 1);
    setEditingTodo(todo);
    setOpen(true);
  };

  const handleStatusFilter = (status) => {
    setFilterStatus(status);
    setPage(1);
  };

  const handleSearchQuery = (query) => {
    setSearchQuery(query);
    setPage(1);
  };

  const filteredTodos = todos
    .filter((todo) => filterStatus === "All" || todo.status === filterStatus)
    .filter((todo) =>
      todo.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / LIMIT));
  const safePage = Math.min(page, totalPages);
  const offset = (safePage - 1) * LIMIT;
  const paginatedTodos = filteredTodos.slice(offset, offset + LIMIT);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-6 rounded-4xl  sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Todo List Home
          </h1>
          <Button
            className="mb-6" variant="default"
            onClick={() => {
              setKey((prev) => prev + 1);
              setOpen(true)
            }}
          >
            Thêm Todo
          </Button>

          <Form
            key={key}
            mode={editingTodo ? "edit" : "create"}
            editingTodo={editingTodo}
            onSubmit={handleSubmit}
            open={open}
            setOpen={setOpen}
          />
        </div>

        <div className="mb-6">
          <Filter
            status={filterStatus}
            search={searchQuery}
            onStatusChange={handleStatusFilter}
            onSearchChange={handleSearchQuery}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {paginatedTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteTodo}
              onEdit={openEditTodo}
            />
          ))}
        </div>

        <Page
          page={safePage}
          setPage={setPage}
          totalPages={totalPages}
          offset={offset}
          length={filteredTodos.length}
        />
      </div>
    </main>
  );
}

export default App
