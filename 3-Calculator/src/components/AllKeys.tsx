import React from "react";
import Key from "./Key";

interface AllKeysProps {
  handleKeyPress: (k: string) => void;
  handleEqualsPress: (k: string) => void;
  handleClearPress: (k: string) => void;
}

const AllKeys:React.FC<AllKeysProps> = ({ handleKeyPress, handleEqualsPress, handleClearPress }) => {
  const allKeys: string[] = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {allKeys.map((oneKey) => (
        <Key
          key={oneKey}
          oneKey={oneKey}
          handleKeyPress={handleKeyPress}
          handleEqualsPress={handleEqualsPress}
          handleClearPress={handleClearPress}
        />
      ))}
    </div>
  );
};

export default AllKeys;
