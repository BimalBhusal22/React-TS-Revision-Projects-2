import { useState } from "react";
import { Button } from "./ui/button";

interface UserInputsProps {
  handleAdd: (id: number, msg: string, date: string) => void;
}

const UserInputs: React.FC<UserInputsProps> = ({ handleAdd }) => {
  const [msg, setMsg] = useState<string>("");
  const [date, setDate] = useState<string>("");

  const handleAddClick = () => {
    handleAdd(Date.now(), msg, date);
    setMsg("");
    setDate("");
  };

  return (
    <div className="flex gap-8">
      <input
        type="text"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Enter your todo"
        className="basis-1/2 border-1 border-gray-500 rounded-md ps-2"
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="basis-3/10 border border-gray-500 rounded-md ps-2"
      />

      <Button className="basis-1/5" onClick={handleAddClick}>
        Add
      </Button>
    </div>
  );
};

export default UserInputs;
