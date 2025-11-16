import React from "react";
import { useState } from "react";
// Os campos pra preencher as tarefas
const TodoForm = ({addTodo}) => {
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("");
  // um elemento de submit é executado quando o usuário clicar no botão

  const handleSubmit = (e) => {
    // argumento de evento é usado para evitar que o formulário seja submetido
    e.preventDefault();
    //formulario não enviado da maneira que o usuário esperava
    // o formulário é submetido, mas não é enviado
    // a função handleSubmit é executada
    console.log("enviou Formulário");

    // fazer validação de todos os campos

    // se tiver vazio, mostrar um alerta
    if (!value) {
      alert("O campo de título da tarefa é obrigatório!");
      return;
     } else if (!category) {
        alert("A categoria da tarefa é obrigatória!");
        return;
      }
    
    addTodo(value, category);
    setValue("");
    setCategory("");
    // detalhe importante
    // no React, sempre que repete componentes, use o key para identificar qual componente será alterado
    // no caso do Lista.jsx, o key é o id do item
  };

  return (
    <div className="max-w-full from-blue-50 to-indigo-100 p-8 rounded-2xl shadow-xl max-w-md mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        ✨ Criar Nova Tarefa
      </h2>

      {/* Formulário com Flexbox vertical e espaçamento */}
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        {/* Input de texto */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Título da Tarefa
          </label>
          <input
            type="text"
            placeholder="Digite o título da tarefa"
            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>

        {/* Select de categoria */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Categoria
          </label>
          <select
            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all cursor-pointer"
            value={category}
            onChange={(e) => setCategory(e.target.value)}>
            {/* disabled selected é pra não selecionar e mostrar "Selecione uma categoria" */}
            <option value="">Selecione uma categoria</option>

            <option value="Trabalho">💼 Trabalho</option>
            <option value="Pessoal">🏠 Pessoal</option>
            <option value="Estudos">📚 Estudos</option>
          </select>
        </div>

        {/* Botão de submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          ➕ Criar Tarefa
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
