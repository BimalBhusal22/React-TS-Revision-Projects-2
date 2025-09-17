import { Button } from "./ui/button";

interface TodoProps {
  todo: {
    id: number;
    msg: string;
    date: string;
  };
  handleDelete: (id: number) => void;
}

const Todo: React.FC<TodoProps> = ({ todo, handleDelete }) => {
  return (
    <div className="flex gap-8 mt-6">
      <input type="text" readOnly value={todo.msg} className="basis-1/2 ps-2" />

      <input
        type="date"
        readOnly
        value={todo.date}
        className="basis-3/10 ps-2"
      />

      <Button
        className="basis-1/5 "
        variant={"destructive"}
        onClick={() => handleDelete(todo.id)}
      >
        Remove
      </Button>
    </div>
  );
};

export default Todo;
