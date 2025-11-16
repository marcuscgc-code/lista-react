// App.jsx
import { useState } from "react";
import Lista from "./components/lista";
import "./output.css";
import "./App.css";
import TodoForm from "./components/todoForm";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Criar funcionalidade de adicionar novos itens",
      category: "Trabalho",
      isCompleted: false,
    },
    {
      id: 2,
      text: "ir pra academia",
      category: "Pessoal",
      isCompleted: false,
    },
    {
      id: 3,
      text: "estudar sobre React",
      category: "Pessoal",
      isCompleted: false,
    },
  ]);

  //no app.jsx que é o principal, se concentra as principais funções e estados  depois passa para os componentes filhos via props
  const addTodo = (text, category) => {
    const newTodos = [
      ...todos,
      {
        // aqui recebe o novo item e adiciona no array
        id: Math.floor(Math.random() * 1000),
        text,
        category,
        isCompleted: false,
      },
    ];
    setTodos(newTodos);
  };
  // criar funcao que vai tratar da remocao de itens
  const removeTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  // Alterna o estado isCompleted de uma tarefa (onToggle)
  const onToggle = (id) => {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    );
    setTodos(updated);
  };

  return (
    <div className="w-full min-h-screen bg-gray-500 flex items-center justify-center p-4">
      <div className="w-full max-w-[600px]">
        <Lista todos={todos} removeTodo={removeTodo} onToggle={onToggle} />
        <TodoForm addTodo={addTodo} />
      </div>
    </div>
  );
}

export default App;
