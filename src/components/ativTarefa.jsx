function AtivarTarefa({ isCompleted, todoId, onToggle, removeTodo }) {
  return (
    <div className="flex items-center w-auto">
    <button
      onClick={() => onToggle(todoId)}
      className={`
        px-4 py-2 rounded-lg font-medium  
        ${isCompleted 
          ? ' text-green-300 hover:bg-green-600' 
          : 'bg-gray-200 text-red-700 hover:bg-gray-300'
        }
      `}
    >
      {isCompleted ? '✓ Concluída' : 'Marcar'}
    </button>
    <button className="text-amber-50 ml-1.5" onClick={()=>removeTodo(todoId)}>X</button>
    </div>
  );
}

export default AtivarTarefa;
