import { useState } from "react";
import Todos from "./components/Todos";
import UserInputs from "./components/UserInputs";

function App() {
  const [todosArr, setTodosArr] = useState<
    {
      id: number;
      msg: string;
      date: string;
    }[]
  >([]);

  const handleAdd = (id: number, msg: string, date: string) => {
    setTodosArr((old) => [
      {
        id,
        msg,
        date,
      },
      ...old,
    ]);
  };

  const handleDelete = (id: number) => {
    const newTodosArr = todosArr.filter((todo) => todo.id !== id);
    setTodosArr(newTodosArr);
  };

  return (
    <div className="flex justify-center">
      <div className=" mt-8 p-4 w-[100%] md:w-[60%] text-center">
        <h1 className="text-4xl text-center mb-6">Todo App</h1>
        <UserInputs handleAdd={handleAdd} />
        <Todos todosArr={todosArr} handleDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
