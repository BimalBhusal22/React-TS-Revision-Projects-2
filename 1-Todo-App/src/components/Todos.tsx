import React from "react";
import Todo from "./Todo";

interface TodosProps {
  todosArr: {
    id: number;
    msg: string;
    date: string;
  }[];
  handleDelete: (id: number) => void;
}

const Todos: React.FC<TodosProps> = ({ todosArr, handleDelete }) => {
  return (
    <div>
      {todosArr.map((todo) => (
        <Todo key={todo.id} todo={todo} handleDelete={handleDelete} />
      ))}
    </div>
  );
};

export default Todos;
