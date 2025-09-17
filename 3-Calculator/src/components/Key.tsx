import React from "react";
import { Button } from "./ui/button";

interface KeyProps {
  oneKey: string;
  handleKeyPress: (k: string) => void;
  handleEqualsPress: (k: string) => void;
  handleClearPress: (k: string) => void;
}

const Key: React.FC<KeyProps> = ({
  oneKey,
  handleKeyPress,
  handleEqualsPress,
  handleClearPress,
}) => {
  let rightFunc;
  if (oneKey === "=") {
    rightFunc = handleEqualsPress;
  } else if (oneKey === "C") {
    rightFunc = handleClearPress;
  } else {
    rightFunc = handleKeyPress;
  }
  return (
    <div>
      <Button className="p-8 text-xl" onClick={()=>rightFunc(oneKey)} >{oneKey}</Button>
    </div>
  );
};

export default Key;
